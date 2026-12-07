// Live data in the browser. /api/live/* is faked with page.route so no API keys are needed.
const { test, expect } = require('@playwright/test');

const CREATOR = {
  platform: 'youtube', handle: '@mkbhd', name: 'Marques Brownlee', avatar: 'https://yt3.ggpht.com/mkbhd.jpg',
  followers: 19100000, total_posts: 1700, baseline: 2400000, fetched_at: new Date().toISOString(),
  posts: [
    { id: 'p1', url: 'https://www.youtube.com/watch?v=p1aaaaaaaaa', title: 'Normal video', views: 2200000, multiplier: 0.9, published: '2026-11-20T00:00:00Z' },
    { id: 'v1', url: 'https://www.youtube.com/watch?v=abcdefghijk', title: 'The Worst Product I Have Ever Reviewed', views: 27500000, multiplier: 11.5, published: '2026-12-01T00:00:00Z' }
  ],
  outliers: [{ id: 'v1', url: 'https://www.youtube.com/watch?v=abcdefghijk', title: 'The Worst Product I Have Ever Reviewed', thumbnail: 'https://i.ytimg.com/vi/v1/hq.jpg', views: 27500000, multiplier: 11.5 }]
};
const ANALYSIS = {
  hook: { text: 'This is the worst product I have ever reviewed.', type: 'bold claim', why_it_works: 'A strong verdict before any context.' },
  transcript: [{ t: '0:00', text: 'This is the worst product I have ever reviewed.' }],
  structure: [{ t: '0:00', beat: 'Verdict first', purpose: 'Sets the stakes' }],
  retention_tricks: ['Open loop on the price'], remake: ['Lead with your verdict'], cta: '', on_screen_text: []
};
const PIXEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkaGj4DwAFhAKAqfK4ZQAAAABJRU5ErkJggg==', 'base64');

async function signIn(page) {
  await page.route('**/api/live/status', r => r.fulfill({ json: { youtube: true, instagram: true, analysis: true } }));
  await page.route('**/api/live/creator?**', r => r.fulfill({ json: CREATOR }));
  await page.route('**/api/live/image?**', r => r.fulfill({ body: PIXEL, contentType: 'image/png' }));
  await page.route('**/api/live/analyze', r => r.fulfill({ json: ANALYSIS }));
  const { token } = await (await page.request.post('/api/auth/guest')).json();
  await page.goto(`/#auth=${encodeURIComponent(token)}`);
  await expect(page.locator('#trending-cards-container .trend-card').first()).toBeVisible();
}

test('a new account starts with an empty competitor list and suggestions', async ({ page }) => {
  await signIn(page);
  await expect(page.locator('.comp-empty-title')).toHaveText('Build your competitor list');
  await expect(page.locator('.comp-suggest-btn')).not.toHaveCount(0);
  await expect(page.locator('#competitor-stories .story[data-handle]')).toHaveCount(0);
  // No live data: charts show the marked sample set, never unlabelled numbers.
  await expect(page.locator('.bento')).toHaveClass(/is-sample/);
  await expect(page.locator('#chart-breakouts svg').first()).toBeVisible();
});

test('charts draw from live data: views per post, breakout map, share', async ({ page }) => {
  await signIn(page);
  await page.fill('#input-competitor-handle', 'mkbhd');
  await page.click('#btn-fetch-competitor');
  for (const id of ['#chart-trend', '#chart-breakouts', '#chart-perf']) {
    await expect(page.locator(id + ' svg').first()).toBeVisible();
    await expect(page.locator(id)).not.toHaveClass(/chart-empty/);
  }
  await expect(page.locator('#chart-share .share-row')).toHaveCount(1);
  await expect(page.locator('#chart-share .share-pct')).toHaveText('100%');
  await expect(page.locator('#activity-list .activity-row')).toHaveCount(2);
  await expect(page.locator('#perf-creator')).toHaveValue(/mkbhd/);
  await expect(page.locator('.bento')).not.toHaveClass(/is-sample/);
  // The scatter has one dot per dated post (2), the bar chart one bar per post (2).
  const dots = await page.evaluate(() => echarts.getInstanceByDom(document.getElementById('chart-breakouts')).getOption().series[0].data.length);
  expect(dots).toBe(2);
});

test('add a creator: real photo, live numbers, their outlier in the feed; then remove', async ({ page }) => {
  await signIn(page);
  await page.fill('#input-competitor-handle', '@mkbhd');
  await page.click('#btn-fetch-competitor');

  const card = page.locator('.competitor-card').first();
  await expect(card.locator('.post-author')).toHaveText('Marques Brownlee');
  await expect(card.locator('.post-meta')).toHaveText('@mkbhd · YouTube');
  await expect(card.locator('.cd-tile-val')).toHaveText(['19.1M', '2.4M', '11.5×']);
  await expect(card.locator('.outlier-chip')).toHaveText('11.5×');
  await expect(page.locator('#kpi-tracked')).toHaveText('1');
  await expect(page.locator('#kpi-best')).toHaveText('11.5×');
  await expect(page.locator('#kpi-top-post .kpi-hero-title')).toHaveText('The Worst Product I Have Ever Reviewed');
  await expect(card.locator('img.avatar-img')).toHaveAttribute('src', /\/api\/live\/image\?u=https%3A%2F%2Fyt3\.ggpht\.com/);
  await expect(page.locator('#competitor-stories .story:not(.story-suggest) img.avatar-img')).toHaveCount(1);

  const post = page.locator('#trending-cards-container .trend-card').first();
  await expect(post.locator('.post-text')).toHaveText('The Worst Product I Have Ever Reviewed');
  await expect(post.locator('.live-dot')).toBeVisible();

  // The list survives a reload and belongs to this account.
  await page.reload();
  await expect(page.locator('.competitor-card .post-author').first()).toHaveText('Marques Brownlee');

  await page.locator('.competitor-card .comp-remove').first().click();
  await expect(page.locator('.comp-empty-title')).toBeVisible();
  await expect(page.locator('#trending-cards-container .live-dot')).toHaveCount(0);
});

test('analyse a video: hook first, structure, transcript folded', async ({ page }) => {
  await signIn(page);
  await page.fill('#input-competitor-handle', 'mkbhd');
  await page.click('#btn-fetch-competitor');
  await page.locator('#trending-cards-container .btn-analyze-video').first().click();

  const modal = page.locator('#analyze-modal');
  await expect(modal.locator('.analyze-hook-text')).toHaveText(ANALYSIS.hook.text);
  await expect(modal.locator('.analyze-hook .outlier-chip')).toHaveText('bold claim');
  await expect(modal.locator('.analyze-block li').first()).toContainText('Verdict first');
  await expect(modal.locator('.analyze-transcript p').first()).toBeHidden();
  await modal.locator('.analyze-transcript summary').click();
  await expect(modal.locator('.analyze-transcript p').first()).toContainText('worst product');
  await page.keyboard.press('Escape');
  await expect(modal).not.toHaveClass(/active/);
});

test('sample posts are labelled, never passed off as live', async ({ page }) => {
  await signIn(page);
  const cards = page.locator('#trending-cards-container .trend-card');
  const n = await cards.count();
  for (let i = 0; i < n; i++) {
    const c = cards.nth(i);
    const labelled = (await c.locator('.live-dot').count()) + (await c.locator('.sample-tag').count());
    expect(labelled, `card ${i} has no Live/Sample label`).toBe(1);
  }
});

test('without keys, the card says what is missing instead of inventing numbers', async ({ page }) => {
  await signIn(page);
  await page.unroute('**/api/live/creator?**');
  await page.route('**/api/live/creator?**', r => r.fulfill({ status: 503, json: { error: 'Add APIFY_TOKEN to load live Instagram data.' } }));
  await page.selectOption('#select-competitor-platform', 'instagram');
  await page.fill('#input-competitor-handle', 'farmley');
  await page.click('#btn-fetch-competitor');
  const card = page.locator('.competitor-card').first();
  await expect(card.locator('.comp-pending')).toHaveText('Add APIFY_TOKEN to load live Instagram data.');
  await expect(card.locator('.outlier-chip')).toHaveCount(0);
  await expect(card.locator('.btn-comp-retry')).toBeVisible();
});
