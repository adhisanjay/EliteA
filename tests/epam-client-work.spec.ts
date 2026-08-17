import { test, expect } from '@playwright/test';

test('EPAM homepage navigation to client work', async ({ page }) => {
  await test.step('Open EPAM homepage', async () => {
    await page.goto('https://www.epam.com/');
    await expect(page).toHaveTitle(/EPAM/i);
  });

  await test.step('Select Services', async () => {
    await page.getByRole('link', { name: 'Services' }).click();
    await expect(page).toHaveURL(/\/services$/);
    await expect(page.getByRole('heading', { name: 'Services' })).toBeVisible();
  });

  await test.step('Click Explore Our Client Work', async () => {
    await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
    await expect(page).toHaveURL(/\/services\/client-work$/);
  });

  await test.step('Verify Client Work is visible', async () => {
    await expect(page.getByRole('heading', { name: /Client Work/i })).toBeVisible();
  });
});
