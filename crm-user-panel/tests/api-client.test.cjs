const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const ts = require('typescript');

function setup({ apiUrl = 'https://api.test.invalid/api/', fetchImpl } = {}) {
  const storage = () => { const values = new Map(); return { getItem: k => values.get(k) ?? null, setItem: (k, v) => values.set(k, String(v)), removeItem: k => values.delete(k) }; };
  const events = [];
  const window = { localStorage: storage(), sessionStorage: storage(), dispatchEvent: e => events.push(e.type) };
  const calls = [];
  const cache = new Map();
  function load(file) {
    file = path.resolve(file);
    if (cache.has(file)) return cache.get(file).exports;
    const module = { exports: {} }; cache.set(file, module);
    const source = fs.readFileSync(file, 'utf8').replaceAll('import.meta.env', '__testEnv');
    const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
    vm.runInNewContext(code, {
      module, exports: module.exports, window, Event, atob, Headers, FormData, URL, AbortSignal,
      __testEnv: { VITE_API_URL: apiUrl },
      require: name => { if (!name.startsWith('.')) throw new Error(`Unexpected dependency ${name}`); return load(path.resolve(path.dirname(file), name + '.ts')); },
      fetch: async (...args) => { calls.push(args); return fetchImpl ? fetchImpl(...args) : new Response(JSON.stringify({ ok: true }), { status: 200 }); },
    }, { filename: file });
    return module.exports;
  }
  const auth = load('src/core/auth/authSession.ts');
  const api = load('src/core/api/apiClient.ts');
  return { auth, api, load, window, events, calls };
}
const token = (exp = Math.floor(Date.now() / 1000) + 3600, extra = {}) => ['header', Buffer.from(JSON.stringify({ ...extra, exp })).toString('base64url'), 'signature'].join('.');

test('remembered and temporary sessions use one storage and remove old tokens', () => {
  const s = setup();
  s.auth.setAuthTokens('first', 'refresh-first', true);
  assert.equal(s.window.localStorage.getItem(s.auth.ACCESS_TOKEN_KEY), 'first');
  s.auth.setAuthTokens('second', 'refresh-second', false);
  assert.equal(s.window.localStorage.getItem(s.auth.ACCESS_TOKEN_KEY), null);
  assert.equal(s.auth.getAccessToken(), 'second');
  assert.equal(s.auth.getRefreshToken(), 'refresh-second');
  s.auth.clearAuthTokens(); assert.equal(s.auth.getAccessToken(), ''); assert.equal(s.auth.getRefreshToken(), '');
});
test('rejects malformed, missing-expiry and expired tokens locally', () => {
  const s = setup();
  for (const value of ['', 'bad', 'a.b.c', token(0), token('future'), token(null), token(Infinity)]) assert.equal(s.auth.isAccessTokenValid(value), false);
  assert.equal(s.auth.isAccessTokenValid(token()), true);
});
test('stale responses cannot sign out a newly established session', () => {
  const s = setup(); s.auth.setAuthTokens('new-session');
  s.auth.expireAuthSession('old-session');
  assert.equal(s.auth.getAccessToken(), 'new-session'); assert.deepEqual(s.events, []);
});
test('expiry clears access/refresh/session/flow and announces sign-in requirement', () => {
  const s = setup(); s.auth.setAuthTokens('current', 'refresh');
  s.window.localStorage.setItem(s.auth.SESSION_KEY, 'session'); s.window.sessionStorage.setItem(s.auth.FLOW_KEY, 'flow');
  s.auth.expireAuthSession('current');
  assert.equal(s.auth.getAccessToken(), ''); assert.equal(s.auth.getRefreshToken(), '');
  assert.equal(s.window.localStorage.getItem(s.auth.SESSION_KEY), null);
  assert.equal(s.window.sessionStorage.getItem(s.auth.FLOW_KEY), null);
  assert.equal(s.auth.getSessionNotice(), s.auth.SESSION_EXPIRED_NOTICE);
  assert.deepEqual(s.events, [s.auth.SESSION_EXPIRED_EVENT]);
});
test('missing backend configuration fails before fetch', async () => {
  const s = setup({ apiUrl: '' }); await assert.rejects(s.api.apiGet('/customers'), /VITE_API_URL/); assert.equal(s.calls.length, 0);
});
test('protected calls fail before fetch when local token is expired', async () => {
  const s = setup(); s.auth.setAuthTokens(token(0));
  await assert.rejects(s.api.apiGet('/customers'), /نشست/); assert.equal(s.calls.length, 0);
});
test('preserves false and zero filters, encodes query, and sends bearer without URL leakage', async () => {
  const s = setup(); const access = token(); s.auth.setAuthTokens(access);
  await s.api.apiGet('/customers', { q: 'کاشی & tile', page: 0, active: false, empty: '', missing: undefined, nullable: null });
  const [url, options] = s.calls[0]; const parsed = new URL(url);
  assert.equal(parsed.pathname, '/api/customers'); assert.equal(parsed.searchParams.get('q'), 'کاشی & tile');
  assert.equal(parsed.searchParams.get('page'), '0'); assert.equal(parsed.searchParams.get('active'), 'false');
  assert.equal(parsed.searchParams.has('empty'), false); assert.equal(parsed.searchParams.has('nullable'), false);
  assert.equal(options.headers.get('Authorization'), `Bearer ${access}`); assert.equal(url.includes(access), false);
});
test('serializes JSON but leaves multipart boundary to fetch', async () => {
  const s = setup(); s.auth.setAuthTokens(token());
  await s.api.apiPost('/notes', { title: 'QA' });
  assert.equal(s.calls[0][1].body, JSON.stringify({ title: 'QA' }));
  assert.equal(s.calls[0][1].headers.get('Content-Type'), 'application/json');
  const form = new FormData(); form.set('file', 'fixture'); await s.api.apiPost('/upload', form);
  assert.equal(s.calls[1][1].body, form); assert.equal(s.calls[1][1].headers.has('Content-Type'), false);
});
test('public authentication calls omit bearer and do not expire an existing session on 401', async () => {
  const s = setup({ fetchImpl: async () => new Response(JSON.stringify({ message: 'bad login' }), { status: 401 }) });
  const access = token(); s.auth.setAuthTokens(access);
  await assert.rejects(s.api.apiPost('/auth/login', {}, { auth: false }), /bad login/);
  assert.equal(s.calls[0][1].headers.has('Authorization'), false); assert.equal(s.auth.getAccessToken(), access);
});
test('protected 401 expires only the token used for that request', async () => {
  const s = setup({ fetchImpl: async () => new Response('{}', { status: 401 }) }); s.auth.setAuthTokens(token());
  await assert.rejects(s.api.apiGet('/disc/me'), /نشست/); assert.equal(s.auth.getAccessToken(), '');
});
test('an in-flight 401 from a previous session preserves a newer login', async () => {
  let respond; const s = setup({ fetchImpl: () => new Promise(resolve => { respond = resolve; }) });
  s.auth.setAuthTokens(token(undefined, { sub: 'old' })); const pending = s.api.apiGet('/disc/me');
  const newer = token(undefined, { sub: 'new' }); s.auth.setAuthTokens(newer);
  respond(new Response('{}', { status: 401 })); await assert.rejects(pending, /نشست/);
  assert.equal(s.auth.getAccessToken(), newer); assert.deepEqual(s.events, []);
});
for (const status of [400, 403, 404, 500]) test(`propagates HTTP ${status} as an error`, async () => {
  const s = setup({ fetchImpl: async () => new Response(JSON.stringify({ message: ['first', 'second'] }), { status }) }); s.auth.setAuthTokens(token());
  await assert.rejects(s.api.apiGet('/test'), /first، second/); assert.equal(s.auth.isAccessTokenValid(), true);
});
test('handles empty successful responses and forwards cancellation', async () => {
  const s = setup({ fetchImpl: async () => new Response(null, { status: 204 }) }); s.auth.setAuthTokens(token());
  const controller = new AbortController(); assert.equal(await s.api.apiDelete('/notes/id', { signal: controller.signal }), null);
  assert.equal(s.calls[0][1].signal, controller.signal); assert.equal(s.calls[0][1].method, 'DELETE');
});
test('propagates transport failure rather than fabricating successful data', async () => {
  const s = setup({ fetchImpl: async () => { throw new TypeError('offline'); } }); s.auth.setAuthTokens(token());
  await assert.rejects(s.api.apiGet('/test'), /offline/);
});
test('training media and details encode identifiers and retain protected fetch behavior', async () => {
  const s = setup({ fetchImpl: async () => new Response('fixture', { headers: { 'Content-Type': 'image/png' } }) }); s.auth.setAuthTokens(token());
  const training = s.load('src/core/api/trainingApi.ts'); const controller = new AbortController();
  const blob = await training.trainingMedia('id/with?query', controller.signal);
  assert.equal(blob.type, 'image/png'); assert.match(s.calls[0][0], /id%2Fwith%3Fquery$/);
  assert.equal(s.calls[0][1].signal, controller.signal); assert.match(s.calls[0][1].headers.Authorization, /^Bearer /);
});
