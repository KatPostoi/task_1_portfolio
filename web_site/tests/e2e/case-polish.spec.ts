import { expect, test } from '@playwright/test';

for (const width of [320, 390, 768, 1024, 1280, 1440, 2560]) {
  test(`education directions align across each row at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.locator('h1').waitFor();
    await page.evaluate(() => document.fonts.ready);
    const cards = await page.locator('.education-wrapper__card').evaluateAll(nodes => nodes.map(card => ({
      row: Math.round(card.getBoundingClientRect().top),
      direction: card.children[2].getBoundingClientRect().top,
      overflow: card.scrollWidth - card.clientWidth,
    })));
    for (const row of new Set(cards.map(card => card.row))) {
      const positions = cards.filter(card => card.row === row).map(card => card.direction);
      expect(Math.max(...positions) - Math.min(...positions)).toBeLessThan(1);
    }
    expect(cards.every(card => card.overflow <= 1)).toBe(true);
  });

  test(`case separators, overlay arrows and logobook refinements at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of ['logobook', 'guideline']) {
      await page.goto(`/projects/${slug}`);
      await page.locator('h1').waitFor();
      await page.evaluate(() => document.fonts.ready);
      const surface = page.locator('main');
      const blocks = page.locator(`[data-${slug}-block]`);
      const first = await blocks.first().boundingBox();
      const last = await blocks.last().boundingBox();
      for (const [position, block] of [['top', first], ['bottom', last]] as const) {
        const nav = surface.locator(`.project-navigation--${position}`);
        await expect(nav).toHaveCSS('position', 'absolute');
        await expect(nav).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
        const box = await nav.boundingBox();
        expect(box!.y).toBeGreaterThanOrEqual(block!.y - 1);
        expect(box!.y + box!.height).toBeLessThanOrEqual(block!.y + block!.height + 1);
        for (const link of await nav.locator('a').all()) {
          const centers = await link.evaluate(el => {
            const text = el.querySelector('span')!.getBoundingClientRect();
            const arrow = el.querySelector('svg')!.getBoundingClientRect();
            return Math.abs(text.top + text.height / 2 - arrow.top - arrow.height / 2);
          });
          expect(centers).toBeLessThan(1);
        }
      }
      await expect(surface.locator('.project-navigation--top a').first()).toHaveCSS('color', 'rgb(255, 255, 255)');
      if (slug === 'logobook') {
        await expect(surface.locator('.project-navigation--bottom a[rel="next"]')).toHaveCSS('color', 'rgb(14, 13, 13)');
        const center = await page.locator('.logobook-cover__title').evaluate(el => {
          const title = el.getBoundingClientRect();
          const cover = el.closest('.logobook-cover')!.getBoundingClientRect();
          return { x: Math.abs(title.left + title.width / 2 - cover.left - cover.width / 2), y: Math.abs(title.top + title.height / 2 - cover.top - cover.height / 2) };
        });
        expect(center.x).toBeLessThan(1);
        expect(center.y).toBeLessThan(1);
        const mosaic = page.locator('.logobook-mosaic');
        const mosaicWidth = await mosaic.evaluate(el => el.getBoundingClientRect().width);
        expect(Math.abs(mosaicWidth - await page.evaluate(() => document.documentElement.clientWidth))).toBeLessThan(1);
        await mosaic.scrollIntoViewIfNeeded();
        for (const image of await mosaic.locator('img').all()) await image.evaluate(el => (el as HTMLImageElement).decode());
        const ratios = await mosaic.locator('img').evaluateAll(nodes => (nodes as HTMLImageElement[]).map(img => {
          const r = img.getBoundingClientRect();
          return Math.abs(r.width / r.height - img.naturalWidth / img.naturalHeight);
        }));
        expect(ratios.every(delta => delta < 0.02)).toBe(true);
        const contained = await mosaic.locator('img').evaluateAll(nodes => nodes.every(img => {
          const image = img.getBoundingClientRect();
          const cell = img.parentElement!.getBoundingClientRect();
          return image.width > 0 && image.height > 0
            && image.left >= cell.left - 1 && image.right <= cell.right + 1
            && image.top >= cell.top - 1 && image.bottom <= cell.bottom + 1;
        }));
        expect(contained).toBe(true);
        const clearance = await mosaic.evaluate(el => {
          const mosaic = el.getBoundingClientRect();
          const nav = document.querySelector('.project-navigation--bottom')!.getBoundingClientRect();
          return nav.top - mosaic.bottom;
        });
        expect(clearance).toBeGreaterThanOrEqual(0);
      }
      const gaps = await page.locator(`.${slug}-spread`).evaluateAll(nodes => nodes.map(el => {
        const [left, right] = [...el.children].map(node => node.getBoundingClientRect());
        return { color: getComputedStyle(el).backgroundColor, gap: Math.abs(left.top - right.top) < 1 ? right.left - left.right : right.top - left.bottom };
      }));
      expect(gaps.length).toBeGreaterThan(0);
      expect(gaps.every(gap => Math.abs(gap.gap - (width > 1024 ? 0 : 2)) < 1 && gap.color === 'rgb(144, 159, 205)')).toBe(true);
      if (slug === 'logobook') {
        const next = surface.locator('.project-navigation--bottom a[rel="next"]');
        await next.scrollIntoViewIfNeeded();
        const arrow = next.locator('svg');
        await arrow.click();
        await expect(page.locator('h1')).toHaveText('Проект «Гайдлайн»');
      }
    }
  });
}

test('logobook closing keeps loaded artwork above the navigation on a short desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 300 });
  await page.goto('/projects/logobook');
  const mosaic = page.locator('.logobook-mosaic');
  await mosaic.scrollIntoViewIfNeeded();
  for (const image of await mosaic.locator('img').all()) {
    await image.evaluate(el => (el as HTMLImageElement).decode());
  }
  const bounds = await mosaic.evaluate(el => {
    const mosaic = el.getBoundingClientRect();
    const closing = el.closest('.logobook-closing')!.getBoundingClientRect();
    const nav = document.querySelector('.project-navigation--bottom')!.getBoundingClientRect();
    return { top: mosaic.top - closing.top, clearance: nav.top - mosaic.bottom, height: closing.height };
  });
  expect(bounds.height).toBe(300);
  expect(bounds.top).toBeGreaterThanOrEqual(0);
  expect(bounds.clearance).toBeGreaterThanOrEqual(0);
});

test('overlay links can inherit the black tone of a light project surface', async ({ page }) => {
  await page.goto('/projects/brrro');
  await page.locator('main').evaluate(el => {
    el.style.backgroundColor = 'white';el.style.setProperty('--project-navigation-color', 'var(--color-black)');
  });
  for (const link of await page.locator('.project-navigation a').all()) await expect(link).toHaveCSS('color', 'rgb(14, 13, 13)');
});

for (const width of [390, 1440]) {
  test(`project links turn purple without underlining on hover at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of ['logobook', 'guideline']) {
      await page.goto(`/projects/${slug}`);
      for (const link of await page.locator('.project-navigation a').all()) {
        await link.hover();
        await expect(link).toHaveCSS('color', 'rgb(144, 159, 205)');
        await expect(link.locator('span')).toHaveCSS('text-decoration-line', 'none');
        await expect(link.locator('path')).toHaveCSS('stroke', 'rgb(144, 159, 205)');
      }
    }
  });

  test(`scroll to top stays at the right edge on home and cases at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const path of ['/', '/projects/logobook', '/projects/guideline']) {
      await page.goto(path);
      await page.locator('h1').waitFor();
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      const button = page.getByRole('button', { name: 'Наверх', exact: true });
      await expect(button).toBeVisible();
      await expect(button).toHaveCSS('right', width <= 768 ? '16px' : '32px');
      await button.click();
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    }
  });
}
