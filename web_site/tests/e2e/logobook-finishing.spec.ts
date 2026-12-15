import { expect, test } from '@playwright/test';

for (const width of [320, 390, 768, 1024, 1025, 1440, 2560]) {
  test(`logobook cover, centered rules and shortened plates align at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/projects/logobook');
    await page.locator('h1').waitFor();
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.logobook-cover__title')).toHaveCSS('font-size', '64px');
    const coverAlignment = await page.evaluate(() => {
      const title = document.querySelector('.logobook-cover__title')!.getBoundingClientRect();
      const subtitle = document.querySelector('.logobook-cover__subtitle')!.getBoundingClientRect();
      return Math.abs(title.left - subtitle.left);
    });
    expect(coverAlignment).toBeLessThan(1);
    await expect(page.locator('#logobook-chameleon')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    const lines = await page.locator('.logobook-content > *').evaluateAll(nodes => nodes.map((node, index) => {
      const style = getComputedStyle(node, '::before');
      const rect = node.getBoundingClientRect();
      const previous = index > 0 ? nodes[index - 1].getBoundingClientRect() : null;
      return {
        id: node.getAttribute('data-logobook-block'),
        content: style.content,
        color: style.backgroundColor,
        height: parseFloat(style.height),
        offset: previous ? rect.top + parseFloat(style.top) + parseFloat(style.height) / 2 - previous.bottom : null,
      };
    }));
    for (const line of lines) {
      if (line.id === 'chameleon' || line.id === 'closing') {
        expect(line.content).toBe('none');
      } else {
        expect(line.color).toBe('rgb(144, 159, 205)');
        expect(line.height).toBe(2);
        expect(Math.abs(line.offset! - 70)).toBeLessThan(1);
      }
    }
    const plates = page.locator('.logobook-logo-plate');
    await expect(plates).toHaveCount(10);
    for (const plate of await plates.all()) {
      const spread = plate.locator('xpath=ancestor::section');
      await spread.scrollIntoViewIfNeeded();
      for (const image of await spread.locator('img').all()) {
        await image.evaluate(el => (el as HTMLImageElement).decode());
      }
      const alignment = await plate.evaluate(el => {
        const spread = el.closest('.logobook-spread')!;
        const sheets = spread.querySelectorAll('.logobook-sheet');
        const left = sheets[0].getBoundingClientRect();
        const right = sheets[1].getBoundingClientRect();
        const plate = el.getBoundingClientRect();
        const mockupBottom = Math.max(...[...spread.querySelectorAll('.logobook-mockups img')].map(img => img.getBoundingClientRect().bottom - right.top));
        const logo = el.querySelector('img')!;
        const box = logo.getBoundingClientRect();
        return {
          bottomDifference: plate.bottom - left.top - mockupBottom,
          relativeHeight: plate.height / left.height,
          ratioDifference: Math.abs(box.width / box.height - logo.naturalWidth / logo.naturalHeight),
          logoFits: box.left >= plate.left - 1 && box.right <= plate.right + 1 && box.top >= plate.top - 1 && box.bottom <= plate.bottom + 1,
        };
      });
      expect(Math.abs(alignment.bottomDifference)).toBeLessThan(1);
      expect(alignment.relativeHeight).toBeGreaterThan(0.38);
      expect(alignment.relativeHeight).toBeLessThan(0.40);
      expect(alignment.ratioDifference).toBeLessThan(0.01);
      expect(alignment.logoFits).toBe(true);
    }
    await page.mouse.move(0, 0);
    for (const link of await page.locator('.project-navigation--bottom a').all()) {
      await expect(link).toHaveCSS('color', 'rgb(255, 255, 255)');
    }
  });

  test(`guideline cover and final social background are uninterrupted at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/projects/guideline');
    await page.locator('h1').waitFor();
    const boundaries = await page.evaluate(() => {
      const blocks = document.querySelectorAll('[data-guideline-block]');
      return {
        coverGap: blocks[1].getBoundingClientRect().top - blocks[0].getBoundingClientRect().bottom,
        contactGap: document.querySelector('.contacts')!.getBoundingClientRect().top - blocks[blocks.length - 1].getBoundingClientRect().bottom,
      };
    });
    expect(boundaries.coverGap).toBe(0);
    expect(boundaries.contactGap).toBe(0);
    for (const leaf of await page.locator('#guideline-social .guideline-leaf').all()) {
      await expect(leaf).toHaveCSS('background-color', 'rgb(25, 38, 170)');
    }
  });
}
