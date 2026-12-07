// Live data: npm test. Fake YouTube, Apify and Gemini responses; no keys or network needed.
const test = require('node:test');
const assert = require('node:assert');

process.env.YOUTUBE_API_KEY = 'yt-key';
process.env.APIFY_TOKEN = 'apify-token';
process.env.GEMINI_API_KEY = 'gemini-key';
const live = require('../server/live');

const json = (body, status = 200) => ({ ok: status < 400, status, headers: new Map(), json: async () => body });
const calls = [];
function mockFetch(routes) {
  global.fetch = async (url, opts = {}) => {
    calls.push({ url: String(url), opts });
    for (const [match, reply] of routes) if (String(url).includes(match)) return typeof reply === 'function' ? reply(url, opts) : reply;
    throw new Error('unexpected fetch ' + url);
  };
}

function call(action, { method = 'GET', url = '/', body, user = { id: 'u1' } } = {}) {
  return new Promise(resolve => {
    const out = { status: 200, headers: {}, body: '' };
    const req = { method, url, headers: {}, body };
    const res = {
      set statusCode(v) { out.status = v; }, get statusCode() { return out.status; }, headersSent: false,
      setHeader(k, v) { out.headers[k.toLowerCase()] = v; },
      end(b = '') { out.body = b; out.json = b ? JSON.parse(b) : null; resolve(out); }
    };
    live.handleLive(req, res, action, user);
  });
}

test.beforeEach(() => { live._cache.clear(); calls.length = 0; });

test('youtube creator: real photo, subscribers, usual views and outliers', async () => {
  mockFetch([
    ['/channels?', json({ items: [{ id: 'UCx', snippet: { title: 'Marques', customUrl: '@mkbhd', thumbnails: { high: { url: 'https://yt3.ggpht.com/a.jpg' } } }, statistics: { subscriberCount: '19100000', videoCount: '1700' }, contentDetails: { relatedPlaylists: { uploads: 'UUx' } } }] })],
    ['/playlistItems?', json({ items: ['a', 'b', 'c', 'd', 'e'].map(id => ({ contentDetails: { videoId: id } })) })],
    ['/videos?', json({ items: [100, 120, 90, 110, 900].map((v, i) => ({ id: 'abcde'[i], snippet: { title: 'T' + i, publishedAt: '2026-12-01', thumbnails: { high: { url: 'https://i.ytimg.com/' + i } } }, statistics: { viewCount: String(v * 1000) }, contentDetails: { duration: 'PT10M' } })) })]
  ]);
  const r = await call('creator', { url: '/api/live/creator?platform=youtube&handle=@mkbhd' });
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.json.avatar, 'https://yt3.ggpht.com/a.jpg');
  assert.strictEqual(r.json.followers, 19100000);
  assert.strictEqual(r.json.baseline, 110000);
  assert.deepStrictEqual(r.json.outliers.map(o => [o.id, o.multiplier]), [['e', 8.2]]);
  assert.match(calls[0].url, /forHandle=%40mkbhd/);
});

test('instagram creator comes from the Apify public-profile scraper, not an Instagram login', async () => {
  mockFetch([['apify~instagram-profile-scraper', json([{
    username: 'farmley', fullName: 'Farmley', profilePicUrlHD: 'https://scontent.cdninstagram.com/p.jpg', followersCount: 410000, postsCount: 900,
    latestPosts: [10, 12, 11, 80].map((v, i) => ({ shortCode: 'S' + i, caption: 'Cap ' + i + '\nmore', type: 'Video', videoPlayCount: v * 1000, displayUrl: 'https://scontent.cdninstagram.com/' + i }))
  }])]]);
  const r = await call('creator', { url: '/api/live/creator?platform=instagram&handle=farmley' });
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.json.avatar, 'https://scontent.cdninstagram.com/p.jpg');
  assert.strictEqual(r.json.outliers[0].id, 'S3');
  assert.strictEqual(r.json.outliers[0].title, 'Cap 3');
  assert.strictEqual(calls[0].opts.headers.Authorization, 'Bearer apify-token');
  assert.ok(!calls[0].url.includes('apify-token'), 'token must not be in the URL');
});

test('results are cached so refreshing does not burn API credits', async () => {
  let n = 0;
  mockFetch([['apify~', () => { n++; return json([{ username: 'x', latestPosts: [] }]); }]]);
  await call('creator', { url: '/?platform=instagram&handle=x' });
  await call('creator', { url: '/?platform=instagram&handle=X' });
  assert.strictEqual(n, 1);
});

test('spending endpoints need a login; bad handles and missing keys give clear errors', async () => {
  assert.strictEqual((await call('creator', { url: '/?platform=youtube&handle=a', user: null })).status, 401);
  assert.strictEqual((await call('analyze', { method: 'POST', body: { url: 'x' }, user: null })).status, 401);
  assert.strictEqual((await call('creator', { url: '/?platform=youtube&handle=a%20b' })).status, 400);
  const saved = process.env.YOUTUBE_API_KEY;
  delete process.env.YOUTUBE_API_KEY;
  const r = await call('creator', { url: '/?platform=youtube&handle=mkbhd' });
  process.env.YOUTUBE_API_KEY = saved;
  assert.strictEqual(r.status, 503);
  assert.match(r.json.error, /YOUTUBE_API_KEY/);
});

test('youtube analysis: Gemini watches the video by URL and returns transcript + hook', async () => {
  mockFetch([['generativelanguage', (url, opts) => {
    const body = JSON.parse(opts.body);
    assert.strictEqual(body.contents[0].parts[0].file_data.file_uri, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    assert.strictEqual(opts.headers['x-goog-api-key'], 'gemini-key');
    return json({ candidates: [{ content: { parts: [{ text: JSON.stringify({ transcript: [{ t: '0:00', text: 'Hi' }], hook: { text: 'Hi', type: 'question' } }) }] } }] });
  }]]);
  const r = await call('analyze', { method: 'POST', body: { url: 'https://youtu.be/dQw4w9WgXcQ?t=3' } });
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.json.hook.type, 'question');
  assert.strictEqual(r.json.transcript[0].text, 'Hi');
});

test('instagram analysis: scrapes the reel, downloads the video, sends the bytes to Gemini', async () => {
  mockFetch([
    ['apify~instagram-scraper', json([{ shortCode: 'C1', videoUrl: 'https://scontent.cdninstagram.com/v.mp4', type: 'Video', caption: 'x' }])],
    ['cdninstagram.com/v.mp4', { ok: true, status: 200, headers: new Map([['content-length', '4']]), arrayBuffer: async () => new Uint8Array([1, 2, 3, 4]).buffer }],
    ['generativelanguage', (url, opts) => {
      const part = JSON.parse(opts.body).contents[0].parts[0];
      assert.strictEqual(part.inline_data.mime_type, 'video/mp4');
      assert.strictEqual(part.inline_data.data, Buffer.from([1, 2, 3, 4]).toString('base64'));
      return json({ candidates: [{ content: { parts: [{ text: '{"hook":{"text":"Wait"},"transcript":[]}' }] } }] });
    }]
  ]);
  const r = await call('analyze', { method: 'POST', body: { url: 'https://www.instagram.com/reel/C1/?igsh=abc' } });
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.json.hook.text, 'Wait');
  assert.strictEqual(r.json.post.video_url, 'https://scontent.cdninstagram.com/v.mp4');
});

test('image proxy only fetches Instagram/YouTube CDNs over https', async () => {
  for (const u of ['http://scontent.cdninstagram.com/a.jpg', 'https://evil.com/a.jpg', 'https://cdninstagram.com.evil.com/a.jpg', 'https://169.254.169.254/', 'nonsense']) {
    const r = await call('image', { url: '/?u=' + encodeURIComponent(u), user: null });
    assert.strictEqual(r.status, 400, u);
  }
});

test('youtube face needs no key: reads the public channel photo; bad handles are refused', async () => {
  mockFetch([['youtube.com/@mkbhd', { ok: true, status: 200, text: async () => '<meta property="og:image" content="https://yt3.googleusercontent.com/abc=s900-c-k">' }]]);
  const got = [];
  const https = require('https');
  const realGet = https.get;
  https.get = (u, o, cb) => { got.push(String(u)); return { on() { return this; } }; };
  call('face', { url: '/?platform=youtube&handle=@mkbhd', user: null }); // never ends: the stub swallows the image request
  await new Promise(r => setTimeout(r, 20));
  https.get = realGet;
  assert.deepStrictEqual(got, ['https://yt3.googleusercontent.com/abc=s176-c-k']);
  assert.strictEqual((await call('face', { url: '/?platform=youtube&handle=a%20b', user: null })).status, 400);
});
