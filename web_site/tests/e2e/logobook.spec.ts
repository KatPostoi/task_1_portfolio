import { expect, test } from '@playwright/test';

const blocks = ['cover', 'chameleon', 'salamander', 'frog', 'ant', 'stag-beetle', 'dragonfly', 'protect', 'arfe-research', 'arfe-logo', 'seagull-handwritten', 'seagull-geometric', 'closing'];

async function openBook(page: import('@playwright/test').Page) {
  await page.goto('/projects/logobook');
  await page.getByRole('heading', { level: 1 }).waitFor();
  await page.evaluate(() => document.fonts.ready);
}

test('logobook includes the entire collection without the contents page', async ({ page }) => {
  await openBook(page);
  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Проект «Логобук»');
  await expect(page.getByRole('heading', { name: 'LOGOFOLIO', level: 2 })).toHaveClass('logobook-cover__title');
  expect(await page.locator('[data-logobook-block]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-logobook-block')))).toEqual(blocks);
  await expect(page.getByText('Содержание', { exact: true })).toHaveCount(0);
  await expect(page.getByText('Подробное описание проекта скоро появится.')).toHaveCount(0);
  await expect(page.locator('.logobook-folio')).toHaveCount(0);
  await expect(page.locator('.logobook-association')).toHaveCount(4);
  await expect(page.locator('.logobook-association__center')).toHaveText(['Перемена', 'Костер', 'Шаг', 'Замок']);
  await expect(page.locator('.logobook-audience li')).toHaveCount(6);
  await expect(page.locator('.logobook-moodboard figure')).toHaveCount(4);
  await expect(page.locator('#logobook-arfe-logo .logobook-mockups img')).toHaveCount(2);
  await expect(page.getByText('Композиция из заданий', { exact: true })).toHaveCount(0);
  await expect(page.locator('.logobook-cover__author, .logobook-closing__year, #logobook-cover time')).toHaveCount(0);
  await expect(page.locator('.logobook-closing .logobook-mosaic img')).toHaveCount(10);
  await expect(page.locator('head title')).toHaveCount(1);
  await expect(page.locator('head meta[name="description"]')).toHaveCount(1);
  await expect(page).toHaveTitle('Проект «Логобук» — Екатерина Постой');
  expect(await page.locator('.logobook-concept p').evaluate((node) => node.textContent?.replace(/\u00ad/g, ''))).toBe('Кофейня «Arfe» - это уютное место с высокими окнами, хрустальными люстрами и винтажной мебелью. Здесь можно позавтракать, пообедать или провести время в компании друзей.');
  expect(await page.locator('.logobook-protect-description').evaluate((node) => node.textContent?.replace(/\u00ad/g, ''))).toBe('«Protect» - бренд, специализирующийся на производстве одежды, обуви и аксессуаров для активного отдыха, спорта и туризма.');
  expect(await page.evaluate(() => [...document.fonts].some((font) => font.family === 'Logobook Bahnschrift' && font.status === 'loaded'))).toBe(true);
});

for (const width of [320, 360, 390, 430, 480, 767, 768, 769, 820, 1023, 1024, 1025, 1280, 1440, 1920, 2560]) {
  test(`logobook layout is readable and ordered at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await openBook(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    const layout = await page.locator('.logobook-spread').evaluateAll((spreads) => spreads.map((spread) => {
      const [left, right] = [...spread.children].map((leaf) => leaf.getBoundingClientRect());
      return { paired: Math.abs(left.top - right.top) < 1 && right.left >= left.right - 1, stacked: right.top >= left.bottom - 1 };
    }));
    expect(layout.every((spread) => width > 1024 ? spread.paired : spread.stacked)).toBe(true);
    expect(await page.locator('.logobook-mockups img').evaluateAll(nodes => nodes.every(node => {
      const image = node as HTMLImageElement;
      const rect = image.getBoundingClientRect();
      const leaf = image.closest('.logobook-leaf')!.getBoundingClientRect();
      return Math.abs(rect.left - leaf.left - leaf.width * 0.085) < 1 && Math.abs(leaf.right - rect.right - leaf.width * 0.085) < 1
        && Math.abs(rect.width / rect.height - Number(image.getAttribute('width')) / Number(image.getAttribute('height'))) < 0.003;
    }))).toBe(true);
    const textIssues = await page.locator('.logobook-study-caption, .logobook-protect-description, .logobook-concept p, .logobook-cover__subtitle, .logobook-moodboard figcaption').evaluateAll((nodes) => nodes.flatMap((node) => {
      const rect = node.getBoundingClientRect();
      const range = document.createRange(); range.selectNodeContents(node);
      const fontSize = parseFloat(getComputedStyle(node).fontSize);
      const outside = [...range.getClientRects()].some((r) => r.left < rect.left - 1 || r.right > rect.right + 1);
      return fontSize < 9 || outside ? [{ text: node.textContent, fontSize, outside }] : [];
    }));
    expect(textIssues).toEqual([]);
    for (const [selector, columns] of [['.logobook-audience li', 3], ['.logobook-association', 2]] as const) {
      const rectangles = await page.locator(selector).evaluateAll((nodes) => nodes.map((node) => {
        const rect = node.getBoundingClientRect();
        return { left: rect.left, top: rect.top, bottom: rect.bottom, right: rect.right };
      }));
      expect(rectangles[1].left).toBeGreaterThan(rectangles[0].left);
      expect(rectangles[columns].top).toBeGreaterThanOrEqual(rectangles[0].bottom - 1);
      if (selector === '.logobook-audience li') {
        expect(Math.abs(rectangles[3].top - Math.max(...rectangles.slice(0, 3).map(rect => rect.bottom)))).toBeLessThan(1);
      }
    }
    const moodboard = await page.locator('.logobook-moodboard__column').evaluateAll(columns => columns.map(column => ({
      x: column.getBoundingClientRect().left,
      figures: [...column.children].map(figure => figure.getBoundingClientRect().toJSON()),
    })));
    expect(moodboard).toHaveLength(2);
    expect(moodboard[1].x).toBeGreaterThan(moodboard[0].x);
    expect(moodboard.every(column => column.figures.length === 2 && column.figures[1].top >= column.figures[0].bottom - 1)).toBe(true);
  });
}

test('every production image decodes and the chosen assets are reused', async ({ page, request }) => {
  await openBook(page);
  for (const block of await page.locator('[data-logobook-block]').all()) {
    await block.scrollIntoViewIfNeeded();
    for (const image of await block.locator('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((node) => (node as HTMLImageElement).decode());
    }
  }
  const images = await page.locator('main img').evaluateAll((nodes) => (nodes as HTMLImageElement[]).map((node) => ({ src: node.currentSrc, width: node.naturalWidth, height: node.naturalHeight, alt: node.getAttribute('alt') })));
  expect(images.every((image) => image.width > 0 && image.height > 0 && image.alt !== null)).toBe(true);
  const urls = [...new Set(images.map((image) => image.src))];
  expect(urls).toHaveLength(48);
  for (const url of urls) {
    expect(url).not.toContain('/specs/'); expect(url).not.toContain('/src/');
    const response = await request.get(url);
    expect(response.ok()).toBe(true); expect(response.headers()['content-type']).toMatch(/^image\//);
  }
});

test('offscreen textures stay lazy and only this case requests its font', async ({ page }) => {
  const fetched: string[] = [];
  page.on('request', (request) => fetched.push(request.url()));
  await page.goto('/projects/brrro');
  await page.evaluate(() => document.fonts.ready);
  expect(fetched.some((url) => /bahnschrift-variable|closing-texture|chameleon-mockup/.test(url))).toBe(false);
  await openBook(page);
  expect(fetched.some((url) => url.includes('bahnschrift-variable'))).toBe(true);
  expect(fetched.some((url) => /closing-texture|composition-texture/.test(url))).toBe(false);
  await expect(page.locator('#logobook-cover img')).toHaveAttribute('loading', 'eager');
  await expect(page.locator('.logobook-closing img').first()).toHaveAttribute('loading', 'lazy');
});

test('case works without remote or local web fonts and in a short viewport', async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com|\.woff2/, (route) => route.abort());
  await page.setViewportSize({ width: 320, height: 300 });
  await openBook(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.getByRole('button', { name: 'Открыть меню', exact: true }).focus();
  await expect(page.getByRole('button', { name: 'Открыть меню', exact: true })).toBeFocused();
  await page.locator('.logobook-closing').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Наверх' }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(2);
});
