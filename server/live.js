/**
 * Live creator data: real numbers, real photos, real transcripts.
 *
 *   YouTube    YouTube Data API v3                  YOUTUBE_API_KEY
 *   Instagram  Apify public-profile scraper          APIFY_TOKEN   (no Instagram login, so no account risk)
 *   Analysis   Gemini watches the video itself      GEMINI_API_KEY
 *
 * GET  /api/live/status                         which sources are configured
 * GET  /api/live/creator?platform=&handle=      profile + recent posts + outliers (cached 15 min)
 * POST /api/live/analyze  { url }                transcript, hook, structure (cached 24 h)
 * GET  /api/live/image?u=                        photo proxy (IG/YT CDNs block hotlinking)
 */
const https = require('https');

const TTL_CREATOR = 15 * 60 * 1000;
const TTL_ANALYSIS = 24 * 60 * 60 * 1000;
const GEMINI_MODEL = process.env.GEMINI_VIDEO_MODEL || 'gemini-2.5-flash';
const MAX_VIDEO_BYTES = 18 * 1024 * 1024; // Gemini inline limit is 20 MB per request
const IMAGE_HOSTS = /(^|\.)(cdninstagram\.com|fbcdn\.net|ytimg\.com|ggpht\.com|googleusercontent\.com)$/i;

const cache = new Map();
function cached(key, ttl, fn) {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < ttl) return hit.value;
  const value = fn().catch(err => { cache.delete(key); throw err; });
  cache.set(key, { at: Date.now(), value });
  if (cache.size > 500) cache.delete(cache.keys().next().value);
  return value;
}

const keys = () => ({
  youtube: process.env.YOUTUBE_API_KEY || '',
  apify: process.env.APIFY_TOKEN || '',
  gemini: process.env.GEMINI_API_KEY || process.env.LLM_API_KEY || ''
});

class LiveError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

async function getJson(url, opts = {}) {
  const r = await fetch(url, { ...opts, headers: { Accept: 'application/json', ...(opts.headers || {}) } });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) {
    const msg = body.error?.message || body.error?.type || body.message || `HTTP ${r.status}`;
    throw new LiveError(r.status === 404 ? 404 : 502, `${new URL(url).hostname}: ${msg}`);
  }
  return body;
}

const median = a => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const cleanHandle = h => String(h || '').trim().replace(/^https?:\/\/[^/]+\//, '').replace(/^@/, '').replace(/[/?#].*$/, '');

/** Adds the creator's usual views and each post's multiple of it. */
function withOutliers(creator) {
  const views = creator.posts.map(p => p.views).filter(v => v > 0);
  const baseline = Math.round(median(views));
  creator.baseline = baseline;
  creator.posts.forEach(p => { p.multiplier = baseline && p.views ? +(p.views / baseline).toFixed(1) : null; });
  creator.outliers = creator.posts.filter(p => p.multiplier >= 2).sort((a, b) => b.multiplier - a.multiplier);
  creator.fetched_at = new Date().toISOString();
  return creator;
}

// ---------------- YouTube ----------------
async function youtubeCreator(handle) {
  const key = keys().youtube;
  if (!key) throw new LiveError(503, 'Add YOUTUBE_API_KEY to load live YouTube data.');
  const api = (path, q) => getJson(`https://www.googleapis.com/youtube/v3/${path}?${new URLSearchParams({ ...q, key })}`);

  const byId = /^UC[\w-]{22}$/.test(handle);
  const ch = await api('channels', { part: 'snippet,statistics,contentDetails', ...(byId ? { id: handle } : { forHandle: '@' + handle }) });
  const c = (ch.items || [])[0];
  if (!c) throw new LiveError(404, `No YouTube channel @${handle}.`);

  const uploads = await api('playlistItems', { part: 'contentDetails', maxResults: '30', playlistId: c.contentDetails.relatedPlaylists.uploads });
  const ids = (uploads.items || []).map(i => i.contentDetails.videoId);
  const vids = ids.length ? await api('videos', { part: 'snippet,statistics,contentDetails', id: ids.join(',') }) : { items: [] };

  return withOutliers({
    platform: 'youtube',
    handle: '@' + (c.snippet.customUrl || handle).replace(/^@/, ''),
    name: c.snippet.title,
    avatar: c.snippet.thumbnails?.high?.url || c.snippet.thumbnails?.default?.url || '',
    followers: Number(c.statistics.subscriberCount || 0),
    total_posts: Number(c.statistics.videoCount || 0),
    posts: (vids.items || []).map(v => ({
      id: v.id,
      url: `https://www.youtube.com/watch?v=${v.id}`,
      title: v.snippet.title,
      thumbnail: v.snippet.thumbnails?.high?.url || v.snippet.thumbnails?.medium?.url || '',
      views: Number(v.statistics.viewCount || 0),
      likes: Number(v.statistics.likeCount || 0),
      comments: Number(v.statistics.commentCount || 0),
      published: v.snippet.publishedAt,
      duration: v.contentDetails.duration,
      is_video: true
    }))
  });
}

// ---------------- Instagram (Apify) ----------------
async function apify(actor, input, timeoutSecs = 90) {
  const token = keys().apify;
  if (!token) throw new LiveError(503, 'Add APIFY_TOKEN to load live Instagram data.');
  const url = `https://api.apify.com/v2/acts/${actor}/run-sync-get-dataset-items?timeout=${timeoutSecs}`;
  return getJson(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(input)
  });
}

const igPost = p => ({
  id: p.shortCode || p.id,
  url: p.url || `https://www.instagram.com/p/${p.shortCode}/`,
  title: String(p.caption || '').split('\n')[0].slice(0, 160),
  caption: p.caption || '',
  thumbnail: p.displayUrl || '',
  video_url: p.videoUrl || '',
  views: Number(p.videoPlayCount || p.videoViewCount || p.playsCount || 0),
  likes: Number(p.likesCount || 0),
  comments: Number(p.commentsCount || 0),
  published: p.timestamp || null,
  duration: p.videoDuration || null,
  is_video: p.type === 'Video' || !!p.videoUrl || p.productType === 'clips'
});

async function instagramCreator(handle) {
  const items = await apify('apify~instagram-profile-scraper', { usernames: [handle] });
  const u = (Array.isArray(items) ? items : [])[0];
  if (!u || u.error) throw new LiveError(404, `No public Instagram account @${handle}.`);
  return withOutliers({
    platform: 'instagram',
    handle: '@' + (u.username || handle),
    name: u.fullName || u.username || handle,
    avatar: u.profilePicUrlHD || u.profilePicUrl || '',
    followers: Number(u.followersCount || 0),
    total_posts: Number(u.postsCount || 0),
    posts: (u.latestPosts || []).map(igPost)
  });
}

function getCreator(platform, rawHandle) {
  const handle = cleanHandle(rawHandle);
  if (!/^[\w.-]{1,60}$/.test(handle)) return Promise.reject(new LiveError(400, 'Enter a handle like @mkbhd.'));
  if (platform === 'youtube') return cached(`yt:${handle.toLowerCase()}`, TTL_CREATOR, () => youtubeCreator(handle));
  if (platform === 'instagram') return cached(`ig:${handle.toLowerCase()}`, TTL_CREATOR, () => instagramCreator(handle));
  return Promise.reject(new LiveError(400, 'Platform must be youtube or instagram.'));
}

// ---------------- Video analysis (Gemini) ----------------
const ANALYSIS_PROMPT = `You are a short-form video strategist. Watch this video and listen to the audio.
Return JSON only, with this shape:
{
  "transcript": [{"t": "0:00", "text": "spoken words, in the original language"}],
  "on_screen_text": ["text overlays in order"],
  "hook": {"text": "first 3 seconds, spoken or shown", "type": "question | bold claim | pattern interrupt | story | result first | curiosity gap | other", "why_it_works": "one sentence"},
  "structure": [{"t": "0:00", "beat": "what happens", "purpose": "why it is there"}],
  "pacing": "cuts per 10 seconds and how fast it feels, one sentence",
  "retention_tricks": ["specific techniques used"],
  "cta": "the call to action, or empty",
  "remake": ["three concrete ways to make a better version of this for another creator"]
}
If there is no speech, return an empty transcript and rely on on-screen text.`;

const youtubeId = url => (String(url).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
const igShortcode = url => (String(url).match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reel|reels|tv)\/([\w-]+)/) || [])[1];

async function gemini(parts) {
  const key = keys().gemini;
  if (!key) throw new LiveError(503, 'Add GEMINI_API_KEY to analyse videos.');
  const res = await getJson(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      contents: [{ parts: [...parts, { text: ANALYSIS_PROMPT }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.2 }
    })
  });
  const text = res.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
  try { return JSON.parse(text); } catch { throw new LiveError(502, 'The model returned an unreadable analysis. Try again.'); }
}

async function downloadVideo(url) {
  const host = new URL(url).hostname;
  if (!IMAGE_HOSTS.test(host)) throw new LiveError(400, 'Unexpected video host.');
  const r = await fetch(url);
  if (!r.ok) throw new LiveError(502, `Video download failed (${r.status}).`);
  if (Number(r.headers.get('content-length') || 0) > MAX_VIDEO_BYTES) throw new LiveError(413, 'Video is too long to analyse (over 18 MB).');
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length > MAX_VIDEO_BYTES) throw new LiveError(413, 'Video is too long to analyse (over 18 MB).');
  return buf;
}

function analyzeVideo(url) {
  const yt = youtubeId(url);
  if (yt) {
    const canonical = `https://www.youtube.com/watch?v=${yt}`;
    return cached(`an:yt:${yt}`, TTL_ANALYSIS, async () => ({
      platform: 'youtube', url: canonical,
      ...(await gemini([{ file_data: { file_uri: canonical, mime_type: 'video/*' } }]))
    }));
  }
  const sc = igShortcode(url);
  if (sc) {
    return cached(`an:ig:${sc}`, TTL_ANALYSIS, async () => {
      const items = await apify('apify~instagram-scraper', { directUrls: [`https://www.instagram.com/p/${sc}/`], resultsType: 'posts', resultsLimit: 1 });
      const p = (Array.isArray(items) ? items : [])[0];
      if (!p || p.error) throw new LiveError(404, 'That post is private, deleted or not found.');
      if (!p.videoUrl) throw new LiveError(400, 'That post is a photo, not a video.');
      const video = await downloadVideo(p.videoUrl);
      return {
        platform: 'instagram', url: `https://www.instagram.com/p/${sc}/`, post: igPost(p),
        ...(await gemini([{ inline_data: { mime_type: 'video/mp4', data: video.toString('base64') } }]))
      };
    });
  }
  return Promise.reject(new LiveError(400, 'Paste a YouTube or Instagram video link.'));
}

// ---------------- Creator photo, no API key needed for YouTube ----------------
// YouTube: the og:image of the public channel page. Instagram: only through the Apify scraper (needs APIFY_TOKEN).
const HANDLE_OK = /^[A-Za-z0-9._-]{1,60}$/;
function creatorFace(platform, rawHandle) {
  const handle = cleanHandle(rawHandle);
  if (!HANDLE_OK.test(handle)) return Promise.reject(new LiveError(400, 'Bad handle.'));
  return cached(`face:${platform}:${handle.toLowerCase()}`, 24 * 3600e3, async () => {
    if (platform === 'youtube') {
      const r = await fetch(`https://www.youtube.com/@${encodeURIComponent(handle)}`, { headers: { 'Accept-Language': 'en' } });
      if (!r.ok) throw new LiveError(404, 'Channel not found.');
      const m = (await r.text()).match(/<meta property="og:image" content="([^"]+)"/);
      if (!m) throw new LiveError(404, 'No channel photo.');
      return m[1].replace(/=s\d+-/,'=s176-');
    }
    if (platform === 'instagram' && keys().apify) {
      const d = await getCreator('instagram', handle);
      if (d.avatar) return d.avatar;
    }
    throw new LiveError(404, 'No photo available.');
  });
}

// ---------------- Image proxy ----------------
function proxyImage(res, raw) {
  let u;
  try { u = new URL(raw); } catch { return send(res, 400, { error: 'Bad image URL.' }); }
  if (u.protocol !== 'https:' || !IMAGE_HOSTS.test(u.hostname)) return send(res, 400, { error: 'Image host not allowed.' });
  https.get(u, { headers: { 'User-Agent': 'Mozilla/5.0' } }, up => {
    const type = String(up.headers['content-type'] || '');
    if (up.statusCode !== 200 || !type.startsWith('image/')) { up.resume(); return send(res, 502, { error: 'Image unavailable.' }); }
    res.statusCode = 200;
    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control', 'public, max-age=21600');
    let size = 0;
    up.on('data', c => { size += c.length; if (size > 5 * 1024 * 1024) { up.destroy(); res.end(); } });
    up.pipe(res);
  }).on('error', () => send(res, 502, { error: 'Image unavailable.' }));
}

function send(res, status, body) {
  if (res.headersSent) return res.end();
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function readBody(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  return new Promise(resolve => {
    let s = '';
    req.on('data', c => { s += c; if (s.length > 1e5) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(s || '{}')); } catch { resolve({}); } });
    req.on('error', () => resolve({}));
  });
}

/** currentUser is required for anything that spends API credits. */
async function handleLive(req, res, action, currentUser) {
  const url = new URL(req.url, 'http://x');
  try {
    if (action === 'status') {
      const k = keys();
      return send(res, 200, { youtube: !!k.youtube, instagram: !!k.apify, analysis: !!k.gemini });
    }
    if (action === 'image' && req.method === 'GET') return proxyImage(res, url.searchParams.get('u'));
    if (action === 'face' && req.method === 'GET') {
      return proxyImage(res, await creatorFace(url.searchParams.get('platform'), url.searchParams.get('handle')));
    }
    if (!currentUser) return send(res, 401, { error: 'Sign in required' });
    if (action === 'creator' && req.method === 'GET') {
      return send(res, 200, await getCreator(url.searchParams.get('platform'), url.searchParams.get('handle')));
    }
    if (action === 'analyze' && req.method === 'POST') {
      const { url: videoUrl } = await readBody(req);
      return send(res, 200, await analyzeVideo(videoUrl));
    }
    return send(res, 404, { error: `Unknown live endpoint: ${action}` });
  } catch (err) {
    if (!(err instanceof LiveError)) console.warn('[live]', err.message);
    return send(res, err.status || 500, { error: err instanceof LiveError ? err.message : 'Live data is unavailable right now.' });
  }
}

module.exports = { handleLive, getCreator, analyzeVideo, withOutliers, cleanHandle, _cache: cache };
