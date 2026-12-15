import { expect, test } from '@playwright/test';

const prefix = '/task_1_portfolio';
const projects = [
  ['nebons-007', 'Проект «Nebons.007»'],
  ['brrro', 'Проект «BRRRO»'],
  ['logobook', 'Проект «Логобук»'],
  ['guideline', 'Проект «Гайдлайн»'],
  ['logopediya', 'Проект «ЛОГОПЕДиЯ»'],
] as const;

for (const width of [390, 1440]) {
  test(`direct project URLs, query/hash and reload work on a static host at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const [slug, title] of projects) {
      const response = await page.goto(`${prefix}/projects/${slug}?preview=1#details`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      await expect(page).toHaveURL(`${prefix}/projects/${slug}/?preview=1#details`);
      expect((await page.reload())?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
    expect((await page.goto(`${prefix}/home/`))?.status()).toBe(200);
    await expect(page.locator('h1')).toContainText('Brand Designer');
  });

  test(`timeline links stay inside the project base at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const [index, [slug, title]] of projects.entries()) {
      await page.goto(`${prefix}/`);
      await page.locator('h1').waitFor();
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('[data-scroll-layout-ready="false"]')).toHaveCount(0);
      const link = page.locator('.work-wrapper__event-link').nth(index);
      await expect(link).toHaveAttribute('href', `${prefix}/projects/${slug}`);
      await link.focus();
      await expect.poll(() => link.evaluate(el => {
        const r = el.getBoundingClientRect();return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight;
      })).toBe(true);
      await link.click();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      await expect(page).toHaveURL(`${prefix}/projects/${slug}/`);
    }
  });

  test(`project menu reaches home sections under the base at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const [label, id] of [['Обо мне', 'about'], ['Проекты', 'projects'], ['Контакты', 'contacts']]) {
      await page.goto(`${prefix}/projects/guideline/`);
      await page.getByRole('button', { name: 'Открыть меню', exact: true }).click();
      const link = page.getByRole('dialog').getByRole('link', { name: label, exact: true });
      await expect(link).toHaveAttribute('href', `${prefix}/#${id}`);
      await link.click();
      await expect(page).toHaveURL(`${prefix}/#${id}`);
      await expect(page.locator(`#${id}`)).toBeFocused();
      await expect(page.getByRole('dialog')).not.toBeVisible();
      await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
    }
  });

  test(`project arrows preserve the base and timeline order at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (let i = 0; i < projects.length; i++) {
      const [slug] = projects[i];
      const [previousSlug] = projects[(i + projects.length - 1) % projects.length];
      const [nextSlug, nextTitle] = projects[(i + 1) % projects.length];
      await page.goto(`${prefix}/projects/${slug}/`);
      for (const nav of await page.locator('.project-navigation').all()) {
        await expect(nav.locator('a[rel="prev"]')).toHaveAttribute('href', `${prefix}/projects/${previousSlug}`);
        await expect(nav.locator('a[rel="next"]')).toHaveAttribute('href', `${prefix}/projects/${nextSlug}`);
      }
      await page.locator('.project-navigation').last().locator('a[rel="next"]').click();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(nextTitle);
      await expect(page).toHaveURL(`${prefix}/projects/${nextSlug}/`);
    }
  });
}

test('all case images and home backgrounds load from the prefixed production assets', async ({ page, request }) => {
  for (const slug of ['nebons-007', 'brrro', 'logobook', 'guideline', 'logopediya']) {
    await page.goto(`${prefix}/projects/${slug}/`);await page.locator('h1').waitFor();
    const urls = await page.locator('main img').evaluateAll(nodes => [...new Set((nodes as HTMLImageElement[]).map(el => el.src))]);
    for (const url of urls) {
      if (url.startsWith('data:')) {
        expect(url).toMatch(/^data:image\/webp;base64,/);
        continue;
      }
      expect(new URL(url).pathname).toMatch(/^\/task_1_portfolio\/assets\//);
      const response = await request.get(url);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toMatch(/^image\//);
    }
    expect(await page.evaluate(async sources => {
      await Promise.all(sources.map(async src => { const img = new Image();img.src = src;await img.decode(); }));
      return true;
    }, urls)).toBe(true);
  }
  await page.goto(`${prefix}/`);await page.locator('h1').waitFor();
  for (const selector of ['.information-about-me', '.skills-wrapper', '.work-wrapper__canvas']) {
    const src = await page.locator(selector).evaluate(el => getComputedStyle(el).backgroundImage.match(/url\(["']?([^"')]+)["']?\)/)![1]);
    expect(new URL(src).pathname).toMatch(/^\/task_1_portfolio\/assets\//);
    expect((await request.get(src)).headers()['content-type']).toMatch(/^image\//);
  }
});

test('unknown paths return a real 404 with working app navigation', async ({ page }) => {
  const response = await page.goto(`${prefix}/unknown/nested/`);
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Страница не найдена');
  await page.getByRole('button', { name: 'Открыть меню', exact: true }).click();
  await page.getByRole('dialog').getByRole('link', { name: 'Контакты', exact: true }).click();
  await expect(page).toHaveURL(`${prefix}/#contacts`);
  await expect(page.locator('#contacts')).toBeFocused();
});

test('BRRRO video and poster load beneath the Pages prefix', async ({ page, request }) => {
  await page.goto(`${prefix}/projects/brrro/`);
  const video = page.locator('.brrro-motion');
  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).videoWidth)).toBe(761);
  for (const attribute of ['src', 'poster']) {
    const url = await video.getAttribute(attribute);
    expect(url).toMatch(/^\/task_1_portfolio\/assets\//);
    const response = await request.get(url!, attribute === 'src' ? { headers: { Range: 'bytes=0-1023' } } : {});
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toMatch(attribute === 'src' ? /^video\/mp4/ : /^image\/webp/);
  }
});
