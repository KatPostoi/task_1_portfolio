import { goHomeThroughMenu } from './helpers/navigation';
import { expect, test, type Page } from '@playwright/test';
import sourceContent from '../fixtures/guideline-content.json' with { type: 'json' };

const blocks = ['cover', 'logo-construction', 'logo-structure', 'logo-variants', 'logo-rules', 'palette-typography', 'graphic-principles', 'graphic-applications', 'business-card', 'badge', 'notebook', 'poster-shopper', 'social'];
const normalize = (text: string) => text.replace(/\u00ad|\s/g, '');
async function openGuideline(page: Page) {
  await page.goto('/projects/guideline');
  await page.getByRole('heading', { level: 1 }).waitFor();
  await page.evaluate(() => document.fonts.ready);
}

async function expectTextFits(page: Page) {
  expect(await page.locator('.guideline-copy p,.guideline-label,.guideline-caption,.guideline-variants-legend p,.guideline-structure-labels p').evaluateAll(nodes => nodes.flatMap(node => {
    const r = node.getBoundingClientRect(), range = document.createRange(); range.selectNodeContents(node);
    return [...range.getClientRects()].some(t => t.x < r.x - 1 || t.right > r.right + 1) ? [node.textContent] : [];
  }))).toEqual([]);
  expect(await page.locator('.guideline-leaf').evaluateAll(nodes => nodes.flatMap(node => {
    const footer = node.querySelector('.guideline-caption');
    return footer ? [...node.querySelectorAll('.guideline-copy')].filter(el => el.getBoundingClientRect().bottom > footer.getBoundingClientRect().top - 1).map(el => el.textContent) : [];
  }))).toEqual([]);
}

test('guideline preserves retained PDF content and ends with social applications', async ({ page }) => {
  await openGuideline(page);
  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Проект «Гайдлайн»');
  expect(await page.locator('[data-guideline-block]').evaluateAll(nodes => nodes.map(n => n.getAttribute('data-guideline-block')))).toEqual(blocks);
  await expect(page.getByText('Содержание', { exact: true })).toHaveCount(0);
  await expect(page.getByText('Подробное описание проекта скоро появится.')).toHaveCount(0);
  await expect(page.locator('.guideline-folio')).toHaveCount(0);
  await expect(page.locator('.guideline-badge-mark')).toHaveCount(0);
  await expect(page.getByText('Веб-сайт', { exact: true })).toHaveCount(0);
  await expect(page.locator('.guideline-document [data-guideline-block]').last()).toHaveAttribute('data-guideline-block', 'social');
  await expect(page.locator('.guideline-cover').getByText('Постой Екатерина Евгеньевна', { exact: true })).toHaveCount(0);
  await expect(page.locator('.guideline-cover').getByText('2026', { exact: true })).toHaveCount(0);
  for (const section of sourceContent.filter(section => blocks.includes(section.id))) {
    const block = page.locator(`[data-guideline-block="${section.id}"]`);
    const leaves = section.leaves.length === 1 ? [block] : await block.locator('.guideline-leaf').all();
    for (const [index, spans] of section.leaves.entries()) {
      const actual = normalize(await leaves[index].textContent() ?? '');
      for (const span of spans) {
        // Printed PDF page numbers are intentionally omitted from the web layout.
        if (/^\d{1,2}$/.test(span.trim())) continue;
        if (section.id === 'cover' && ['Постой Екатерина Евгеньевна', '2026'].includes(span)) continue;
        expect(actual, `${section.id} / ${index}: ${span}`).toContain(normalize(span));
      }
    }
  }
  await expect(page.locator('#guideline-logo-rules .guideline-cross-outs line')).toHaveCount(6);
  await expect(page.locator('#guideline-palette-typography .guideline-cross-outs line')).toHaveCount(4);
  expect(await page.locator('.guideline-variants-legend--upper').evaluate(el => getComputedStyle(el).color)).toBe('rgb(255, 255, 255)');
  await expect(page.locator('head title')).toHaveCount(1);
  await expect(page.locator('head meta[name="description"]')).toHaveCount(1);
  await expect(page).toHaveTitle('Проект «Гайдлайн» — Екатерина Постой');
});

for (const width of [320, 360, 390, 430, 480, 767, 768, 769, 820, 1023, 1024, 1025, 1280, 1440, 1920, 2560]) {
  test(`guideline preserves sheet geometry and text at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await openGuideline(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    const layout = await page.locator('.guideline-spread').evaluateAll(nodes => nodes.map(node => {
      const [left, right] = [...node.children].map(el => el.getBoundingClientRect());
      return { paired: Math.abs(left.top - right.top) < 1 && right.left >= left.right - 1, stacked: right.top >= left.bottom - 1 };
    }));
    expect(layout.every(s => width > 1024 ? s.paired : s.stacked)).toBe(true);
    expect(await page.locator('.guideline-sheet, .guideline-cover__sheet').evaluateAll(nodes => nodes.every(node => {
      const r = node.getBoundingClientRect(); return Math.abs(r.width - r.height) < 1;
    }))).toBe(true);
    await expectTextFits(page);
    const figures = await page.locator('.guideline-graphic-examples img').evaluateAll(nodes => nodes.map(node => {
      const r = node.getBoundingClientRect(); return { x: r.x, y: r.y, bottom: r.bottom };
    }));
    expect(figures[1].x).toBeGreaterThan(figures[0].x);
    expect(figures[2].y).toBeGreaterThanOrEqual(figures[0].bottom);
    const columns = await page.locator('.guideline-variants-legend').first().evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    expect(columns).toBe(4);
    await expect(page.locator('.guideline-cover')).toHaveCSS('background-color', 'rgb(34, 58, 143)');
    for (const selector of ['.guideline-cover__subtitle', '.guideline-cover__name']) {
      await expect(page.locator(selector)).toHaveCSS('color', 'rgb(255, 255, 255)');
    }
    await expect(page.locator('.guideline-cover__logo')).toHaveCSS('object-fit', 'contain');
  });
}

test('production artwork decodes, remains lazy and is isolated from other cases', async ({ page, request }) => {
  const fetched: string[] = [];page.on('request', r => fetched.push(r.url()));
  await page.goto('/projects/brrro');await page.locator('h1').waitFor();
  expect(fetched.some(url => /closing-logo|social-stories-mockup/.test(url))).toBe(false);
  await openGuideline(page);
  await expect(page.locator('[data-guideline-block="cover"] img').first()).toHaveAttribute('loading', 'eager');
  expect(fetched.some(url => url.includes('website-faq'))).toBe(false);
  expect(fetched.some(url => /bahnschrift|Myriad|Prata-Regular/.test(url))).toBe(false);
  for (const img of await page.locator('.guideline-document img').all()) {
    await img.scrollIntoViewIfNeeded();await img.evaluate(el => (el as HTMLImageElement).decode());
  }
  const urls = await page.locator('.guideline-document img').evaluateAll(nodes => [...new Set((nodes as HTMLImageElement[]).map(el => el.currentSrc))]);
  expect(urls).toHaveLength(27);
  expect(fetched.some(url => /cover-outline|website-(home|booking|faq)/.test(url))).toBe(false);
  await expect(page.locator('.guideline-cover__logo')).toHaveAttribute('src', /closing-logo-[^/]+\.webp$/);
  for (const url of urls) {
    expect(url).not.toContain('/specs/');expect(url).not.toContain('/src/');
    const response = await request.get(url);expect(response.ok()).toBe(true);expect(response.headers()['content-type']).toMatch(/^image\//);
  }
});

test('short viewport and font fallback preserve all text and navigation', async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, route => route.abort());
  for (const width of [1440, 320]) {
    await page.setViewportSize({ width, height: 300 });await openGuideline(page);
    await expectTextFits(page);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.getByRole('button', { name: 'Открыть меню', exact: true }).focus();
  await expect(page.getByRole('button', { name: 'Открыть меню', exact: true })).toBeFocused();
  await page.locator('#guideline-social').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Наверх' }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(2);
  await goHomeThroughMenu(page);
});

test('previous brandbook route is retired without a duplicate project', async ({ page }) => {
  await page.goto('/projects/brandbook');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Страница не найдена');
  await goHomeThroughMenu(page);
  await expect(page.getByRole('link', { name: /Проект «Брендбук»/ })).toHaveCount(0);
  await expect(page.getByRole('link', { name: '2025: Проект «Гайдлайн»', exact: true })).toHaveAttribute('href', '/projects/guideline');
});
