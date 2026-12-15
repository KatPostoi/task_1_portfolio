import { expect, test } from '@playwright/test';

for (const width of [320, 390, 768, 1024, 1440, 2560]) {
  test(`BRRRO case and its video fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/projects/brrro');
    await expect(page.locator('h1')).toHaveText('Проект «BRRRO»');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.project-page__placeholder')).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Для тебя и твоего BRRRO' })).toBeVisible();
    await expect(page.locator('.brrro-cover-art img')).toHaveAttribute('src', /cover-.*\.webp$/);
    await expect(page.locator('.brrro-document img[loading="eager"]')).toHaveCount(1);
    const video = page.locator('.brrro-motion');
    await expect(video).toHaveAttribute('controls', '');
    await expect(video).toHaveAttribute('playsinline', '');
    await expect(video).toHaveAttribute('preload', 'metadata');
    await expect(video).toHaveAttribute('poster', /motion-poster-.*\.webp$/);
    const cover = await page.locator('.brrro-cover-art').boundingBox();
    const motion = await video.boundingBox();
    if (width <= 768) {
      expect(motion!.y).toBeGreaterThanOrEqual(cover!.y + cover!.height + 29);
      expect(Math.abs(motion!.x - cover!.x)).toBeLessThan(1);
    } else {
      expect(motion!.x).toBeGreaterThan(cover!.x + cover!.width * 0.6);
      expect(motion!.x + motion!.width).toBeLessThanOrEqual(cover!.x + cover!.width);
      expect(motion!.y + motion!.height).toBeLessThanOrEqual(cover!.y + cover!.height);
    }
    expect(Math.abs(motion!.width / motion!.height - 761 / 1080)).toBeLessThan(0.01);
    await video.scrollIntoViewIfNeeded();
    await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).readyState)).toBeGreaterThanOrEqual(2);
    await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).currentTime)).toBeGreaterThan(0);
    expect(await video.evaluate(el => {
      const video = el as HTMLVideoElement;
      return { width: video.videoWidth, height: video.videoHeight, muted: video.muted, loop: video.loop };
    })).toEqual({ width: 761, height: 1080, muted: true, loop: true });
    const fullPage = page.getByAltText('Полный макет главной страницы BRRRO: первый экран, товары, категории и контакты');
    await fullPage.scrollIntoViewIfNeeded();
    await fullPage.evaluate(el => (el as HTMLImageElement).decode());
    const dimensions = await fullPage.boundingBox();
    expect(Math.abs(dimensions!.width / dimensions!.height - 1920 / 3480)).toBeLessThan(0.01);
    await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).paused)).toBe(true);
    await page.locator('.brrro-closing').scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    await expect(page.locator('#contacts')).toHaveCount(1);
    const nav = page.locator('.project-navigation--bottom');
    await expect(nav.locator('a[rel="prev"]')).toHaveAttribute('href', '/projects/nebons-007');
    await expect(nav.locator('a[rel="next"]')).toHaveAttribute('href', '/projects/logobook');
    await page.getByRole('button', { name: 'Наверх', exact: true }).click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    expect(errors).toEqual([]);
  });
}

test('BRRRO production images and video decode from actual media resources', async ({ page, request }) => {
  await page.goto('/projects/brrro');
  const urls = await page.locator('.brrro-document img').evaluateAll(nodes => [...new Set((nodes as HTMLImageElement[]).map(el => el.src))]);
  expect(urls).toHaveLength(3);
  for (const url of urls) {
    expect(new URL(url).pathname).toMatch(/^\/assets\/.*\.webp$/);
    const response = await request.get(url);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(/^image\/webp/);
  }
  await page.evaluate(urls => Promise.all(urls.map(async src => { const image = new Image(); image.src = src; await image.decode(); })), urls);
  const video = page.locator('.brrro-motion');
  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).videoWidth)).toBe(761);
  const source = await video.getAttribute('src');
  expect(source).toMatch(/^\/assets\/total-video-.*\.mp4$/);
  const response = await request.get(source!, { headers: { Range: 'bytes=0-1023' } });
  expect(response.status()).toBe(206);
  expect(response.headers()['content-type']).toMatch(/^video\/mp4/);
  expect((await response.body()).byteLength).toBe(1024);
});

test('BRRRO respects reduced motion and retains native keyboard playback controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/projects/brrro');
  const video = page.locator('.brrro-motion');
  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).readyState)).toBeGreaterThanOrEqual(2);
  expect(await video.evaluate(el => ({ paused: (el as HTMLVideoElement).paused, time: (el as HTMLVideoElement).currentTime }))).toEqual({ paused: true, time: 0 });
  await video.focus();
  await page.keyboard.press('Space');
  await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).currentTime)).toBeGreaterThan(0);
  await page.keyboard.press('Space');
  await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).paused)).toBe(true);
});

test('blocked autoplay preserves the BRRRO poster and controls without script errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => { HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('Autoplay blocked', 'NotAllowedError')); });
  await page.goto('/projects/brrro');
  const video = page.locator('.brrro-motion');
  await video.scrollIntoViewIfNeeded();
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute('controls', '');
  expect(await video.evaluate(el => (el as HTMLVideoElement).paused)).toBe(true);
  const poster = await video.getAttribute('poster');
  expect(await page.evaluate(async src => { const image = new Image(); image.src = src!; await image.decode(); return image.naturalWidth; }, poster)).toBe(761);
  expect(errors).toEqual([]);
});


test('a manual pause survives scrolling away and back to the BRRRO cover', async ({ page }) => {
  await page.goto('/projects/brrro');
  const video = page.locator('.brrro-motion');
  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).currentTime)).toBeGreaterThan(0);
  await video.focus();
  await page.keyboard.press('Space');
  await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).paused)).toBe(true);
  await page.locator('.brrro-closing').scrollIntoViewIfNeeded();
  await video.scrollIntoViewIfNeeded();
  // Wait for the observer to run by checking that the element has re-entered the viewport.
  await expect(video).toBeInViewport();
  expect(await video.evaluate(el => (el as HTMLVideoElement).paused)).toBe(true);
  await video.focus();
  await page.keyboard.press('Space');
  await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).paused)).toBe(false);
});
