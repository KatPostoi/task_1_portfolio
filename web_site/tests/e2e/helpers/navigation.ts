import { expect, type Page } from '@playwright/test';

export const goHomeThroughMenu = async (page: Page) => {
  await page.getByRole('button', { name: 'Открыть меню', exact: true }).click();
  await page.getByRole('dialog', { name: 'Навигация по сайту' }).getByRole('link', { name: 'Обо мне', exact: true }).click();
  await expect(page).toHaveURL('/#about');
  await expect(page.locator('#about')).toBeFocused();
};
