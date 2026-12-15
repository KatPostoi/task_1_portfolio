import { expect, test } from '@playwright/test';

for (const width of [320, 390, 768, 1024, 1025, 1440, 2560]) {
  test(`research baselines, gallery insets and menu hover at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/projects/logobook');
    await page.locator('h1').waitFor();
    await page.evaluate(() => document.fonts.ready);
    const research = page.locator('#logobook-arfe-research');
    await research.scrollIntoViewIfNeeded();
    for (const image of await research.locator('img').all()) await image.evaluate(el => (el as HTMLImageElement).decode());
    const geometry = await research.evaluate(el => {
      const captions = [...el.querySelectorAll('.logobook-audience-caption, .logobook-moodboard figure:last-child figcaption')].map(node => node.getBoundingClientRect().top);
      const photos = [...el.querySelectorAll('.logobook-audience li:nth-child(n+4) img, .logobook-moodboard figure:last-child img')].map(node => node.getBoundingClientRect().bottom);
      const ratios = [...el.querySelectorAll('img')].map(node => {
        const box = node.getBoundingClientRect();
        return Math.abs(box.width / box.height - node.naturalWidth / node.naturalHeight);
      });
      return { captions, photos, ratios };
    });
    expect(Math.abs(geometry.captions[1] - geometry.captions[2])).toBeLessThan(1);
    expect(Math.abs(geometry.photos[3] - geometry.photos[4])).toBeLessThan(1);
    if (width > 1024) {
      expect(Math.max(...geometry.captions) - Math.min(...geometry.captions)).toBeLessThan(1);
      expect(Math.max(...geometry.photos) - Math.min(...geometry.photos)).toBeLessThan(1);
    }
    expect(geometry.ratios.every(delta => delta < 0.02)).toBe(true);

    await page.goto('/projects/nebons-007');
    const gallery = page.locator('.nebons-gallery-card');
    await gallery.scrollIntoViewIfNeeded();
    for (const image of await gallery.locator('img').all()) await image.evaluate(el => (el as HTMLImageElement).decode());
    expect(await gallery.evaluate(el => {
      const card = el.getBoundingClientRect();
      return [...el.querySelectorAll('img')].every(image => {
        const box = image.getBoundingClientRect();
        return box.left >= card.left + 23.9 && box.right <= card.right - 23.9
          && box.top >= card.top + 23.9 && box.bottom <= card.bottom - 23.9
          && Math.abs(box.width / box.height - image.naturalWidth / image.naturalHeight) < 0.02;
      });
    })).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);

    const toggle = page.getByRole('button', { name: 'Открыть меню', exact: true });
    await toggle.hover();
    await expect(toggle.locator('.site-header__icon span').first()).toHaveCSS('background-color', 'rgb(144, 159, 205)');
    await toggle.click();
    const close = page.getByRole('button', { name: 'Закрыть меню', exact: true });
    await close.hover();
    await expect(close.locator('.site-header__icon span').first()).toHaveCSS('background-color', 'rgb(144, 159, 205)');
    await page.mouse.move(0, 0);
    await expect(close.locator('.site-header__icon span').first()).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await page.mouse.move(0, 0);
    await expect(toggle.locator('.site-header__icon span').first()).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  });
}
