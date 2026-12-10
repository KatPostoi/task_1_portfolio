import { expect, test } from '@playwright/test';

test('profile portrait keeps a useful size across desktop breakpoints', async ({ page }) => {
  for (const width of [769, 1024, 1025, 1100, 1279, 1280, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const portrait = page.locator('.img-cell img');
    const bounds = await portrait.boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds!.width).toBeGreaterThanOrEqual(200);
    expect(bounds!.height).toBeCloseTo(bounds!.width, 0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width);
  }
});

test('font fallback preserves layout when Google Fonts is unavailable', async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.abort());
  for (const width of [320, 769, 1025, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const layout = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      overflowingCards: [...document.querySelectorAll('.principles-card, .education-wrapper__card')]
        .filter((card) => card.scrollWidth > card.clientWidth + 1).length,
      loadedRoboto: [...document.fonts].some((font) => font.family === 'Roboto' && font.status === 'loaded'),
    }));
    expect(layout).toEqual({ overflow: 0, overflowingCards: 0, loadedRoboto: false });
  }
});

for (const width of [320, 768, 769, 820, 1024, 1025, 1279, 1280, 1440, 1920, 2047, 2048, 2560]) {
  test(`culture text stays inside its cards at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);

    const overflow = await page.locator('.principles-card').evaluateAll((cards) => cards.flatMap((card) => {
      const bounds = card.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(card);
      const outside = [...range.getClientRects()].some((rect) =>
        rect.left < bounds.left - 1 || rect.right > bounds.right + 1 ||
        rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1,
      );
      return outside || card.scrollWidth > card.clientWidth + 1 || card.scrollHeight > card.clientHeight + 1
        ? [card.textContent] : [];
    }));

    expect(overflow).toEqual([]);
  });
}

const screens = [
  { path: '/projects/nebons-007', title: 'Проект «Nebons.007»' },
  { path: '/projects/brrro', title: 'Проект «BRRRO»' },
  { path: '/projects/logobook', title: 'Проект «Логобук»' },
  { path: '/projects/guideline', title: 'Проект «Гайдлайн»' },
  { path: '/projects/logopediya', title: 'Проект «ЛОГОПЕДиЯ»' },
  { path: '/unknown-screen', title: 'Страница не найдена' },
];

for (const viewport of [
  { width: 320, height: 568 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1025, height: 600 },
  { width: 1440, height: 900 },
  { width: 2560, height: 1440 },
  { width: 844, height: 390 },
]) {
  test(`project and missing pages fit ${viewport.width}×${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const screen of screens) {
      await page.goto(screen.path);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(screen.path === '/projects/logobook' ? 'LOGOFOLIO' : screen.title);
      await expect(page.locator('head title')).toHaveCount(1);
      await expect(page.locator('head meta[name="description"]')).toHaveCount(1);
      await expect(page.getByRole('link', { name: 'На главную' })).toHaveCount(0);
      await expect(page.getByRole('button', { name: 'Открыть меню', exact: true })).toBeVisible();

      const geometry = await page.locator('main').evaluate((main) => {
        const heading = main.querySelector('h1')!;
        const range = document.createRange();
        range.selectNodeContents(heading);
        const bounds = heading.getBoundingClientRect();
        const content = main.querySelector('.project-page__content, .not-found-page__description')!;
        return {
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          titleFits: [...range.getClientRects()].every((rect) => rect.left >= 0 && rect.right <= innerWidth),
          contentBelowTitle: content.getBoundingClientRect().top >= bounds.bottom,
        };
      });
      expect(geometry).toEqual({ overflow: 0, titleFits: true, contentBelowTitle: true });
    }
  });
}

for (const height of [300, 390, 446, 447, 448, 600]) {
  test(`horizontal content remains accessible on a ${height}px-high screen`, async ({ page }) => {
    await page.setViewportSize({ width: 1024, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const work = page.locator('.work-wrapper');
    const nativeClass = /scroll-driven-horizontal-section--native-scroll/;
    if (height < 447) await expect(work).toHaveClass(nativeClass);
    else await expect(work).not.toHaveClass(nativeClass);

    const education = page.locator('.education-wrapper');
    if (height < 527) {
      await expect(education).toHaveClass(nativeClass);
      for (const period of await page.locator('.education-wrapper__period').all()) {
        await period.scrollIntoViewIfNeeded();
        await expect.poll(() => period.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return rect.top >= -1 && rect.bottom <= innerHeight + 1 && rect.left >= -1 && rect.right <= innerWidth + 1;
        })).toBe(true);
      }
    }

    const titleAboveYears = await work.evaluate((section) => {
      const title = section.querySelector('.work-wrapper__title')!.getBoundingClientRect();
      const year = section.querySelector('.work-wrapper__year-label')!.getBoundingClientRect();
      return title.bottom + 8 <= year.top;
    });
    expect(titleAboveYears).toBe(true);

    for (const link of await page.locator('.work-wrapper__event-link').all()) {
      await link.focus();
      await expect.poll(() => link.evaluate((element) => {
        const rect = element.getBoundingClientRect();
        return rect.left >= -1 && rect.right <= innerWidth + 1 && rect.top >= -1 && rect.bottom <= innerHeight + 1;
      })).toBe(true);
    }
  });
}

test('height changes switch scroll mode and preserve the focused project', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto('/');
  const link = page.locator('.work-wrapper__event-link').last();
  await link.focus();
  const work = page.locator('.work-wrapper');
  for (const height of [300, 900]) {
    await page.setViewportSize({ width: 1024, height });
    await expect.poll(() => work.evaluate((section) => section.classList.contains(
      'scroll-driven-horizontal-section--native-scroll',
    ))).toBe(height === 300);
    await expect(link).toBeFocused();
    await expect.poll(() => link.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return rect.left >= -1 && rect.right <= innerWidth + 1 && rect.top >= -1 && rect.bottom <= innerHeight + 1;
    })).toBe(true);
  }
});
