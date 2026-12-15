import { expect, test } from '@playwright/test';

for (const width of [320, 390, 769, 1024, 1025, 1440, 2560]) {
  test(`home branding, contacts and timeline align at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.locator('h1').waitFor();await page.evaluate(() => document.fonts.ready);
    await expect.poll(() => page.locator('.work-wrapper').evaluate(el => Boolean(el.style.height) || el.classList.contains('scroll-driven-horizontal-section--native-scroll'))).toBe(true);
    await expect(page).toHaveTitle('Екатерина Постой — Brand Designer');
    await expect(page.locator('h1')).toContainText('Brand Designer');
    await expect(page.locator('.information-about-me__description')).toHaveText('Разрабатываю визуальную систему бренда: логотип,гайдлайн, макеты');
    await expect(page.getByText('Информация о ходе работы', { exact: true })).toHaveCount(0);
    const contactRows = page.locator('.contact-links');
    await expect(contactRows).toHaveCount(2);
    await expect(page.locator('.contacts__title')).toHaveCSS('padding', '0px');
    for (const row of await contactRows.all()) {
      await expect(row.getByRole('link')).toHaveText(['Telegram @Kat_postoi', 'Behance @Ekaterina_Postoi', 'katpostoy@gmail.com']);
      await expect(row.locator('.contact-links__period')).toHaveText('2018-2026');
      await expect(row.getByRole('link').nth(0)).toHaveAttribute('href', 'https://t.me/Kat_postoi');
      await expect(row.getByRole('link').nth(1)).toHaveAttribute('href', 'https://www.behance.net/dc97db2b');
      await expect(row.getByRole('link').nth(2)).toHaveAttribute('href', 'mailto:katpostoy@gmail.com');
    }
    const layout = await page.evaluate(() => {
      const work = document.querySelector('.work-wrapper')!.getBoundingClientRect();
      const contacts = document.querySelector('.contacts')!.getBoundingClientRect();
      const rows = [...document.querySelectorAll('.contact-links')].map(row => [...row.children].map(el => el.getBoundingClientRect().left));
      const year = [...document.querySelectorAll('.work-wrapper__year-label')].find(el => el.textContent === '2026')!.getBoundingClientRect();
      const project = [...document.querySelectorAll('.work-wrapper__event-link')].find(el => el.textContent?.includes('ЛОГОПЕДиЯ'))!.getBoundingClientRect();
      const canvas = document.querySelector('.work-wrapper__canvas')!.getBoundingClientRect();
      const description = document.querySelector('.work-wrapper__event:last-child .work-wrapper__event-description')!;
      const textRange = document.createRange();textRange.selectNodeContents(description);
      const textRows = new Set([...textRange.getClientRects()].map(rect => Math.round(rect.top)));
      return { sectionGap: contacts.top - work.bottom, contactAlignment: rows[0].map((x, i) => Math.abs(x - rows[1][i])), afterYear: project.left >= year.right, withinCanvas: project.right <= canvas.right + 1, textRows: textRows.size, overflow: document.documentElement.scrollWidth - innerWidth };
    });
    expect(Math.abs(layout.sectionGap)).toBeLessThan(1);
    expect(layout.contactAlignment.every(delta => delta < 1)).toBe(true);
    expect(layout.afterYear).toBe(true);
    expect(layout.withinCanvas).toBe(true);
    expect(layout.textRows).toBe(1);
    expect(layout.overflow).toBeLessThanOrEqual(1);
  });
}

for (const width of [320, 390, 769, 1024, 1025, 1440, 2560]) {
  test(`cases fill the width with their current spacing and no page numbers at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const [slug, selector, folio] of [['logobook', '[data-logobook-block]', '.logobook-folio'], ['guideline', '[data-guideline-block]', '.guideline-folio']] as const) {
      await page.goto(`/projects/${slug}`);await page.locator('h1').waitFor();
      await expect(page.locator(folio)).toHaveCount(0);
      const availableWidth = await page.evaluate(() => document.documentElement.clientWidth);
      const blocks = await page.locator(selector).evaluateAll(nodes => nodes.map(node => {
        const r = node.getBoundingClientRect();return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, height: r.height };
      }));
      expect(blocks.every(block => Math.abs(block.left) < 1 && Math.abs(block.right - availableWidth) < 1)).toBe(true);
      if (width > 1024 && slug === 'guideline') expect(blocks.every(block => Math.abs(block.height - 900) < 1)).toBe(true);
      if (slug === 'logobook') expect(blocks[0].height).toBe(900);
      for (let i = 1; i < blocks.length; i++) {
        const expectedGap = slug === 'logobook' ? (i === 1 || i === blocks.length - 1 ? 140 : 280) : i === 1 ? 0 : 2;
        expect(Math.abs(blocks[i].top - blocks[i - 1].bottom - expectedGap)).toBeLessThan(1);
      }
    }
  });
}

test('guideline screens and logobook cover follow viewport height while content stays within its leaves', async ({ page }) => {
  for (const height of [500, 1080]) {
    await page.setViewportSize({ width: 1440, height });
    for (const slug of ['logobook', 'guideline']) {
      await page.goto(`/projects/${slug}`);await page.locator('h1').waitFor();
      const result = await page.locator(slug === 'logobook' ? '#logobook-cover' : '[data-guideline-block]').evaluateAll(blocks => blocks.every(block => Math.abs(block.getBoundingClientRect().height - innerHeight) < 1));
      expect(result).toBe(true);
      const sheetsFit = await page.locator(slug === 'logobook' ? '.logobook-sheet, .logobook-cover__sheet' : '.guideline-sheet, .guideline-cover__sheet').evaluateAll(sheets => sheets.every(sheet => {
        const box = sheet.getBoundingClientRect(), parent = sheet.parentElement!.getBoundingClientRect();
        return box.left >= parent.left - 1 && box.right <= parent.right + 1 && box.top >= parent.top - 1 && box.bottom <= parent.bottom + 1;
      }));
      expect(sheetsFit).toBe(true);
    }
  }
});
