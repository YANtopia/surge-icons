(function () {
  var out = {};
  try {
    var k1 = $persistentStore.read('chavy_boxjs_web_cache');
    var k2 = $persistentStore.read('chavy_boxjs_userCfgs');
    var k3 = $persistentStore.read('chavy_boxjs_sessions');
    out.web_cache_len = k1 ? String(k1).length : -1;
    out.userCfgs_len = k2 ? String(k2).length : -1;
    out.sessions_len = k3 ? String(k3).length : -1;
    out.userCfgs_head = k2 ? String(k2).slice(0, 120) : '';
  } catch (e) { out.err = String(e); }
  $done({ out: out });
})();
