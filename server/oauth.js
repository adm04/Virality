/**
 * OAuth 2.0 sign-in and account linking: Google, GitHub, YouTube, Instagram.
 * Authorization-code flow, no dependencies (Node 18+ fetch).
 *
 * POST /api/auth/oauth/:provider/start     -> { url }  (send Authorization to link to the current user)
 * GET  /api/auth/oauth/:provider/callback  -> redirects to /#auth=<session token> or /#auth_error=<msg>
 * GET  /api/auth/providers                 -> providers that have credentials configured
 */
const crypto = require('crypto');
const db = require('./db');

const PROVIDERS = {
  google: {
    env: 'GOOGLE',
    authorize: 'https://accounts.google.com/o/oauth2/v2/auth',
    token: 'https://oauth2.googleapis.com/token',
    scope: 'openid email profile',
    async profile(t) {
      const u = await getJson('https://openidconnect.googleapis.com/v1/userinfo', t);
      return { id: u.sub, email: u.email_verified ? u.email : null, name: u.name, avatar: u.picture };
    }
  },
  youtube: {
    env: 'GOOGLE',               // same Google client, extra read-only YouTube scope
    authorize: 'https://accounts.google.com/o/oauth2/v2/auth',
    token: 'https://oauth2.googleapis.com/token',
    scope: 'openid email profile https://www.googleapis.com/auth/youtube.readonly',
    identity: 'google',          // signs in as the same user as "google"
    async profile(t) {
      const [u, ch] = await Promise.all([
        getJson('https://openidconnect.googleapis.com/v1/userinfo', t),
        getJson('https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true', t)
      ]);
      const c = (ch.items || [])[0];
      return {
        id: u.sub, email: u.email_verified ? u.email : null, name: u.name, avatar: u.picture,
        account: c && {
          channel_id: c.id,
          title: c.snippet.title,
          handle: c.snippet.customUrl || '',
          subscribers: Number(c.statistics.subscriberCount || 0),
          views: Number(c.statistics.viewCount || 0),
          videos: Number(c.statistics.videoCount || 0)
        }
      };
    }
  },
  github: {
    env: 'GITHUB',
    authorize: 'https://github.com/login/oauth/authorize',
    token: 'https://github.com/login/oauth/access_token',
    scope: 'read:user user:email',
    async profile(t) {
      const [u, emails] = await Promise.all([
        getJson('https://api.github.com/user', t),
        getJson('https://api.github.com/user/emails', t).catch(() => [])
      ]);
      const primary = (Array.isArray(emails) ? emails : []).find(e => e.primary && e.verified);
      return { id: String(u.id), email: primary ? primary.email : null, name: u.name || u.login, avatar: u.avatar_url };
    }
  },
  instagram: {
    env: 'INSTAGRAM',            // Instagram API with Instagram Login (Business/Creator accounts)
    authorize: 'https://www.instagram.com/oauth/authorize',
    token: 'https://api.instagram.com/oauth/access_token',
    scope: 'instagram_business_basic',
    async profile(t) {
      const u = await getJson(
        `https://graph.instagram.com/me?fields=user_id,username,account_type,followers_count,media_count&access_token=${encodeURIComponent(t)}`);
      return {
        id: String(u.user_id || u.id), email: null, name: u.username,
        account: { username: u.username, type: u.account_type, followers: u.followers_count || 0, posts: u.media_count || 0 }
      };
    }
  }
};

const creds = p => ({
  id: process.env[`${PROVIDERS[p].env}_CLIENT_ID`],
  secret: process.env[`${PROVIDERS[p].env}_CLIENT_SECRET`]
});

function configured() {
  return Object.keys(PROVIDERS).filter(p => { const c = creds(p); return c.id && c.secret; });
}

async function getJson(url, token) {
  const headers = { Accept: 'application/json', 'User-Agent': 'vantage-oauth' };
  if (token && !url.includes('access_token=')) headers.Authorization = `Bearer ${token}`;
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(`${new URL(url).hostname} returned ${r.status}`);
  return r.json();
}

function baseUrl(req) {
  if (process.env.PUBLIC_URL) return process.env.PUBLIC_URL.replace(/\/$/, '');
  const proto = (req.headers['x-forwarded-proto'] || '').split(',')[0] || (req.socket?.encrypted ? 'https' : 'http');
  return `${proto}://${req.headers['x-forwarded-host'] || req.headers.host}`;
}

const redirectUri = (req, p) => `${baseUrl(req)}/api/auth/oauth/${p}/callback`;

function cookie(req, name) {
  const m = (req.headers.cookie || '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : null;
}

function nonceCookie(req, value, maxAge) {
  const secure = baseUrl(req).startsWith('https') ? '; Secure' : '';
  return `oauth_nonce=${value}; Path=/api/auth/oauth; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function redirect(res, location) {
  res.statusCode = 302;
  res.setHeader('Location', location);
  res.end();
}

// --- start: build the provider URL. State is signed and bound to an HttpOnly nonce cookie (CSRF). ---
function start(req, res, provider, currentUser) {
  const nonce = crypto.randomBytes(16).toString('hex');
  const state = db.sign({ p: provider, n: nonce, uid: currentUser ? currentUser.id : null, exp: Date.now() + 10 * 60 * 1000 });
  const q = new URLSearchParams({
    client_id: creds(provider).id,
    redirect_uri: redirectUri(req, provider),
    response_type: 'code',
    scope: PROVIDERS[provider].scope,
    state
  });
  if (PROVIDERS[provider].env === 'GOOGLE') q.set('prompt', 'select_account');
  res.setHeader('Set-Cookie', nonceCookie(req, nonce, 600));
  send(res, 200, { url: `${PROVIDERS[provider].authorize}?${q}` });
}

async function exchangeCode(req, provider, code) {
  const c = creds(provider);
  const r = await fetch(PROVIDERS[provider].token, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: c.id, client_secret: c.secret, code,
      grant_type: 'authorization_code', redirect_uri: redirectUri(req, provider)
    })
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok || !data.access_token) throw new Error(data.error_description || data.error_message || 'Token exchange failed');
  return data.access_token;
}

// --- callback: verify state + nonce, exchange the code, then sign in or link. ---
async function callback(req, res, provider) {
  const url = new URL(req.url, 'http://x');
  const fail = msg => {
    res.setHeader('Set-Cookie', nonceCookie(req, '', 0));
    redirect(res, `/#auth_error=${encodeURIComponent(msg)}`);
  };
  if (url.searchParams.get('error')) return fail('Sign-in was cancelled.');

  const state = db.unsign(url.searchParams.get('state'));
  if (!state || state.p !== provider || state.exp < Date.now() || state.n !== cookie(req, 'oauth_nonce')) {
    return fail('Sign-in expired. Try again.');
  }

  try {
    const token = await exchangeCode(req, provider, url.searchParams.get('code'));
    const info = await PROVIDERS[provider].profile(token);
    const identity = PROVIDERS[provider].identity || provider;
    const linkTo = state.uid ? db.findUserById(state.uid) : null;
    const user = db.upsertOAuthUser(identity, info, linkTo);
    if (info.account) db.saveConnectedAccount(user.id, provider, info.account);
    res.setHeader('Set-Cookie', nonceCookie(req, '', 0));
    redirect(res, `/#auth=${encodeURIComponent(db.generateToken(user))}`);
  } catch (err) {
    console.warn(`[OAuth ${provider}]`, err.message);
    fail(err.message === 'ACCOUNT_LINKED_ELSEWHERE'
      ? 'That account is already connected to another Virality user.'
      : 'Could not finish sign-in. Try again.');
  }
}

/** Returns true if it handled the request. */
async function handleOAuth(req, res, action, currentUser) {
  if (action === 'providers') {
    send(res, 200, { providers: configured() });
    return true;
  }
  const m = action.match(/^oauth\/([a-z]+)\/(start|callback)$/);
  if (!m) return false;
  const [, provider, step] = m;
  if (!PROVIDERS[provider] || !configured().includes(provider)) {
    send(res, 404, { error: `${provider} sign-in is not configured.` });
    return true;
  }
  if (step === 'start' && req.method === 'POST') start(req, res, provider, currentUser);
  else if (step === 'callback' && req.method === 'GET') await callback(req, res, provider);
  else send(res, 405, { error: 'Method Not Allowed' });
  return true;
}

module.exports = { handleOAuth, PROVIDERS };
