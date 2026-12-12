/* Per-installation event log. A transport is only used when explicitly supplied. */
const Analytics = (() => {
  const key = 'vl.analytics.v2';
  const fields = [
    'lesson',
    'kind',
    'type',
    'item',
    'ok',
    'total',
    'answered',
    'duration',
    'review',
    'goal',
    'fresh',
    'recovered',
    'skip',
  ];
  function events() {
    const rows = readJSON(key, []);
    return Array.isArray(rows) ? rows : [];
  }
  function track(name, properties = {}) {
    const day = todayStr();
    const id = LS.get('vl.analytics.id') || localUUID();
    LS.set('vl.analytics.id', id);
    const details = {};
    for (const field of fields) if (properties[field] !== undefined) details[field] = properties[field];
    const row = {
      event_id: localUUID(),
      learner_id: id,
      event_name: name,
      local_day: day,
      occurred_at: new Date().toISOString(),
      first_day: LS.get('vl.cohort'),
      details,
    };
    const rows = events();
    rows.push(row);
    LS.set(key, JSON.stringify(rows.slice(-1200)));
  }
  function active(before) {
    if (!LS.get('vl.cohort')) LS.set('vl.cohort', todayStr());
    if (!before && activeOn(todayStr())) track('streak_extended');
  }
  async function flush(send) {
    const batch = events();
    if (!batch.length) return;
    await send(batch);
    // Concurrent local events must survive acknowledgements.
    const sent = new Set(batch.map((row) => row.event_id));
    LS.set(key, JSON.stringify(events().filter((row) => !sent.has(row.event_id))));
  }
  return { track, active, events, flush };
})();
