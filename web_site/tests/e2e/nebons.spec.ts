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
    if (width === 1440) {
      const geometry = await page.evaluate(() => {
        const document = window.document.querySelector('.nebons-document')!.getBoundingClientRect();
        const card = window.document.querySelector('.nebons-website')!.getBoundingClientRect();
        const monitor = window.document.querySelector('.nebons-monitor')!.getBoundingClientRect();
        return { height: document.height, cardX: card.left, cardY: card.top - document.top, imageX: monitor.left, imageY: monitor.top - document.top };
      });
      expect(geometry.height).toBe(10285);
      expect(geometry.cardX).toBe(26);
      expect(Math.abs(geometry.cardY - 423)).toBeLessThan(1);
      expect(geometry.imageX).toBe(166);
      expect(Math.abs(geometry.imageY - 561)).toBeLessThan(1);
    }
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
