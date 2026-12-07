// Run: npm test. Uses a throwaway DB in the OS temp dir and a fake OAuth provider (no network).
const test = require('node:test');
const assert = require('node:assert');
const os = require('os');
const fs = require('fs');
const path = require('path');

process.env.VERCEL = '1'; // makes db.js use the temp dir
process.env.TMP = process.env.TEMP = process.env.TMPDIR = fs.mkdtempSync(path.join(os.tmpdir(), 'vantage-test-'));
process.env.SESSION_SECRET = 'test-secret-'.padEnd(40, 'x');
process.env.GOOGLE_CLIENT_ID = 'gid';
process.env.GOOGLE_CLIENT_SECRET = 'gsecret';

const db = require('../server/db');
const { handleAuth } = require('../server/routes/auth');
const { handleLibrary } = require('../server/routes/library');

function call(handler, { method = 'GET', url = '/', headers = {}, body } = {}, ...args) {
  return new Promise(resolve => {
    const out = { status: 200, headers: {}, body: '' };
    const req = { method, url, headers: { host: 'localhost:3000', ...headers }, body };
    const res = {
      set statusCode(v) { out.status = v; }, get statusCode() { return out.status; },
      setHeader(k, v) { out.headers[k.toLowerCase()] = v; },
      end(b = '') { out.body = b; resolve(out); }
    };
    handler(req, res, ...args);
  });
}

test('forged or tampered tokens are rejected', () => {
  const crypto = require('crypto');
  const p = Buffer.from(JSON.stringify({ userId: 'usr_arka_master' })).toString('base64');
  const old = `${p}.${crypto.createHmac('sha256', 'vantage_jwt_secret_key_2026').update(p).digest('hex')}`;
  assert.strictEqual(db.verifyToken(old), null);
  const good = db.generateToken({ id: 'u1' });
  assert.strictEqual(db.verifyToken(good).userId, 'u1');
  assert.strictEqual(db.verifyToken(good.slice(0, -2) + 'AA'), null);
  assert.strictEqual(db.verifyToken(db.sign({ userId: 'u1', exp: Date.now() - 1 })), null);
});

test('library needs a login; guests get their own account', async () => {
  const anon = await call(handleLibrary, { method: 'POST', body: { id: 'x', title: 't' } });
  assert.strictEqual(anon.status, 401);
  const g1 = JSON.parse((await call(handleAuth, { method: 'POST' }, 'guest')).body);
  const g2 = JSON.parse((await call(handleAuth, { method: 'POST' }, 'guest')).body);
  assert.notStrictEqual(g1.user.id, g2.user.id);
  assert.notStrictEqual(g1.user.id, 'usr_arka_master');
});

test('google oauth: start -> callback signs in, rejects a missing nonce', async () => {
  const realFetch = global.fetch;
  global.fetch = async url => ({
    ok: true,
    json: async () => String(url).includes('token')
      ? { access_token: 'at' }
      : { sub: 'g-123', email: 'new@creator.com', email_verified: true, name: 'New Creator' }
  });
  try {
    const providers = JSON.parse((await call(handleAuth, {}, 'providers')).body).providers;
    assert.deepStrictEqual(providers.sort(), ['google', 'youtube']);

    const started = await call(handleAuth, { method: 'POST' }, 'oauth/google/start');
    const authUrl = new URL(JSON.parse(started.body).url);
    const state = authUrl.searchParams.get('state');
    const nonce = started.headers['set-cookie'].match(/oauth_nonce=([^;]+)/)[1];
    assert.strictEqual(authUrl.searchParams.get('redirect_uri'), 'http://localhost:3000/api/auth/oauth/google/callback');

    const cb = `/api/auth/oauth/google/callback?code=c&state=${encodeURIComponent(state)}`;
    const noCookie = await call(handleAuth, { url: cb }, 'oauth/google/callback');
    assert.match(noCookie.headers.location, /^\/#auth_error=/);

    const ok = await call(handleAuth, { url: cb, headers: { cookie: `oauth_nonce=${nonce}` } }, 'oauth/google/callback');
    const token = decodeURIComponent(ok.headers.location.replace('/#auth=', ''));
    const user = db.findUserById(db.verifyToken(token).userId);
    assert.strictEqual(user.email, 'new@creator.com');
    assert.strictEqual(user.oauth.google, 'g-123');
  } finally {
    global.fetch = realFetch;
  }
});
