/* ---------------- 서버 통신 (Supabase RPC) ---------------- */
var SB_URL = 'https://fykjdbehudlzvoxtwriv.supabase.co/rest/v1/rpc/vl_api';
var SB_KEY = 'sb_publishable_5WcTwSrBVx-nueNHwE78jw_JmJcbOZt';
function vlUid() {
  var u = '';
  try {
    u = localStorage.getItem('vl.uid') || '';
  } catch (e) {}
  if (!u) {
    u = 'u_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    try {
      localStorage.setItem('vl.uid', u);
    } catch (e) {}
  }
  return u;
}
function sbRpc(action, payload) {
  return fetch(SB_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SB_KEY,
      Authorization: 'Bearer ' + SB_KEY,
    },
    body: JSON.stringify({ p_uid: vlUid(), p_action: action, p_payload: payload || {} }),
  }).then(function (r) {
    if (!r.ok) throw new Error('http_' + r.status);
    return r.json();
  });
}
function apiGet(path) {
  var p = String(path || '');
  if (p.indexOf('api/league') === 0) {
    var m = p.match(/scope=([^&]+)/);
    return sbRpc('league', { scope: m ? decodeURIComponent(m[1]) : 'friends' });
  }
  if (p.indexOf('api/challenge/') === 0) {
    var cid = decodeURIComponent(p.slice('api/challenge/'.length));
    return sbRpc('challenge_get', { id: cid });
  }
  return Promise.resolve({ ok: false });
}
function apiPost(path, body) {
  var p = String(path || '');
  if (p === 'api/score') return sbRpc('score', body || {});
  if (p === 'api/profile') return sbRpc('profile', body || {});
  if (p === 'api/friends') return sbRpc('add_friend', body || {});
  if (p === 'api/challenge') return sbRpc('challenge_new', body || {});
  var m = p.match(/^api\/challenge\/([^/]+)\/result$/);
  if (m) {
    var b = body || {};
    b.id = decodeURIComponent(m[1]);
    return sbRpc('challenge_result', b);
  }
  return Promise.resolve({ ok: false });
}
function postScore(kind, extra) {
  var body = { kind: kind };
  if (extra) for (var k in extra) if (extra.hasOwnProperty(k)) body[k] = extra[k];
  try {
    apiPost('api/score', body)
      .then(function (d) {
        if (d && d.ok) S.lgPts = d.points;
      })
      .catch(function () {});
  } catch (e) {}
}
