import { expect, test } from '@playwright/test';

for (const width of [320, 390, 768, 1024, 1440, 2560]) {
  test(`Logopediya preserves its case composition at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/projects/logopediya');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Проект «ЛОГОПЕДиЯ»');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.project-page__placeholder')).toHaveCount(0);
    const hero = page.locator('.logopediya-hero');
    await expect(hero.locator('img[loading="eager"]')).toHaveCount(2);
    const backdrop = await hero.evaluate(el => {
      const style = getComputedStyle(el, '::before');
      return { blur: style.filter, opacity: parseFloat(style.opacity), blue: getComputedStyle(el).getPropertyValue('--logopediya-blue').trim() };
    });
    expect(backdrop.blur).toMatch(/blur\((12|18)px\)/);
    expect(backdrop.opacity).toBeGreaterThan(0);
    expect(backdrop.blue).toBe('#1925a9');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    const collage = page.locator('.logopediya-collage');
    const panels = await collage.locator(':scope > div').evaluateAll(nodes => nodes.map(el => el.getBoundingClientRect().toJSON()));
    if (width <= 768) {
      expect(panels[1].top).toBeGreaterThanOrEqual(panels[0].bottom + 29);
      expect(panels[2].top).toBeGreaterThanOrEqual(panels[1].bottom + 29);
    } else {
      const box = await collage.boundingBox();
      expect(panels.every(p => p.left >= box!.x - 1 && p.right <= box!.x + box!.width + 1 && p.bottom <= box!.y + box!.height + 1)).toBe(true);
      expect(panels[1].right).toBeGreaterThan(panels[0].left);
    }
    const gallery = page.getByRole('list', { name: 'Записаться на урок' });
    await gallery.focus();
    await expect(gallery).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => gallery.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
    const summary = page.locator('.logopediya-components summary');
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.logopediya-components')).toHaveAttribute('open', '');
    const components = page.getByAltText('Компоненты и состояния элементов дизайн-системы');
    await components.scrollIntoViewIfNeeded();
    await components.evaluate(el => (el as HTMLImageElement).decode());
    expect(await components.evaluate(el => Math.abs(el.getBoundingClientRect().width / el.getBoundingClientRect().height - (el as HTMLImageElement).naturalWidth / (el as HTMLImageElement).naturalHeight))).toBeLessThan(0.01);
    const bottomLinks = page.locator('.project-navigation--bottom a');
    await expect(bottomLinks.first()).toHaveCSS('color', 'rgb(255, 255, 255)');
    await expect(bottomLinks.last()).toHaveAttribute('href', '/projects/nebons-007');
    await expect(page.locator('#contacts')).toHaveCount(1);
  });
}

test('all 31 Logopediya exports decode and preserve their proportions in production', async ({ page, request }) => {
  await page.goto('/projects/logopediya');
  await page.locator('h1').waitFor();
  await page.locator('.logopediya-components summary').click();
  const urls = await page.locator('.logopediya-document img').evaluateAll(nodes => [...new Set((nodes as HTMLImageElement[]).map(el => el.src))]);
  expect(urls).toHaveLength(31);
  for (const url of urls) {
    expect(new URL(url).pathname).toMatch(/^\/assets\/.*\.webp$/);
    const response = await request.get(url);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toMatch(/^image\/webp/);
  }
  await page.evaluate(async urls => { await Promise.all(urls.map(async src => { const image = new Image(); image.src = src; await image.decode(); })); }, urls);
  const ratios = await page.locator('.logopediya-document img').evaluateAll(nodes => (nodes as HTMLImageElement[]).filter(el => !el.closest('.logopediya-hero')).map(el => Math.abs(el.getBoundingClientRect().width / el.getBoundingClientRect().height - el.naturalWidth / el.naturalHeight)));
  expect(ratios.every(delta => delta < 0.02)).toBe(true);
  expect(await page.locator('.logopediya-document img:not([loading="lazy"])').count()).toBe(2);
});

test('Logopediya supports reduced motion, unavailable fonts and a short phone screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route(/fonts\.(googleapis|gstatic)\.com|\.(woff2|ttf)/, route => route.abort());
  await page.goto('/projects/logopediya');
  await page.locator('h1').waitFor();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.getByRole('button', { name: 'Открыть меню', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.locator('#contacts').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Наверх', exact: true }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
