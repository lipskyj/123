// The page host serves text but not .glb or .pack, so dist holds them as JSON strings in base64. This turns them back.
(() => {
  const real = window.fetch.bind(window);
  window.fetch = async (what, how) => {
    const url = typeof what === 'string' ? what : what.url || String(what);
    if (!/\.(glb|pack)$/.test(url) || url.startsWith('blob:')) return real(what, how);
    const r = await real(url + '.json');
    if (!r.ok) return r;
    const s = atob(await r.json()), b = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return new Response(b, { status: 200, headers: { 'content-type': 'application/octet-stream', 'content-length': b.length } });
  };
})();
