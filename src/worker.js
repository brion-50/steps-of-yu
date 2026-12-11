// steps-of-yu worker: the page is open to everyone; only you (logged in) can save changes to it
// /login /logout          the password page, and forgetting this device
// /api/config             GET the page's saved settings and text (anyone) · PUT a new copy (logged in)
// /api/blob?id=           PUT an uploaded file: animation frames, a GIF, a font (logged in) · DELETE
// /blob/<id>              the uploaded file itself (anyone; cached by the browser for a year)
// everything else         the page from ./public
const DAYS = 180;                       // how long a device stays logged in
const BLOB_MAX = 8e6;                   // 8 MB per uploaded file
// the page may be embedded in other websites (an iframe); the login page and saving may not
const SEC = { 'referrer-policy': 'strict-origin-when-cross-origin', 'x-content-type-options': 'nosniff' };
const NOFRAME = { 'x-frame-options': 'DENY', 'content-security-policy': "frame-ancestors 'none'" };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...SEC, ...NOFRAME, 'content-type': 'application/json', 'cache-control': 'no-store' } });
const enc = new TextEncoder();
const b64 = u => btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

// ── login: the cookie is "expiry.signature", signed with a key made from the password
async function key(env) { return crypto.subtle.importKey('raw', enc.encode('steps-of-yu:' + env.PASSWORD), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']); }
async function sign(env, msg) { return b64(await crypto.subtle.sign('HMAC', await key(env), enc.encode(msg))); }
function same(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }
async function editor(env, req) {
  if (!env.PASSWORD) return false;
  const m = (req.headers.get('cookie') || '').match(/(?:^|;\s*)yu=([^;]+)/); if (!m) return false;
  const [exp, sig] = decodeURIComponent(m[1]).split('.'); if (!exp || !sig || +exp < Date.now()) return false;
  return same(sig, await sign(env, exp));
}
function loginPage(msg, status = 200) {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>Steps of Yu · log in</title>
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#070808;font:15px system-ui,sans-serif;color:#f3f0ea}
form{display:flex;flex-direction:column;gap:12px;width:min(320px,86vw);padding:26px;border:1px solid #ffffff3a;background:linear-gradient(140deg,#ffffff14,#ffffff05)}
.g{font:44px serif;color:#9fd3c7;text-align:center}input,button{font:16px system-ui;padding:12px;border:1px solid #ffffff40;background:#0e1010;color:inherit;border-radius:6px}
button{background:#f3f0ea;color:#070808;cursor:pointer}.m{color:#e6a08f;min-height:1em;font-size:13px}a{color:#9fd3c7;font-size:13px;text-align:center}</style></head><body>
<form method="post" action="/login"><div class="g">禹</div><input type="password" name="pw" placeholder="password" autocomplete="current-password" autofocus required><button>log in to edit</button><div class="m">${msg || ''}</div><a href="/">back to the page</a></form></body></html>`,
    { status, headers: { ...SEC, ...NOFRAME, 'content-type': 'text/html;charset=utf-8', 'cache-control': 'no-store' } });
}
async function login(env, req) {
  if (!env.PASSWORD) return loginPage('No password is set yet. Add a PASSWORD secret in Cloudflare.', 503);
  const ip = req.headers.get('cf-connecting-ip') || '?', fk = 'fail:' + ip, fails = +(await env.YU.get(fk)) || 0;
  if (fails >= 10) return loginPage('Too many tries. Wait an hour.', 429);
  const form = await req.formData(), pw = String(form.get('pw') || '');
  if (!same(pw, String(env.PASSWORD))) { await env.YU.put(fk, String(fails + 1), { expirationTtl: 3600 }); await new Promise(r => setTimeout(r, 600)); return loginPage('Not that one.', 401); }
  if (fails) await env.YU.delete(fk);
  const exp = String(Date.now() + DAYS * 864e5), val = encodeURIComponent(exp + '.' + await sign(env, exp));
  return new Response(null, { status: 303, headers: { ...SEC, location: '/', 'set-cookie': `yu=${val}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`, 'cache-control': 'no-store' } });
}

// ── the page's settings and text: {rev, changed, data}
async function getConfig(env, req) {
  const cur = await env.YU.get('config', 'json');
  return J({ rev: cur ? cur.rev | 0 : 0, data: cur ? cur.data : null, editor: await editor(env, req) });
}
async function putConfig(env, req) {
  let body; try { body = await req.json(); } catch (e) { return J({ error: 'bad json' }, 400); }
  if (!body || typeof body.data !== 'object' || body.data === null) return J({ error: 'no data' }, 400);
  const s = JSON.stringify(body.data); if (s.length > 5e5) return J({ error: 'too big' }, 413);
  const cur = (await env.YU.get('config', 'json')) || { rev: 0, data: null };
  if (!body.force && (body.base | 0) !== (cur.rev | 0)) return J({ error: 'conflict', rev: cur.rev }, 409);
  // the first save of each day keeps the copy from before it, for a year
  const today = new Date().toISOString().slice(0, 10);
  if (cur.data && !(await env.YU.get('day:' + today))) await env.YU.put('day:' + today, JSON.stringify(cur), { expirationTtl: 365 * 86400 });
  const next = { rev: (cur.rev | 0) + 1, changed: Date.now(), data: body.data };
  await env.YU.put('config', JSON.stringify(next));
  return J({ rev: next.rev });
}

// ── uploaded files: frames, a GIF, a font
const OK_TYPE = /^(image\/(webp|png|gif|jpeg)|font\/(woff2?|ttf|otf)|application\/(font-woff2?|x-font-ttf|x-font-otf|vnd\.ms-opentype|octet-stream))$/;
async function blobPut(env, req, url) {
  const id = url.searchParams.get('id') || ''; if (!/^[\w-]{6,64}$/.test(id)) return J({ error: 'bad id' }, 400);
  const type = (req.headers.get('content-type') || '').split(';')[0]; if (!OK_TYPE.test(type)) return J({ error: 'not an image or font' }, 415);
  const buf = await req.arrayBuffer(); if (buf.byteLength > BLOB_MAX) return J({ error: 'too big' }, 413);
  await env.YU.put('blob:' + id, buf, { metadata: { type, size: buf.byteLength, t: Date.now() } });
  return J({ id });
}
async function blobGet(env, id) {
  id = decodeURIComponent(id); if (!/^[\w-]{6,64}$/.test(id)) return new Response('no', { status: 404, headers: SEC });
  const { value, metadata } = await env.YU.getWithMetadata('blob:' + id, 'arrayBuffer'); if (!value) return new Response('no', { status: 404, headers: SEC });
  let type = (metadata && metadata.type) || 'application/octet-stream'; if (!/^image\//.test(type)) type = 'application/octet-stream'; // fonts and others: never run as a page
  return new Response(value, { headers: { ...SEC, 'content-type': type, 'cache-control': 'public, max-age=31536000, immutable' } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), p = url.pathname, m = request.method;
    if (p === '/login') return m === 'POST' ? login(env, request) : loginPage('');
    if (p === '/logout') return new Response(null, { status: 303, headers: { ...SEC, location: '/', 'set-cookie': 'yu=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax' } });
    if (p === '/api/config') {
      if (m === 'GET') return getConfig(env, request);
      if (m === 'PUT') return (await editor(env, request)) ? putConfig(env, request) : J({ error: 'login' }, 401);
      return J({ error: 'method' }, 405);
    }
    if (p === '/api/blob') {
      if (!(await editor(env, request))) return J({ error: 'login' }, 401);
      if (m === 'PUT') return blobPut(env, request, url);
      if (m === 'DELETE') { const id = url.searchParams.get('id') || ''; if (!/^[\w-]{6,64}$/.test(id)) return J({ error: 'bad id' }, 400); await env.YU.delete('blob:' + id); return J({ ok: true }); }
      return J({ error: 'method' }, 405);
    }
    if (p.startsWith('/blob/')) return blobGet(env, p.slice(6));
    // the page: pictures are cached for 30 days, the pages themselves are checked each visit so pushes show at once
    let r = await env.ASSETS.fetch(request);
    // link previews need full addresses for the share picture and the page itself
    if ((r.headers.get('content-type') || '').includes('text/html')) {
      const abs = (el, attr) => { const v = el.getAttribute(attr); if (v && v.startsWith('/')) el.setAttribute(attr, url.origin + v); };
      r = new HTMLRewriter()
        .on('meta[property="og:image"]', { element: el => abs(el, 'content') })
        .on('head', { element: el => el.append(`<meta property="og:url" content="${url.origin}${p === '/index.html' ? '/' : p}"><link rel="canonical" href="${url.origin}${p === '/index.html' ? '/' : p}">`, { html: true }) })
        .transform(r);
    }
    const out = new Response(r.body, r);
    Object.entries(SEC).forEach(([k, v]) => out.headers.set(k, v));
    out.headers.set('cache-control', p.startsWith('/img/') ? 'public, max-age=2592000' : 'public, max-age=0, must-revalidate');
    return out;
  }
};
