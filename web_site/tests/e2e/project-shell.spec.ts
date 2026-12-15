import { expect, test } from '@playwright/test';

const projects = [
  ['nebons-007', 'Проект «Nebons.007»'],
  ['brrro', 'Проект «BRRRO»'],
  ['logobook', 'Проект «Логобук»'],
  ['guideline', 'Проект «Гайдлайн»'],
  ['logopediya', 'Проект «ЛОГОПЕДиЯ»'],
] as const;

const expectedTags = {
  'nebons-007': ['Redisign', 'Logo', 'UX/UI', 'Illustration', '#2023'],
  'brrro': ['Redisign', 'UX/UI', 'Animation', 'Icon', '2024'],
  'logobook': ['Graphic design', 'Logo', 'Target audience', 'Mockup', '2024'],
  'guideline': ['Graphic design', 'Logo', 'Identity', 'Social media', '2025'],
  'logopediya': ['UX/UI', 'Information technology', 'Website', 'Prototype', '2026'],
};

for (const width of [320, 390, 768, 1024, 1440, 2560]) {
  test(`sticky project headers keep centered tags and accessible menu controls at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const [slug, title] of projects) {
      await page.goto(`/projects/${slug}`);
      await page.evaluate(() => document.fonts.ready);
      const heading = page.getByRole('heading', { level: 1 });
      await expect(heading).toHaveText(title);
      await expect(heading).toHaveCSS('font-size', '28px');
      await expect(heading).toHaveCSS('color', 'rgb(255, 255, 255)');
      const geometry = await heading.evaluate(el => {
        const header = el.closest('header')!;
        const bounds = header.getBoundingClientRect();
        const title = el.getBoundingClientRect();
        const toggle = header.querySelector('button')!.getBoundingClientRect();
        const range = document.createRange();range.selectNodeContents(el);
        return {
          matchingInsets: Math.abs(title.left - bounds.left - (bounds.right - toggle.right)) < 1,
          fits: [...range.getClientRects()].every(r => {
            const besideButton = r.top < toggle.bottom && r.bottom > toggle.top;
            return r.left >= title.left - 1 && r.right <= (besideButton ? toggle.left - 1 : title.right + 1);
          }),
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          topNavigation: document.querySelector('main > .project-navigation--top') ? 'overlay' : null,
        };
      });
      expect(geometry).toEqual({ matchingInsets: true, fits: true, overflow: 0, topNavigation: 'overlay' });
      await expect(page.getByRole('main')).toHaveAccessibleName(title);
      const tags = page.getByRole('list', { name: 'Теги проекта' });
      await expect(tags.locator('li')).toHaveText(expectedTags[slug]);
      for (const tag of await tags.locator('li').all()) {
        await expect(tag).toHaveCSS('border', '2px solid rgb(255, 255, 255)');
        await expect(tag).toHaveCSS('border-radius', '50px');
        await expect(tag).toHaveCSS('color', 'rgb(255, 255, 255)');
      }
      const tagBounds = await tags.boundingBox();
      expect(Math.abs(tagBounds!.x + tagBounds!.width / 2 - width / 2)).toBeLessThan(1);
      const textOverlapsTags = await heading.evaluate(el => {
        const tags = document.querySelector('.site-header__tags')!.getBoundingClientRect();
        const range = document.createRange(); range.selectNodeContents(el);
        return [...range.getClientRects()].some(r => r.left < tags.right && r.right > tags.left && r.top < tags.bottom && r.bottom > tags.top);
      });
      expect(textOverlapsTags).toBe(false);
      await page.evaluate(() => window.scrollTo(0, 500));
      await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
      await expect.poll(() => page.locator('.site-header').evaluate(el => el.getBoundingClientRect().top)).toBe(0);
      const headerHeight = await page.locator('.site-header').evaluate(el => Math.ceil(el.getBoundingClientRect().height));
      await expect(page.locator('html')).toHaveCSS('scroll-padding-top', `${headerHeight}px`);
      const button = page.getByRole('button', { name: 'Открыть меню', exact: true });
      const before = await button.boundingBox();
      await button.click();
      const close = page.getByRole('button', { name: 'Закрыть меню', exact: true });
      const after = await close.boundingBox();
      expect(after?.x).toBeCloseTo(before!.x, 0);expect(after?.y).toBeCloseTo(before!.y, 0);
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).not.toBeVisible();
    }
  });

  test(`education remains a static grid through vertical scrolling at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');await page.locator('h1').waitFor();await page.evaluate(() => document.fonts.ready);
    const section = page.locator('.education-wrapper');
    await expect(section.locator('.scroll-driven-horizontal-section__track')).toHaveCount(0);
    await section.evaluate(el => window.scrollTo(0, scrollY + el.getBoundingClientRect().top));
    const metrics = () => section.evaluate(el => {
      const bounds = el.getBoundingClientRect();
      const cards = [...el.querySelectorAll('.education-wrapper__card')].map(card => {
        const r = card.getBoundingClientRect();return { left: r.left, top: r.top + scrollY, bottom: r.bottom + scrollY };
      });
      return { cards, leftInset: cards[0].left - bounds.left, bottomInset: bounds.bottom + scrollY - cards.at(-1)!.bottom };
    });
    const before = await metrics();
    const top = await page.evaluate(() => scrollY);
    await page.mouse.move(width / 2, 200);await page.mouse.wheel(0, 160);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(top);
    const after = await metrics();
    expect(Math.abs(after.leftInset - before.leftInset)).toBeLessThan(1);
    expect(Math.abs(after.bottomInset - before.bottomInset)).toBeLessThan(1);
    for (let i = 0; i < before.cards.length; i++) {
      expect(Math.abs(after.cards[i].left - before.cards[i].left)).toBeLessThan(1);
      expect(Math.abs(after.cards[i].top - before.cards[i].top)).toBeLessThan(1);
    }
    const rows = new Set(after.cards.map(card => Math.round(card.top)));
    expect(rows.size).toBe(width >= 1280 ? 1 : 3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  });
}

for (const width of [390, 1440]) {
  for (const position of ['в начале', 'в конце']) {
    test(`previous/next links follow the circular timeline ${position} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (let i = 0; i < projects.length; i++) {
        for (const [rel, offset] of [['prev', -1], ['next', 1]] as const) {
          const [slug] = projects[i];
          const [targetSlug, targetTitle] = projects[(i + offset + projects.length) % projects.length];
          await page.goto(`/projects/${slug}`);
          const nav = page.getByRole('navigation', { name: `Переходы ${position} проекта` });
          const link = nav.locator(`a[rel="${rel}"]`);
          await expect(link).toHaveAttribute('href', `/projects/${targetSlug}`);
          await expect(link).toHaveAccessibleName(new RegExp(targetTitle));
          await link.click();
          await expect(page.getByRole('heading', { level: 1 })).toHaveText(targetTitle);
          await expect(page).toHaveURL(new RegExp(`/projects/${targetSlug}/?$`));
        }
      }
    });
  }
}
