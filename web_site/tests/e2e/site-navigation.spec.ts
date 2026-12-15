import { expect, test, type Page } from '@playwright/test';
import { PROJECTS } from '../../src/data/projects';

const openMenu = async (page: Page) => {
  await page.getByRole('button', { name: 'Открыть меню' }).click();
  const dialog = page.getByRole('dialog', { name: 'Навигация по сайту' });
  await expect(dialog).toBeVisible();
  await expect.poll(() => page.locator('.site-menu__panel').evaluate(el => Math.abs(el.getBoundingClientRect().right - innerWidth))).toBeLessThan(1);
  return dialog;
};

const expectSectionReached = async (page: Page, id: string) => {
  await expect(page).toHaveURL(new RegExp(`/#${id}$`));
  await expect(page.locator(`#${id}`)).toBeFocused();
  await expect.poll(() => page.locator(`#${id}`).evaluate(el => {
    const top = el.getBoundingClientRect().top - document.querySelector('.site-header')!.getBoundingClientRect().bottom;
    const availableScroll = document.documentElement.scrollHeight - innerHeight - scrollY;
    return Math.min(Math.abs(top), Math.abs(availableScroll));
  })).toBeLessThan(2);
};

for (const width of [390, 1440]) {
  test(`shared header and project contacts at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/home', ...Object.values(PROJECTS).map(project => project.path), '/unknown']) {
      await page.goto(path);
      await expect(page.locator('.site-header')).toHaveCSS('background-color', 'rgb(14, 13, 13)');
      await expect(page.getByRole('button', { name: 'Открыть меню' })).toHaveCSS('color', 'rgb(255, 255, 255)');
      await expect(page.getByRole('main')).toHaveCount(1);
      if (path.startsWith('/projects/')) {
        const contacts = page.locator('#contacts');
        await expect(contacts).toHaveCount(1);
        await expect(contacts.getByRole('heading', { name: 'Контакты' })).toHaveCSS('padding', '0px');
        await expect(contacts.getByRole('link')).toHaveCount(3);
        expect(await contacts.evaluate(el => el.previousElementSibling?.tagName)).toBe('MAIN');
        await expect(contacts).toHaveCSS('color', 'rgb(255, 255, 255)');
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  });

  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    test(`menu keyboard, closing and body cleanup at ${width}px, ${reducedMotion}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion });
      await page.goto('/');
      await page.evaluate(() => { document.body.style.overflow = 'auto';document.body.style.paddingRight = '12px'; });
      const dialog = await openMenu(page);
      await expect(page.locator('.site-header__toggle').first()).toHaveAttribute('aria-expanded', 'true');
      await expect(dialog.locator('a')).toHaveText(['Обо мне', 'Проекты', 'Контакты']);
      expect(await dialog.locator('a').evaluateAll(links => links.map(link => link.getAttribute('href')))).toEqual(['/#about', '/#projects', '/#contacts']);
      await expect(page.locator('.site-menu__panel')).toHaveCSS('background-color', 'rgb(14, 13, 13)');
      await expect(dialog.locator('.site-header__icon')).toHaveClass(/expanded/);
      await expect(dialog.getByRole('button', { name: 'Закрыть меню' })).toBeFocused();
      await page.keyboard.press('Shift+Tab');
      await expect(dialog.getByRole('link', { name: 'Контакты' })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(dialog.getByRole('button', { name: 'Закрыть меню' })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(dialog.getByRole('link', { name: 'Обо мне' })).toBeFocused();
      await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
      await page.keyboard.press('Escape');
      if (reducedMotion === 'no-preference') {
        // The native modal must block the background throughout the exit transition.
        expect(await dialog.evaluate(el => el.matches(':modal'))).toBe(true);
      }
      await expect(dialog).not.toBeVisible();
      await expect(page.getByRole('button', { name: 'Открыть меню' })).toBeFocused();
      expect(await page.evaluate(() => [document.body.style.overflow, document.body.style.paddingRight])).toEqual(['auto', '12px']);
      await openMenu(page);
      await page.getByRole('button', { name: 'Закрыть меню' }).click();
      await expect(dialog).not.toBeVisible();
    });
  }

  test(`menu navigates within home and from a project at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const [label, id] of [['Обо мне', 'about'], ['Проекты', 'projects'], ['Контакты', 'contacts']]) {
      await page.goto('/');
      let dialog = await openMenu(page);
      await dialog.getByRole('link', { name: label, exact: true }).click();
      await expectSectionReached(page, id);
      await expect(dialog).not.toBeVisible();
      await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
      await page.goto('/projects/guideline');
      dialog = await openMenu(page);
      await dialog.getByRole('link', { name: label, exact: true }).click();
      await expectSectionReached(page, id);
      await page.reload();
      await expectSectionReached(page, id);
    }
  });
}

test('desktop backdrop closes the menu and restores focus', async ({ page }) => {
  await page.goto('/projects/logobook');
  const dialog = await openMenu(page);
  await page.mouse.click(10, 200);
  await expect(dialog).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Открыть меню' })).toBeFocused();
});

test('menu fits after resizing, including a short screen', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/projects/brrro');
  const dialog = await openMenu(page);
  await page.setViewportSize({ width: 320, height: 300 });
  await expect(page.getByRole('button', { name: 'Закрыть меню' })).toBeInViewport();
  const contacts = dialog.getByRole('link', { name: 'Контакты' });
  await contacts.focus();
  await expect(contacts).toBeInViewport();
  await contacts.click();
  await expectSectionReached(page, 'contacts');
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
});

test('project navigation preserves browser Back and Forward', async ({ page }) => {
  for (const project of Object.values(PROJECTS)) {
    await page.goto(project.path);
    const dialog = await openMenu(page);
    await dialog.getByRole('link', { name: 'Проекты', exact: true }).click();
    await expectSectionReached(page, 'projects');
    await page.goBack();
    await expect(page).toHaveURL(project.path);
    await expect(page.getByRole('button', { name: 'Открыть меню' })).toHaveAttribute('aria-expanded', 'false');
    await page.goForward();
    await expectSectionReached(page, 'projects');
  }
});

test('direct home fragments wait for measured sections with unavailable remote fonts', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\//, route => route.abort());
  for (const id of ['about', 'projects', 'contacts']) {
    await page.goto(`/#${id}`);
    await expectSectionReached(page, id);
    await expect(page.locator('[data-scroll-layout-ready="false"]')).toHaveCount(0);
  }
});
