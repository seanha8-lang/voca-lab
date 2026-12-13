-- 1:1 도전장을 카톡 링크로 주고받을 때 양쪽에 결과가 남도록 vl_api를 확장합니다.
--   (1) challenge_new: to(친구 코드)가 없으면 상대를 정하지 않은 '링크 도전장'을 만듭니다.
--   (2) challenge_get / challenge_result: 상대가 비어 있는 링크 도전장은 처음 연 사람을 상대로 붙입니다.
-- Supabase SQL Editor에서 한 번 실행했습니다(2026-12-14). 아래는 배포된 함수 정의 그대로입니다.
CREATE OR REPLACE FUNCTION public.vl_api(p_uid text, p_action text, p_payload jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_now double precision := extract(epoch from now());
  v_kst timestamp := now() at time zone 'Asia/Seoul';
  v_day text := to_char(v_kst::date, 'YYYY-MM-DD');
  v_week text := to_char(v_kst::date, 'IYYY-"W"IW');
  v_prev_week text := to_char((v_kst::date - 7), 'IYYY-"W"IW');
  v_mon date := date_trunc('week', v_kst::date)::date;
  v_wfrom text := to_char(v_mon, 'MM.DD');
  v_wto text := to_char(v_mon + 6, 'MM.DD');
  v_user record;
  v_target record;
  v_code text;
  v_nick text;
  v_av text;
  v_scope text;
  v_rows jsonb := '[]'::jsonb;
  v_pts int := 0;
  v_ans int := 0;
  v_rank int := 0;
  v_gap int := 0;
  v_fcnt int := 0;
  v_prev_pts int := 0;
  v_me_delta int := null;
  v_delta int := null;
  v_gained int := 0;
  v_fresh boolean;
  v_combo int;
  v_kind text;
  v_cid text;
  v_qtype text;
  v_ids jsonb;
  v_cmarks jsonb := '[]'::jsonb;
  v_omarks jsonb := '[]'::jsonb;
  v_cor int;
  v_sec int;
  v_ch record;
  v_win text;
  v_res text;
  v_bon int := 0;
  v_winner_id text;
  v_loser_id text;
  v_inc jsonb := '[]'::jsonb;
  v_out jsonb := '[]'::jsonb;
  v_done jsonb := '[]'::jsonb;
  r record;
begin
  if coalesce(trim(p_uid), '') = '' then
    return jsonb_build_object('ok', false, 'error', 'uid_required');
  end if;

  select id, code, nickname, created, avatar into v_user from public.vl_users where id = p_uid;
  if not found then
    loop
      v_code := 'VL-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 4));
      exit when not exists (select 1 from public.vl_users where code = v_code);
    end loop;
    insert into public.vl_users(id, code, nickname, created, avatar) values (p_uid, v_code, '', v_now, 'animal_duck');
    select id, code, nickname, created, avatar into v_user from public.vl_users where id = p_uid;
  end if;

  if p_action = 'profile' then
    v_nick := left(trim(coalesce(p_payload->>'nickname', '')), 16);
    v_av := trim(coalesce(p_payload->>'avatar', ''));
    if v_nick = '' and v_av = '' then
      return jsonb_build_object('ok', false, 'error', 'nickname_required');
    end if;
    update public.vl_users
       set nickname = case when v_nick != '' then v_nick else nickname end,
           avatar = case when v_av in ('animal_duck','animal_penguin','animal_cat','animal_otter') then v_av else avatar end
     where id = p_uid
     returning id, code, nickname, created, avatar into v_user;
    return jsonb_build_object('ok', true, 'nickname', v_user.nickname, 'code', v_user.code, 'avatar', v_user.avatar);
  end if;

  if p_action = 'add_friend' then
    v_code := upper(trim(coalesce(p_payload->>'code', '')));
    if v_code not like 'VL-%' then v_code := 'VL-' || v_code; end if;
    select id, code, nickname, avatar into v_target from public.vl_users where code = v_code;
    if not found then
      return jsonb_build_object('ok', false, 'error', 'not_found');
    end if;
    if v_target.id = p_uid then
      return jsonb_build_object('ok', false, 'error', 'self');
    end if;
    insert into public.vl_friends(a, b, at) values (p_uid, v_target.id, v_now) on conflict do nothing;
    insert into public.vl_friends(a, b, at) values (v_target.id, p_uid, v_now) on conflict do nothing;
    return jsonb_build_object('ok', true, 'friend', jsonb_build_object(
      'nickname', case when v_target.nickname != '' then v_target.nickname else '학습자 ' || right(v_target.code, 4) end,
      'code', v_target.code,
      'avatar', v_target.avatar
    ));
  end if;

  if p_action = 'score' then
    v_kind := coalesce(p_payload->>'kind', '');
    if v_kind = 'answer' then
      v_fresh := coalesce((p_payload->>'fresh')::boolean, false);
      v_combo := coalesce((p_payload->>'combo')::int, 0);
      v_gained := case when v_fresh then 10 else 2 end;
      if v_fresh and v_combo >= 2 then v_gained := v_gained + 5; end if;
      insert into public.vl_weekly(user_id, week, points, answers)
      values (p_uid, v_week, v_gained, 1)
      on conflict (user_id, week) do update
        set points = public.vl_weekly.points + v_gained,
            answers = public.vl_weekly.answers + 1;
    elsif v_kind in ('expr', 'checkin') then
      insert into public.vl_events(user_id, kind, day) values (p_uid, v_kind, v_day) on conflict do nothing;
      if found then
        v_gained := case when v_kind = 'expr' then 20 else 15 end;
        insert into public.vl_weekly(user_id, week, points, answers)
        values (p_uid, v_week, v_gained, 0)
        on conflict (user_id, week) do update
          set points = public.vl_weekly.points + v_gained;
      end if;
    else
      return jsonb_build_object('ok', false, 'error', 'bad_kind');
    end if;
    select coalesce(points, 0) into v_pts from public.vl_weekly where user_id = p_uid and week = v_week;
    return jsonb_build_object('ok', true, 'gained', v_gained, 'points', coalesce(v_pts, 0), 'week', v_week);
  end if;

  if p_action = 'challenge_new' then
    v_qtype := coalesce(p_payload->>'qtype', '');
    v_ids := coalesce(p_payload->'ids', '[]'::jsonb);
    v_cmarks := coalesce(p_payload->'marks', '[]'::jsonb);
    v_cor := greatest(0, least(5, coalesce((p_payload->>'correct')::int, 0)));
    v_sec := greatest(1, coalesce((p_payload->>'secs')::int, 1));
    v_code := upper(trim(coalesce(p_payload->>'to', '')));
    if v_code = '' then
      v_cid := 'ch_' || substr(md5(random()::text || clock_timestamp()::text), 1, 10);
      insert into public.vl_challenges(id, creator, opponent, qtype, ids, c_marks, c_correct, c_secs, status, created)
      values (v_cid, p_uid, '', v_qtype, v_ids, v_cmarks, v_cor, v_sec, 'open', v_now);
      return jsonb_build_object('ok', true, 'id', v_cid, 'link', true);
    end if;
    if v_code not like 'VL-%' then v_code := 'VL-' || v_code; end if;
    select id into v_target from public.vl_users where code = v_code;
    if not found or v_target.id = p_uid then
      return jsonb_build_object('ok', false, 'error', 'opponent_not_found');
    end if;
    v_cid := 'ch_' || substr(md5(random()::text || clock_timestamp()::text), 1, 10);
    insert into public.vl_challenges(id, creator, opponent, qtype, ids, c_marks, c_correct, c_secs, status, created)
    values (v_cid, p_uid, v_target.id, v_qtype, v_ids, v_cmarks, v_cor, v_sec, 'open', v_now);
    return jsonb_build_object('ok', true, 'id', v_cid);
  end if;

  if p_action = 'challenge_get' then
    update public.vl_challenges set opponent = p_uid
     where id = (p_payload->>'id') and coalesce(opponent, '') = '' and status = 'open' and creator <> p_uid;
    select c.id, c.creator, c.opponent, c.qtype, c.ids, c.c_marks, c.o_marks, c.c_correct, c.c_secs, c.o_correct, c.o_secs, c.status, c.winner, c.created,
      coalesce(nullif(u1.nickname, ''), '학습자 ' || right(u1.code, 4)) as c_name, u1.code as c_code,
      coalesce(nullif(u2.nickname, ''), '학습자 ' || right(u2.code, 4)) as o_name, u2.code as o_code
    into v_ch
    from public.vl_challenges c
    left join public.vl_users u1 on u1.id = c.creator
    left join public.vl_users u2 on u2.id = c.opponent
    where c.id = (p_payload->>'id');
    if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
    if p_uid not in (v_ch.creator, v_ch.opponent) then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
    return jsonb_build_object('ok', true, 'challenge', jsonb_build_object(
      'id', v_ch.id, 'qtype', v_ch.qtype, 'ids', v_ch.ids,
      'c_marks', coalesce(v_ch.c_marks, '[]'::jsonb), 'o_marks', coalesce(v_ch.o_marks, '[]'::jsonb),
      'creator', v_ch.c_name, 'creator_code', v_ch.c_code,
      'opponent', v_ch.o_name, 'opponent_code', v_ch.o_code,
      'correct', v_ch.c_correct, 'secs', v_ch.c_secs,
      'o_correct', v_ch.o_correct, 'o_secs', v_ch.o_secs,
      'status', v_ch.status, 'winner', v_ch.winner, 'at', v_ch.created,
      'mine', (p_uid = v_ch.creator),
      'can_play', (p_uid = v_ch.opponent and v_ch.status = 'open')
    ));
  end if;

  if p_action = 'challenge_result' then
    v_cor := greatest(0, least(5, coalesce((p_payload->>'correct')::int, 0)));
    v_sec := greatest(1, coalesce((p_payload->>'secs')::int, 1));
    v_omarks := coalesce(p_payload->'marks', '[]'::jsonb);
    update public.vl_challenges set opponent = p_uid
     where id = (p_payload->>'id') and coalesce(opponent, '') = '' and status = 'open' and creator <> p_uid;
    select id, creator, opponent, c_correct, c_secs, status into v_ch from public.vl_challenges where id = (p_payload->>'id');
    if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
    if p_uid != v_ch.opponent then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
    if v_ch.status != 'open' then return jsonb_build_object('ok', false, 'error', 'already_done'); end if;
    if v_cor > v_ch.c_correct then v_win := 'opponent';
    elsif v_cor < v_ch.c_correct then v_win := 'creator';
    elsif v_sec < v_ch.c_secs then v_win := 'opponent';
    elsif v_sec > v_ch.c_secs then v_win := 'creator';
    else v_win := 'draw';
    end if;
    update public.vl_challenges
    set o_correct = v_cor, o_secs = v_sec, o_marks = v_omarks, status = 'done', winner = v_win, done = v_now
    where id = v_ch.id;
    if v_win != 'draw' then
      v_winner_id := case when v_win = 'opponent' then p_uid else v_ch.creator end;
      v_loser_id := case when v_win = 'opponent' then v_ch.creator else p_uid end;
      insert into public.vl_weekly(user_id, week, points, answers)
      values (v_winner_id, v_week, 30, 0)
      on conflict (user_id, week) do update
        set points = public.vl_weekly.points + 30;
      insert into public.vl_weekly(user_id, week, points, answers)
      values (v_loser_id, v_week, 0, 0)
      on conflict (user_id, week) do update
        set points = greatest(0, public.vl_weekly.points - 10);
      v_bon := case when v_win = 'opponent' then 30 else -10 end;
    end if;
    v_res := case when v_win = 'draw' then 'draw' when v_win = 'opponent' then 'win' else 'lose' end;
    select c.id, c.creator, c.opponent, c.qtype, c.ids, c.c_marks, c.o_marks, c.c_correct, c.c_secs, c.o_correct, c.o_secs, c.status, c.winner, c.created,
      coalesce(nullif(u1.nickname, ''), '학습자 ' || right(u1.code, 4)) as c_name, u1.code as c_code,
      coalesce(nullif(u2.nickname, ''), '학습자 ' || right(u2.code, 4)) as o_name, u2.code as o_code
    into v_ch
    from public.vl_challenges c
    left join public.vl_users u1 on u1.id = c.creator
    left join public.vl_users u2 on u2.id = c.opponent
    where c.id = v_ch.id;
    return jsonb_build_object('ok', true, 'result', v_res, 'winner', v_win, 'bonus', v_bon,
      'challenge', jsonb_build_object(
        'id', v_ch.id, 'qtype', v_ch.qtype, 'ids', v_ch.ids,
        'c_marks', coalesce(v_ch.c_marks, '[]'::jsonb), 'o_marks', coalesce(v_ch.o_marks, '[]'::jsonb),
        'creator', v_ch.c_name, 'creator_code', v_ch.c_code,
        'opponent', v_ch.o_name, 'opponent_code', v_ch.o_code,
        'correct', v_ch.c_correct, 'secs', v_ch.c_secs,
        'o_correct', v_ch.o_correct, 'o_secs', v_ch.o_secs,
        'status', v_ch.status, 'winner', v_ch.winner, 'at', v_ch.created,
        'mine', false
      ));
  end if;

  if p_action = 'league' then
    v_scope := coalesce(p_payload->>'scope', 'friends');
    if v_scope not in ('friends', 'all') then v_scope := 'friends'; end if;

    v_rank := 0;
    for r in
      with fam as (
        select b as id from public.vl_friends where a = p_uid
        union select p_uid as id
      ),
      prev_ranks as (
        select u.id,
          row_number() over (order by pw.points desc, coalesce(nullif(u.nickname, ''), '학습자 ' || right(u.code, 4)) asc) as prev_rk
        from public.vl_users u
        join public.vl_weekly pw on pw.user_id = u.id and pw.week = v_prev_week and pw.points > 0
        where (v_scope = 'all' or u.id in (select id from fam))
      )
      select u.id, u.code, u.avatar,
        coalesce(nullif(u.nickname, ''), '학습자 ' || right(u.code, 4)) as dname,
        coalesce(w.points, 0) as pts,
        pr.prev_rk
      from public.vl_users u
      left join public.vl_weekly w on w.user_id = u.id and w.week = v_week
      left join prev_ranks pr on pr.id = u.id
      where (v_scope = 'all' or u.id in (select id from fam))
        and (v_scope = 'friends' or coalesce(w.points, 0) > 0 or u.id = p_uid)
      order by pts desc, dname asc
      limit (case when v_scope = 'all' then 50 else 100 end)
    loop
      v_rank := v_rank + 1;
      v_delta := case when r.prev_rk is null then null else (r.prev_rk::int - v_rank) end;
      v_rows := v_rows || jsonb_build_array(jsonb_build_object(
        'nickname', r.dname,
        'code', case when (r.id = p_uid or v_scope = 'friends') then r.code else '' end,
        'avatar', r.avatar,
        'points', r.pts,
        'delta', v_delta,
        'me', (r.id = p_uid)
      ));
      if r.id = p_uid then
        v_gap := greatest(0, v_prev_pts - r.pts);
        v_me_delta := v_delta;
      end if;
      v_prev_pts := r.pts;
    end loop;

    select coalesce(points, 0), coalesce(answers, 0) into v_pts, v_ans
    from public.vl_weekly where user_id = p_uid and week = v_week;
    select count(1) into v_fcnt from public.vl_friends where a = p_uid;

    for r in
      select c.id, c.qtype, c.ids, c.c_marks, c.o_marks, c.c_correct, c.c_secs, c.o_correct, c.o_secs, c.status, c.winner, c.created,
        coalesce(nullif(u1.nickname, ''), '학습자 ' || right(u1.code, 4)) as c_name, u1.code as c_code,
        coalesce(nullif(u2.nickname, ''), '학습자 ' || right(u2.code, 4)) as o_name, u2.code as o_code
      from public.vl_challenges c
      left join public.vl_users u1 on u1.id = c.creator
      left join public.vl_users u2 on u2.id = c.opponent
      where c.opponent = p_uid and c.status = 'open' and c.created > v_now - 172800
      order by c.created desc limit 8
    loop
      v_inc := v_inc || jsonb_build_array(jsonb_build_object(
        'id', r.id, 'qtype', r.qtype, 'ids', r.ids,
        'c_marks', coalesce(r.c_marks, '[]'::jsonb), 'o_marks', coalesce(r.o_marks, '[]'::jsonb),
        'creator', r.c_name, 'creator_code', r.c_code,
        'opponent', r.o_name, 'opponent_code', r.o_code,
        'correct', r.c_correct, 'secs', r.c_secs,
        'o_correct', r.o_correct, 'o_secs', r.o_secs,
        'status', r.status, 'winner', r.winner, 'at', r.created, 'mine', false
      ));
    end loop;

    for r in
      select c.id, c.qtype, c.ids, c.c_marks, c.o_marks, c.c_correct, c.c_secs, c.o_correct, c.o_secs, c.status, c.winner, c.created,
        coalesce(nullif(u1.nickname, ''), '학습자 ' || right(u1.code, 4)) as c_name, u1.code as c_code,
        coalesce(nullif(u2.nickname, ''), '학습자 ' || right(u2.code, 4)) as o_name, u2.code as o_code
      from public.vl_challenges c
      left join public.vl_users u1 on u1.id = c.creator
      left join public.vl_users u2 on u2.id = c.opponent
      where c.creator = p_uid
      order by c.created desc limit 8
    loop
      v_out := v_out || jsonb_build_array(jsonb_build_object(
        'id', r.id, 'qtype', r.qtype, 'ids', r.ids,
        'c_marks', coalesce(r.c_marks, '[]'::jsonb), 'o_marks', coalesce(r.o_marks, '[]'::jsonb),
        'creator', r.c_name, 'creator_code', r.c_code,
        'opponent', r.o_name, 'opponent_code', r.o_code,
        'correct', r.c_correct, 'secs', r.c_secs,
        'o_correct', r.o_correct, 'o_secs', r.o_secs,
        'status', r.status, 'winner', r.winner, 'at', r.created, 'mine', true
      ));
    end loop;

    for r in
      select c.id, c.creator, c.qtype, c.ids, c.c_marks, c.o_marks, c.c_correct, c.c_secs, c.o_correct, c.o_secs, c.status, c.winner, c.created,
        coalesce(nullif(u1.nickname, ''), '학습자 ' || right(u1.code, 4)) as c_name, u1.code as c_code,
        coalesce(nullif(u2.nickname, ''), '학습자 ' || right(u2.code, 4)) as o_name, u2.code as o_code
      from public.vl_challenges c
      left join public.vl_users u1 on u1.id = c.creator
      left join public.vl_users u2 on u2.id = c.opponent
      where (c.creator = p_uid or c.opponent = p_uid) and c.status = 'done'
      order by c.done desc nulls last, c.created desc limit 10
    loop
      v_done := v_done || jsonb_build_array(jsonb_build_object(
        'id', r.id, 'qtype', r.qtype, 'ids', r.ids,
        'c_marks', coalesce(r.c_marks, '[]'::jsonb), 'o_marks', coalesce(r.o_marks, '[]'::jsonb),
        'creator', r.c_name, 'creator_code', r.c_code,
        'opponent', r.o_name, 'opponent_code', r.o_code,
        'correct', r.c_correct, 'secs', r.c_secs,
        'o_correct', r.o_correct, 'o_secs', r.o_secs,
        'status', r.status, 'winner', r.winner, 'at', r.created, 'mine', (r.creator = p_uid)
      ));
    end loop;

    return jsonb_build_object(
      'ok', true, 'scope', v_scope, 'week', v_week, 'week_from', v_wfrom, 'week_to', v_wto,
      'rows', v_rows, 'total', jsonb_array_length(v_rows),
      'me', jsonb_build_object(
        'nickname', case when v_user.nickname != '' then v_user.nickname else '학습자 ' || right(v_user.code, 4) end,
        'code', v_user.code, 'avatar', v_user.avatar,
        'points', coalesce(v_pts, 0), 'answers', coalesce(v_ans, 0),
        'gap', v_gap, 'friends', v_fcnt, 'delta', v_me_delta
      ),
      'challenges', jsonb_build_object('incoming', v_inc, 'outgoing', v_out, 'done', v_done)
    );
  end if;

  return jsonb_build_object('ok', false, 'error', 'unknown_action');
end;
$function$
