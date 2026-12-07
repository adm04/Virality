// Layout and UX regressions on the dashboard, at desktop, laptop and mobile widths.
const { test, expect } = require('@playwright/test');

async function signInAsGuest(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  const res = await page.request.post('/api/auth/guest');
  const { token } = await res.json();
  await page.goto(`/#auth=${encodeURIComponent(token)}`);
  await expect(page.locator('#trending-cards-container .trend-card').first()).toBeVisible();
  return errors;
}

async function showPane(page, name) {
  await page.locator(`.dash-tab[data-pane="${name}"]`).click();
  await expect(page.locator(`.dash-pane[data-pane="${name}"]`)).toBeVisible();
}

// Visible buttons whose label wrapped onto more than one line (counts text line boxes).
const wrappedButtons = page => page.evaluate(() =>
  [...document.querySelectorAll('.btn, .format-pill, .dash-tab, .angle-chip')]
    .filter(b => b.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !b.closest('[aria-hidden="true"], .modal-overlay:not(.active), .drawer-overlay:not(.active)'))
    .filter(b => {
      // Each visible text node: if its line boxes sit on more than one row, the label wrapped.
      const walker = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
      for (let n; (n = walker.nextNode());) {
        if (!n.textContent.trim() || !n.parentElement.checkVisibility()) continue;
        const r = document.createRange();
        r.selectNodeContents(n);
        const tops = new Set([...r.getClientRects()].filter(x => x.width > 1).map(x => Math.round(x.top)));
        if (tops.size > 1) return true;
      }
      return false;
    })
    .map(b => b.textContent.trim().replace(/\s+/g, ' ')));

// Cards that stick out past the centre column.
const overflowingCards = page => page.evaluate(() => {
  const col = document.querySelector('.dash-center').getBoundingClientRect();
  return [...document.querySelectorAll('.trend-card, .competitor-card, .idea-concept-card, .stories-card, .dashboard-section')]
      .filter(c => c.checkVisibility())
    .filter(c => { const r = c.getBoundingClientRect(); return r.right > col.right + 1 || r.left < col.left - 1; })
    .map(c => c.className + ' ' + (c.querySelector('.post-author, .idea-title-text, .section-heading')?.textContent || '').trim());
});

const pageScrollsSideways = page => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);

test('spy tab: no sideways scroll, no wrapped buttons, nothing sticks out', async ({ page }) => {
  const errors = await signInAsGuest(page);
  await page.waitForTimeout(500);
  expect(await pageScrollsSideways(page), 'page scrolls sideways').toBe(false);
  expect(await wrappedButtons(page)).toEqual([]);
  expect(await overflowingCards(page)).toEqual([]);
  expect(errors).toEqual([]);
  await page.screenshot({ path: `test-results/shots/spy-${test.info().project.name}.png`, fullPage: true });
});

test('next-video tab: ideas fit the column and their buttons stay on one line', async ({ page }) => {
  const errors = await signInAsGuest(page);
  await showPane(page, 'next');
  await expect(page.locator('#section-trending')).toBeHidden();
  await expect(page.locator('.idea-concept-card').first()).toBeVisible();
  expect(await pageScrollsSideways(page), 'page scrolls sideways').toBe(false);
  expect(await wrappedButtons(page)).toEqual([]);
  expect(await overflowingCards(page)).toEqual([]);
  expect(errors).toEqual([]);
  await page.screenshot({ path: `test-results/shots/next-${test.info().project.name}.png`, fullPage: true });
});

test('post cards are scannable: one title, one stats line, max two actions', async ({ page }) => {
  await signInAsGuest(page);
  const cards = page.locator('#trending-cards-container .trend-card');
  const n = await cards.count();
  expect(n).toBeGreaterThan(0);
  for (let i = 0; i < Math.min(n, 5); i++) {
    const c = cards.nth(i);
    const author = (await c.locator('.post-author').textContent()).trim();
    const text = (await c.locator('.post-text').textContent()).trim();
    expect(text, 'title repeated in the card').not.toBe(author);
    await expect(c.locator('.post-stats')).toHaveCount(1);
    await expect(c.locator('.trend-card-actions .btn')).toHaveCount(2);
  }
});

test('idea details stay folded until asked for', async ({ page }) => {
  await signInAsGuest(page);
  await showPane(page, 'next');
  const card = page.locator('.idea-concept-card').first();
  await expect(card.locator('.idea-more p').first()).toBeHidden();
  await card.locator('.idea-more summary').click();
  await expect(card.locator('.idea-more p').first()).toBeVisible();
});

test('one font, one accent colour', async ({ page }) => {
  await signInAsGuest(page);
  const fonts = await page.evaluate(() => [...new Set(
    [...document.querySelectorAll('body *')].filter(e => e.offsetParent)
      .map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim()))]);
  expect(fonts).toEqual(['Manrope']);
  const primary = await page.locator('.btn-generate-ideas').first().evaluate(b => getComputedStyle(b).backgroundColor);
  expect(primary).toBe('rgb(15, 76, 92)'); // petrol #0f4c5c
});

test('card contents stay inside their card', async ({ page }) => {
  await signInAsGuest(page);
  for (const pane of ['spy', 'next']) {
    await showPane(page, pane);
    const spill = await page.evaluate(() => [...document.querySelectorAll('.trend-card, .competitor-card, .idea-concept-card')]
      .filter(c => c.checkVisibility())
      .flatMap(c => {
        const box = c.getBoundingClientRect();
        return [...c.querySelectorAll('.btn, .outlier-chip, .idea-opp-score, .post-text')]
          .filter(e => { const r = e.getBoundingClientRect(); return r.left < box.left - 1 || r.right > box.right + 1; })
          .map(e => e.textContent.trim().slice(0, 30));
      }));
    expect(spill, `${pane} pane`).toEqual([]);
  }
});

test('active nav item is readable on both tabs', async ({ page }) => {
  await signInAsGuest(page);
  const contrast = () => page.locator('.sidebar .nav-item.active').first().evaluate(el => {
    const rgb = c => (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
    const lum = c => { const [r, g, b] = rgb(c).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    let bgEl = el, bg = getComputedStyle(el).backgroundColor;
    // Glass fills are semi-transparent: the colour that shows through is the first opaque ancestor.
    while ((/rgba\(/.test(bg) || /transparent/.test(bg)) && bgEl.parentElement) {
      bgEl = bgEl.parentElement; bg = getComputedStyle(bgEl).backgroundColor;
      // On desktop the nav bar is see-through and sits on the top of the petrol banner.
      if (bgEl.classList.contains('sidebar') && /rgba\(0, 0, 0, 0\)|transparent/.test(bg) && innerWidth > 768) { bg = 'rgb(11, 59, 77)'; break; }
    }
    const label = [...el.querySelectorAll('span')].find(s => s.textContent.trim() && s.checkVisibility()) || el;
    const a = lum(getComputedStyle(label).color), b = lum(bg);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  });
  expect(await contrast()).toBeGreaterThan(3);
  await showPane(page, 'next');
  await page.locator('#section-ideas').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  expect(await contrast()).toBeGreaterThan(3);
});

test('sidebar never covers the feed', async ({ page }) => {
  await signInAsGuest(page);
  const hit = await page.evaluate(() => {
    const post = document.querySelector('#trending-cards-container .trend-card .post-text');
    const r = post.getBoundingClientRect();
    const top = document.elementFromPoint(r.left + 10, r.top + r.height / 2);
    return top && post.contains(top) ? null : (top && (top.className || top.tagName));
  });
  expect(hit, 'something is drawn over the first post').toBeNull();
});
