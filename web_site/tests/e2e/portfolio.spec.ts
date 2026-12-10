import { expect, test, type Locator, type Page } from '@playwright/test';
import { PROJECTS } from '../../src/data/projects';
import { WORK_TIMELINE_EVENTS, WORK_TIMELINE_YEARS } from '../../src/components/home/WorkWrapper/work-timeline.data';

const projects = [
  { title: 'Проект «Nebons.007»', path: '/projects/nebons-007' },
  { title: 'Проект «BRRRO»', path: '/projects/brrro' },
  { title: 'Проект «Логобук»', path: '/projects/logobook' },
  { title: 'Проект «Гайдлайн»', path: '/projects/guideline' },
  { title: 'Проект «ЛОГОПЕДиЯ»', path: '/projects/logopediya' },
];

async function openHome(page: Page) {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect.poll(() => page.locator('.work-wrapper').evaluate((section) =>
    Boolean(section.style.height) || section.classList.contains('scroll-driven-horizontal-section--native-scroll'),
  )).toBe(true);
}

async function expectVisibleFocus(link: Locator) {
  await expect(link).toBeFocused();
  await expect.poll(() => link.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return rect.left >= -1 && rect.right <= innerWidth + 1 && rect.top >= -1 && rect.bottom <= innerHeight + 1;
  })).toBe(true);
}

test('production backgrounds are actual decodable images', async ({ page, request }) => {
  await openHome(page);
  for (const selector of ['.information-about-me', '.skills-wrapper', '.work-wrapper__canvas']) {
    const url = await page.locator(selector).evaluate((element) => {
      const match = getComputedStyle(element).backgroundImage.match(/url\(["']?([^"')]+)["']?\)/);
      if (!match) throw new Error('Missing background image');
      return match[1];
    });
    expect(url).not.toContain('/src/');
    const response = await request.get(url);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toMatch(/^image\//);
    expect(await page.evaluate(async (src) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      return image.naturalWidth > 0;
    }, url)).toBe(true);
  }
});

for (const width of [320, 360, 361, 390, 768, 769, 1024, 1025, 1440]) {
  test(`home fits a ${width}px viewport with readable text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await openHome(page);
    await expect.poll(() => page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )).toBeLessThanOrEqual(1);
    const fontSize = await page.locator('.information-about-me .text-block__s').first().evaluate(
      (element) => parseFloat(getComputedStyle(element).fontSize),
    );
    expect(fontSize).toBeGreaterThanOrEqual(16);
  });
}

test('timeline links open all five independent pages and return home', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await openHome(page);
  await expect(page.locator('.work-wrapper__event-link')).toHaveText(projects.map((project) => project.title));

  for (let index = 0; index < projects.length; index += 1) {
    await page.evaluate((eventIndex) => {
      const section = document.querySelector<HTMLElement>('.work-wrapper')!;
      const canvas = section.querySelector<HTMLElement>('.work-wrapper__canvas')!;
      const event = section.querySelectorAll<HTMLElement>('.work-wrapper__event')[eventIndex];
      const overflow = canvas.offsetWidth - section.clientWidth;
      const offset = parseFloat(event.style.getPropertyValue('--work-event-x')) / 100 * canvas.offsetWidth;
      window.scrollTo(0, scrollY + section.getBoundingClientRect().top + Math.min(overflow, Math.max(0, offset - 120)));
    }, index);
    const link = page.locator('.work-wrapper__event-link').nth(index);
    await expect(link).toHaveAttribute('href', projects[index].path);
    await link.click();
    await expect(page).toHaveURL(projects[index].path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(projects[index].path === '/projects/logobook' ? 'LOGOFOLIO' : projects[index].title);
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(projects[index].path === '/projects/logobook' ? 'LOGOFOLIO' : projects[index].title);
    await page.getByRole('link', { name: 'На главную' }).click();
    await expect(page).toHaveURL('/');
    await expect.poll(() => page.locator('.work-wrapper').evaluate((element) => Boolean(element.style.height))).toBe(true);
  }
});

test('direct routes, trailing slashes, aliases, metadata and browser history', async ({ page }) => {
  for (const project of projects) {
    await page.goto(`${project.path}/?preview=1#details`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.path === '/projects/logobook' ? 'LOGOFOLIO' : project.title);
    await expect(page).toHaveTitle(new RegExp(project.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    await expect(page.locator('head title')).toHaveCount(1);
    await expect(page.locator('head meta[name="description"]')).toHaveCount(1);
  }
  await page.goto('/home/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Екатерина');
  await page.goto('/unknown-project');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Страница не найдена');
  await page.getByRole('link', { name: 'На главную' }).click();
  await expect(page).toHaveURL('/');
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Страница не найдена');
  await page.goForward();
  await expect(page.locator('main')).toHaveCount(1);
});

test('Tab and Shift+Tab keep every timeline link visible', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await openHome(page);
  const links = page.locator('.work-wrapper__event-link');
  await links.first().focus();
  for (let index = 0; index < projects.length; index += 1) {
    if (index) await page.keyboard.press('Tab');
    await expectVisibleFocus(links.nth(index));
  }
  for (let index = projects.length - 2; index >= 0; index -= 1) {
    await page.keyboard.press('Shift+Tab');
    await expectVisibleFocus(links.nth(index));
  }
});

test('native wheel scrolls the section once and releases the page at boundaries', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openHome(page);
  const track = page.locator('.education-wrapper .scroll-driven-horizontal-section__track');
  await track.scrollIntoViewIfNeeded();
  const box = await track.boundingBox();
  if (!box) throw new Error('Education track has no bounds');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const top = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 200);
  await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  expect(await page.evaluate(() => scrollY)).toBeCloseTo(top, 0);
  await track.evaluate((element) => { element.scrollLeft = element.scrollWidth; });
  await page.mouse.wheel(0, 200);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(top);
});

test('horizontal wheel uses one native scroll without moving the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openHome(page);
  const track = page.locator('.education-wrapper .scroll-driven-horizontal-section__track');
  await track.scrollIntoViewIfNeeded();
  const box = await track.boundingBox();
  if (!box) throw new Error('Education track has no bounds');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const top = await page.evaluate(() => scrollY);
  await page.mouse.wheel(200, 0);
  await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeCloseTo(200, 0);
  expect(await page.evaluate(() => scrollY)).toBeCloseTo(top, 0);
});

for (const width of [390, 1440]) {
  test(`modal contains focus, fits the screen and restores styles at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await openHome(page);
    const trigger = page.getByRole('button', { name: 'Открыть фото профиля Екатерины Постой' });
    const before = await page.evaluate(() => ({ overflow: document.body.style.overflow, padding: document.body.style.paddingRight }));
    await trigger.click();
    const dialog = page.getByRole('dialog');
    const close = dialog.getByRole('button');
    await expect(close).toBeFocused();
    await expect(page.locator('#root')).toHaveJSProperty('inert', true);
    await page.keyboard.press('Tab');
    await expect(close).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(close).toBeFocused();
    await expect.poll(() => dialog.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return rect.left >= 0 && rect.right <= innerWidth && rect.top >= 0 && rect.bottom <= innerHeight;
    })).toBe(true);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await expect(page.locator('#root')).toHaveJSProperty('inert', false);
    expect(await page.evaluate(() => ({ overflow: document.body.style.overflow, padding: document.body.style.paddingRight }))).toEqual(before);
  });
}

test('modal closes by background and image, and can reopen without stale timers', async ({ page }) => {
  await openHome(page);
  const trigger = page.getByRole('button', { name: 'Открыть фото профиля Екатерины Постой' });
  for (const method of ['background', 'image', 'escape']) {
    await trigger.click();
    await expect(page.getByRole('dialog').getByRole('button')).toBeFocused();
    if (method === 'background') await page.locator('.profile-image-modal').click({ position: { x: 4, y: 4 } });
    else if (method === 'image') await page.getByRole('dialog').getByRole('button').click();
    else await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(trigger).toBeFocused();
  }
});

test('reduced motion is native, including live mode changes', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openHome(page);
  for (const selector of ['.education-wrapper', '.work-wrapper']) {
    await expect(page.locator(selector)).toHaveClass(/--native-scroll/);
    await expect(page.locator(`${selector} .scroll-driven-horizontal-section__track`)).toHaveCSS('transform', 'none');
  }
  expect(await page.locator('.work-wrapper__canvas').evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(448);
  const last = page.locator('.work-wrapper__event-link').last();
  await last.focus();
  await expectVisibleFocus(last);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.work-wrapper')).not.toHaveClass(/--native-scroll/);
  await expectVisibleFocus(last);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.work-wrapper')).toHaveClass(/--native-scroll/);
  await expectVisibleFocus(last);
});

test('project metadata and timeline geometry stay consistent', () => {
  expect(Object.values(PROJECTS).map(({ title }) => title)).toEqual(projects.map(({ title }) => title));
  const paths = Object.values(PROJECTS).map(({ path }) => path);
  expect(new Set(paths).size).toBe(projects.length);
  expect(new Set(WORK_TIMELINE_EVENTS.map(({ projectId }) => projectId)).size).toBe(projects.length);
  const years = WORK_TIMELINE_EVENTS.map(({ projectId }) => PROJECTS[projectId].year);
  expect(years).toEqual([...years].sort((a, b) => a - b));
  const positions = WORK_TIMELINE_EVENTS.map(({ x }) => x);
  expect(positions).toEqual([...positions].sort((a, b) => a - b));
  for (const { x } of [...WORK_TIMELINE_EVENTS, ...WORK_TIMELINE_YEARS]) {
    expect(Number.isFinite(x)).toBe(true);
    expect(x).toBeGreaterThanOrEqual(0);
    expect(x).toBeLessThanOrEqual(100);
  }
  expect(WORK_TIMELINE_YEARS.map(({ value }) => Number(value))).toEqual([...new Set(years)]);
});

for (const width of [320, 390]) {
  test(`keyboard navigation reveals mobile projects at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await openHome(page);
    const links = page.locator('.work-wrapper__event-link');
    await links.first().focus();
    for (let index = 0; index < projects.length; index += 1) {
      if (index) await page.keyboard.press('Tab');
      await expectVisibleFocus(links.nth(index));
    }
  });
}

test('resize clears native offsets and keeps the focused project visible', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await openHome(page);
  const education = page.locator('.education-wrapper');
  const track = education.locator('.scroll-driven-horizontal-section__track');
  await expect(education).toHaveClass(/--native-scroll/);
  await track.evaluate((element) => { element.scrollLeft = 150; });
  const last = page.locator('.work-wrapper__event-link').last();
  await last.focus();
  await expectVisibleFocus(last);
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(education).not.toHaveClass(/--native-scroll/);
  await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBe(0);
  await expectVisibleFocus(last);
  await page.setViewportSize({ width: 390, height: 900 });
  await expect(education).toHaveClass(/--native-scroll/);
  await expectVisibleFocus(last);
});

test('wheel guards preserve modified gestures and normalize line/page units', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openHome(page);
  const track = page.locator('.education-wrapper .scroll-driven-horizontal-section__track');
  await expect(page.locator('.education-wrapper')).toHaveClass(/--native-scroll/);
  const guarded = await track.evaluate((element) => {
    return [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { cancelable: false }, { deltaX: 200 }].map((options) => {
      element.scrollLeft = 0;
      const event = new WheelEvent('wheel', { deltaY: 100, cancelable: true, ...options });
      element.dispatchEvent(event);
      return { prevented: event.defaultPrevented, offset: element.scrollLeft };
    });
  });
  expect(guarded).toEqual(Array.from({ length: 5 }, () => ({ prevented: false, offset: 0 })));
  for (const mode of [1, 2]) {
    const result = await track.evaluate((element, deltaMode) => {
      element.scrollLeft = 0;
      const style = getComputedStyle(element);
      const unit = deltaMode === 1 ? parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2 : element.clientWidth;
      const event = new WheelEvent('wheel', { deltaY: 1, deltaMode, cancelable: true });
      element.dispatchEvent(event);
      return { offset: element.scrollLeft, expected: Math.min(unit, element.scrollWidth - element.clientWidth), prevented: event.defaultPrevented };
    }, mode);
    expect(result.prevented).toBe(true);
    expect(Math.abs(result.offset - result.expected)).toBeLessThanOrEqual(1);
  }
});

test('driven offsets follow the section range without overshooting', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openHome(page);
  for (const progress of [0, 0.5, 1]) {
    const expected = await page.locator('.work-wrapper').evaluate((section, fraction) => {
      const viewport = section.querySelector<HTMLElement>('.scroll-driven-horizontal-section__viewport')!;
      const track = section.querySelector<HTMLElement>('.scroll-driven-horizontal-section__track')!;
      const overflow = track.scrollWidth - viewport.clientWidth;
      const range = section.getBoundingClientRect().height - viewport.clientHeight;
      window.scrollTo(0, scrollY + section.getBoundingClientRect().top + range * fraction);
      return -overflow * fraction;
    }, progress);
    await expect.poll(() => page.locator('.work-wrapper .scroll-driven-horizontal-section__track').evaluate(
      (element, target) => Math.abs(parseFloat(element.style.getPropertyValue('--scroll-driven-track-offset')) - target), expected,
    )).toBeLessThanOrEqual(1);
  }
});

test('reduced-motion modal fits a short viewport and restores existing body styles', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 300 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openHome(page);
  await page.evaluate(() => { document.body.style.paddingRight = '12px'; document.body.style.overflow = 'auto'; });
  const trigger = page.getByRole('button', { name: 'Открыть фото профиля Екатерины Постой' });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const close = page.getByRole('dialog').getByRole('button');
  await expect(close).toBeFocused();
  const rect = await close.evaluate((element) => element.getBoundingClientRect().toJSON());
  expect(rect.top).toBeGreaterThanOrEqual(0);
  expect(rect.bottom).toBeLessThanOrEqual(300);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(trigger).toBeFocused();
  expect(await page.evaluate(() => ({ padding: document.body.style.paddingRight, overflow: document.body.style.overflow }))).toEqual({ padding: '12px', overflow: 'auto' });
});

test('home landmarks and skill groups describe the actual content', async ({ page }) => {
  await openHome(page);
  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  const skills = page.getByRole('region', { name: 'Технические навыки' });
  await expect(skills.getByRole('heading')).toHaveCount(1);
  await expect(skills.getByRole('list')).toHaveCount(2);
  await expect(skills.getByRole('listitem')).toHaveCount(7);
  await expect(page.getByRole('region', { name: 'Культура работы' }).getByRole('heading')).toHaveCount(1);
  await expect(page.getByRole('region', { name: 'Контакты', exact: true }).getByRole('link', { name: 'katpostoy@gmail.com' })).toHaveAttribute('href', 'mailto:katpostoy@gmail.com');
});

test('case content inherits typography without blanket descendant overrides', async ({ page }) => {
  await page.goto('/projects/brrro');
  const result = await page.locator('.project-page__content').evaluate((element) => {
    const paragraph = document.createElement('p');
    paragraph.innerHTML = '<span>Текст</span> <strong>Выделение</strong> <em>Акцент</em> <a href="/">Ссылка</a>';
    element.append(paragraph);
    const result = {
      color: getComputedStyle(element).color,
      inheritedColors: [...paragraph.children].map((child) => getComputedStyle(child).color),
      weight: getComputedStyle(paragraph.querySelector('strong')!).fontWeight,
      style: getComputedStyle(paragraph.querySelector('em')!).fontStyle,
      maxWidth: getComputedStyle(paragraph).maxWidth,
    };
    paragraph.remove();
    return result;
  });
  expect(result.inheritedColors.every((color) => color === result.color)).toBe(true);
  expect(Number(result.weight)).toBeGreaterThanOrEqual(600);
  expect(result.style).toBe('italic');
  expect(result.maxWidth).toBe('none');
});

test('scroll-to-top button respects visibility and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openHome(page);
  const button = page.locator('.scroll-to-top-button');
  await expect(button).not.toBeVisible();
  await expect(button).toHaveAttribute('tabindex', '-1');
  await page.evaluate(() => window.scrollTo(0, 1600));
  await expect(button).toBeVisible();
  await expect(button).toHaveAttribute('tabindex', '0');
  await button.click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(button).not.toBeVisible();
});
