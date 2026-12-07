// Accessibility: axe-core (WCAG 2.1 A/AA) plus checks axe cannot do on gradients.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const CREATOR = {
  platform: 'youtube', handle: '@mkbhd', name: 'Marques Brownlee', avatar: '', followers: 19100000, baseline: 2400000,
  posts: [], recent: [],
  outliers: [{ id: 'v1', url: 'https://www.youtube.com/watch?v=abcdefghijk', title: 'The Worst Product I Have Ever Reviewed', thumbnail: '', views: 27500000, multiplier: 11.5, published: '2026-12-01T00:00:00Z' }]
};

async function signIn(page, withCreator) {
  await page.route('**/api/live/status', r => r.fulfill({ json: { youtube: true, instagram: true, analysis: true } }));
  await page.route('**/api/live/creator?**', r => r.fulfill({ json: CREATOR }));
  const { token } = await (await page.request.post('/api/auth/guest')).json();
  await page.goto(`/#auth=${encodeURIComponent(token)}`);
  await expect(page.locator('body')).toHaveClass(/is-ready/);
  if (withCreator) {
    await page.fill('#input-competitor-handle', 'mkbhd');
    await page.click('#btn-fetch-competitor');
    await expect(page.locator('.creator-detail .post-author')).toHaveText('Marques Brownlee');
  }
}

const serious = v => v.filter(x => ['serious', 'critical'].includes(x.impact))
  .map(x => `${x.id}: ${x.help} -> ${x.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ')}`);

const axe = page => new AxeBuilder({ page })
  .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
  .exclude('.modal-overlay:not(.active)').exclude('#auth-portal-overlay:not(.active)').exclude('.drawer-overlay:not(.active)')
  .analyze();

test('dashboard has no serious accessibility violations', async ({ page }) => {
  await signIn(page, true);
  expect(serious((await axe(page)).violations)).toEqual([]);
});

test('next-video tab has no serious accessibility violations', async ({ page }) => {
  await signIn(page, false);
  await page.locator('.dash-tab[data-pane="next"]').click();
  await expect(page.locator('.idea-concept-card').first()).toBeVisible();
  expect(serious((await axe(page)).violations)).toEqual([]);
});

test('white text only sits on the dark part of the petrol gradients', async ({ page }) => {
  await signIn(page, true);
  // The banner fades to light at the bottom: its text must stay in the top 72%.
  const low = await page.evaluate(() => {
    const b = document.querySelector('.hero-banner').getBoundingClientRect();
    return [...document.querySelectorAll('.hero-banner *')]
      .filter(el => el.checkVisibility() && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
      .filter(el => el.getBoundingClientRect().bottom > b.top + b.height * 0.72)
      .map(el => el.textContent.trim().slice(0, 30));
  });
  expect(low).toEqual([]);
  // Cards with white text on a gradient: every linear stop gives at least 4.5:1 against white.
  const weak = await page.evaluate(() => {
    const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const out = [];
    document.querySelectorAll('.card-insight, .creator-detail').forEach(el => {
      const linear = (getComputedStyle(el).backgroundImage.match(/linear-gradient\((.*)\)/) || [])[1] || '';
      (linear.match(/rgba?\([^)]*\)/g) || []).forEach(c => {
        const ratio = 1.05 / (lum(c.match(/[\d.]+/g).slice(0, 3).map(Number)) + 0.05);
        if (ratio < 4.5) out.push(el.className + ' ' + c + ' ' + ratio.toFixed(2));
      });
    });
    return out;
  });
  expect(weak).toEqual([]);
});

test('icon-only buttons have names; every image has alt text', async ({ page }) => {
  await signIn(page, true);
  const unnamed = await page.evaluate(() => [...document.querySelectorAll('button, a[href]')]
    .filter(b => b.checkVisibility() && !b.textContent.trim() && !b.getAttribute('aria-label') && !b.getAttribute('title'))
    .map(b => b.id || b.className));
  expect(unnamed).toEqual([]);
  const noAlt = await page.evaluate(() => [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).map(i => i.src.slice(0, 60)));
  expect(noAlt).toEqual([]);
});

test('keyboard: tab reaches the nav and shows a visible focus ring', async ({ page }) => {
  await signIn(page, false);
  await page.locator('#nav-trending').focus();
  await page.keyboard.press('Tab');
  const ring = await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; });
  expect(ring).toBe(true);
});

test.describe('motion', () => {
  test.use({ reducedMotion: 'no-preference' });
  test('dashboard starts blurred and fades into focus', async ({ page }) => {
    await page.route('**/app.js*', async r => { await new Promise(res => setTimeout(res, 300)); r.continue(); });
    const { token } = await (await page.request.post('/api/auth/guest')).json();
    await page.goto(`/#auth=${encodeURIComponent(token)}`, { waitUntil: 'commit' });
    await expect(page.locator('body')).toHaveClass(/is-loading/);
    await expect(page.locator('body')).toHaveClass(/is-ready/);
    await page.waitForTimeout(1200);
    const filter = await page.locator('#section-trending').evaluate(el => getComputedStyle(el).filter);
    expect(filter === 'none' || filter === 'blur(0px)').toBe(true);
  });
});
