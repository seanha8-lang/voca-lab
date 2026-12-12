-- Optional server migration. Deploy behind a validating ingestion endpoint.
-- Ingest authenticated batches with ON CONFLICT (event_id) DO NOTHING.
create table public.vl_learning_events (
  event_id uuid primary key,
  learner_id uuid not null,
  event_name text not null check (event_name in (
    'app_open','onboarding_started','onboarding_completed','onboarding_skipped',
    'lesson_started','question_answered','lesson_completed','lesson_abandoned',
    'review_started','review_completed','speaking_started','speaking_completed',
    'daily_goal_completed','streak_extended'
  )),
  occurred_at timestamptz not null,
  local_day date not null,
  first_day date,
  details jsonb not null default '{}'::jsonb check (
    jsonb_typeof(details)='object' and
    details - array['lesson','kind','type','item','ok','total','answered',
      'duration','review','goal','fresh','recovered','skip'] = '{}'::jsonb
  )
);
alter table public.vl_learning_events enable row level security;
revoke all on public.vl_learning_events from public, anon, authenticated;
grant select, insert on public.vl_learning_events to service_role;
create index vl_learning_events_learner_day on public.vl_learning_events(learner_id,local_day);

-- Each lesson is attributed to its start day. A restored run retains its id.
create view public.vl_daily_metrics with (security_invoker=true) as
with active as (
  select local_day, count(distinct learner_id) as dau,
    count(distinct learner_id) filter (where event_name='review_started') as reviewers,
    count(distinct learner_id) filter (where event_name='speaking_started') as speakers
  from public.vl_learning_events group by local_day
), runs as (
  select learner_id,details->>'lesson' as lesson,
    min(local_day) filter (where event_name='lesson_started') as started,
    max((details->>'total')::int) as total,
    count(*) filter (where event_name='question_answered'
      and not coalesce((details->>'skip')::boolean,false)) as answered,
    max((details->>'duration')::int) filter (where event_name='lesson_completed') as seconds
  from public.vl_learning_events where details ? 'lesson'
  group by learner_id,details->>'lesson'
)
select a.local_day,a.dau, a.reviewers::numeric/a.dau as review_rate,
  a.speakers::numeric/a.dau as speaking_rate,avg(r.seconds) as avg_lesson_seconds,
  sum(r.answered)::numeric/nullif(sum(r.total),0) as question_completion_rate
from active a left join runs r on a.local_day=r.started
group by a.local_day,a.dau,a.reviewers,a.speakers;

-- Include new installations which left before their first answer.
create view public.vl_first_lesson_metrics with (security_invoker=true) as
with newcomers as (
  select learner_id,min(local_day) as registered
  from public.vl_learning_events where event_name='onboarding_started' group by learner_id
), first_run as (
  select distinct on (learner_id) learner_id,details->>'lesson' as lesson
  from public.vl_learning_events where event_name='lesson_started'
  order by learner_id,occurred_at,event_id
)
select registered,count(*) as new_users,avg(case when exists (
  select from public.vl_learning_events e
  where e.learner_id=n.learner_id and e.event_name='lesson_completed'
    and e.details->>'lesson'=f.lesson
) then 1 else 0 end) as first_lesson_completion_rate
from newcomers n left join first_run f using (learner_id) group by registered;

-- Exact-day learning retention. Future intervals are null.
create view public.vl_learning_retention with (security_invoker=true) as
with cohorts as (
  select learner_id,min(first_day) as cohort
  from public.vl_learning_events where first_day is not null group by learner_id
), returns as (
  select learner_id,cohort,
    bool_or(local_day=cohort+1) as d1,
    bool_or(local_day=cohort+7) as d7,
    bool_or(local_day=cohort+30) as d30
  from cohorts left join public.vl_learning_events using (learner_id)
  where event_name='speaking_completed' or (event_name='question_answered'
    and not coalesce((details->>'skip')::boolean,false))
  group by learner_id,cohort
)
select cohort,count(*) as learners,
  case when current_date>=cohort+1 then avg(d1::int) end as d1_retention,
  case when current_date>=cohort+7 then avg(d7::int) end as d7_retention,
  case when current_date>=cohort+30 then avg(d30::int) end as d30_retention
from returns group by cohort;

revoke all on public.vl_daily_metrics,public.vl_first_lesson_metrics,
  public.vl_learning_retention from public,anon,authenticated;
grant select on public.vl_daily_metrics,public.vl_first_lesson_metrics,
  public.vl_learning_retention to service_role;
