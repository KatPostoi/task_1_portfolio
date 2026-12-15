import { expect, test } from '@playwright/test';

for (const width of [320, 390, 768, 1024, 1025, 1440, 2560]) {
  test(`logobook cover, side gutters, centered rules and logo plates align at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/projects/logobook');
    await page.locator('h1').waitFor();
    await page.evaluate(() => document.fonts.ready);
    if (width >= 768) await expect(page.locator('.logobook-cover__title')).toHaveCSS('font-size', '128px');
    const coverAlignment = await page.evaluate(() => {
      const title = document.querySelector('.logobook-cover__title')!.getBoundingClientRect();
      const subtitle = document.querySelector('.logobook-cover__subtitle')!.getBoundingClientRect();
      return Math.abs(title.left + title.width / 2 - subtitle.left - subtitle.width / 2);
    });
    expect(coverAlignment).toBeLessThan(1);
    await expect(page.locator('.logobook-page .project-page__content')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    const lines = await page.locator('.logobook-content > *').evaluateAll(nodes => nodes.map((node, index) => {
      const style = getComputedStyle(node, '::before');
      const previous = index > 0 ? nodes[index - 1].getBoundingClientRect() : null;
      return {
        id: node.getAttribute('data-logobook-block'),
        content: style.content,
        color: style.backgroundColor,
        thickness: parseFloat(style.height),
        center: previous ? node.getBoundingClientRect().top + parseFloat(style.top) + parseFloat(style.height) / 2 - previous.bottom : null,
      };
    }));
    for (const line of lines) {
      if (line.id === 'chameleon' || line.id === 'closing') {
        expect(line.content).toBe('none');
      } else {
        expect(line.color).toBe('rgb(144, 159, 205)');
        expect(line.thickness).toBe(2);
        expect(Math.abs(line.center! - 140)).toBeLessThan(1);
      }
    }
    const verticalPadding = await page.locator('.logobook-assignment, .logobook-study-caption, .logobook-mockup-caption, .logobook-protect-description, .logobook-concept, .logobook-research-panel > h3, .logobook-audience-caption, .logobook-moodboard figcaption').evaluateAll(nodes => nodes.map(node => {
      const style = getComputedStyle(node);
      return parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    }));
    expect(verticalPadding.every(padding => padding === 0)).toBe(true);
    const textGaps = await page.locator('.logobook-sheet, .logobook-leaf__body, .logobook-research-panel, .logobook-moodboard figure, .logobook-moodboard__column').evaluateAll(nodes => nodes.flatMap(el => {
      const boxes = [...el.children].map(child => child.getBoundingClientRect());
      return boxes.slice(1).map((box, i) => box.top - boxes[i].bottom);
    }));
    expect(textGaps.length).toBeGreaterThan(0);
    expect(textGaps.every(gap => gap >= 15.9)).toBe(true);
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
      if (width > 1024) expect(Math.abs(alignment.bottomDifference)).toBeLessThan(1);
      expect(alignment.relativeHeight).toBeGreaterThan(0);
      expect(alignment.relativeHeight).toBeLessThan(0.5);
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
