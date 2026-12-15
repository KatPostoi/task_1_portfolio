import { expect, test } from '@playwright/test';

const stages = ['website', 'mobile', 'pages', 'lineup', 'responsive', 'gallery'];

for (const width of [320, 390, 768, 1024, 1440, 2560]) {
  test(`Nebons keeps the desktop composition and adapts to ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/projects/nebons-007');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Проект «Nebons.007»');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole('heading', { name: 'DIFFERENT EXTENSIONS' })).toBeVisible();
    await expect(page.locator('.nebons-caption')).toHaveText(['Website design', 'Mobile app design']);
    expect(await page.locator('[data-nebons-block]').evaluateAll(nodes => nodes.map(node => node.getAttribute('data-nebons-block')))).toEqual(stages);
    await expect(page.locator('.project-page__placeholder')).toHaveCount(0);
    await expect(page.locator('.nebons-document img')).toHaveCount(16);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    const title = await page.locator('.nebons-title').boundingBox();
    expect(title!.x).toBeGreaterThanOrEqual(0);
    expect(title!.x + title!.width).toBeLessThanOrEqual(width);
    const pair = await page.locator('.nebons-phone-pair img').evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()));
    expect(Math.abs(pair[0].top - pair[1].top)).toBeLessThan(1);
    expect(pair[1].left).toBeGreaterThanOrEqual(pair[0].right);
    for (const section of await page.locator('.nebons-section').all()) {
      await expect(section).toHaveCSS('padding-top', '0px');
      await expect(section).toHaveCSS('padding-bottom', '0px');
      if (width > 768) {
        await expect(section).toHaveCSS('padding-left', '140px');
        await expect(section).toHaveCSS('padding-right', '140px');
      }
      const frame = section.locator('.nebons-designs, :scope > .nebons-stage').first();
      const insets = await frame.evaluate(el => {
        const frame = el.getBoundingClientRect();
        const section = el.parentElement!.getBoundingClientRect();
        return { left: frame.left - section.left, right: section.right - frame.right };
      });
      expect(Math.abs(insets.left - insets.right)).toBeLessThan(1);
      expect(await frame.evaluate(el => {
        const frame = el.getBoundingClientRect();
        return [...el.querySelectorAll('img')].every(image => {
          const box = image.getBoundingClientRect();
          return box.width > 0 && box.height > 0 && box.left >= frame.left - 1 && box.right <= frame.right + 1
            && box.top >= frame.top - 1 && box.bottom <= frame.bottom + 1;
        });
      })).toBe(true);
    }
    const cards = await page.locator('.nebons-website, .nebons-mobile-card').evaluateAll(nodes => nodes.map(el => el.getBoundingClientRect().toJSON()));
    if (width > 1024) {
      expect(Math.abs(cards[0].top - cards[1].top)).toBeLessThan(1);
      expect(cards[1].left - cards[0].right).toBeCloseTo(30, 0);
    } else {
      expect(cards[1].top - cards[0].bottom).toBeCloseTo(140, 0);
    }
    const gaps = await page.locator('.nebons-document > .nebons-section, .nebons-document > .nebons-lineup').evaluateAll(nodes => nodes.slice(1).map((el, i) => el.getBoundingClientRect().top - nodes[i].getBoundingClientRect().bottom));
    expect(gaps.every(gap => Math.abs(gap - 140) < 1)).toBe(true);
    await expect(page.locator('.nebons-lineup')).toHaveCSS('padding-inline', '0px');
    const lineup = await page.locator('.nebons-phone-lineup').boundingBox();
    expect(lineup!.width).toBe(width);
    await page.locator('.contacts').scrollIntoViewIfNeeded();
    const next = page.locator('.project-navigation--bottom a[rel="next"]');
    await expect(next).toHaveAttribute('href', '/projects/brrro');
    await next.click();
    await expect(page.locator('h1')).toHaveText('Проект «BRRRO»');
  });
}

test('all sixteen Nebons assets decode with natural proportions and valid production URLs', async ({ page, request }) => {
  await page.goto('/projects/nebons-007');
  await page.locator('h1').waitFor();
  const licenseUrl = await page.locator('link[rel="license"]').getAttribute('href');
  expect(licenseUrl).toBeTruthy();
  const license = await request.get(licenseUrl!);
  expect(license.ok()).toBe(true);
  expect(await license.text()).toContain('SIL OPEN FONT LICENSE');
  for (const image of await page.locator('.nebons-document img').all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate(el => (el as HTMLImageElement).decode());
  }
  const images = await page.locator('.nebons-document img').evaluateAll(nodes => (nodes as HTMLImageElement[]).map(image => {
    const box = image.getBoundingClientRect();
    return { src: image.currentSrc, natural: image.naturalWidth / image.naturalHeight, rendered: box.width / box.height, alt: image.getAttribute('alt') };
  }));
  expect(new Set(images.map(image => image.src)).size).toBe(16);
  for (const image of images) {
    expect(image.alt).not.toBeNull();
    expect(Math.abs(image.natural - image.rendered)).toBeLessThan(0.01);
    expect(image.src).not.toContain('/specs/');
    expect(image.src).not.toContain('/src/');
    const response = await request.get(image.src);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toMatch(/^image\/webp/);
  }
});

test('Nebons stays usable without web fonts on a short phone screen', async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com|\.(woff2|ttf)/, route => route.abort());
  await page.setViewportSize({ width: 320, height: 300 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/projects/nebons-007');
  await page.locator('h1').waitFor();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.getByRole('button', { name: 'Открыть меню', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.locator('.contacts').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Наверх', exact: true }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
