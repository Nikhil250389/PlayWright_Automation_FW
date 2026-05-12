import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
 
});

test('Verify by get by alt test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

  const brocolliImage = page.getByAltText('Brocolli - 1 Kg');

  await expect(brocolliImage).toBeVisible();
});
test('Verify by get by test', async ({ page }) => {
  //await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

  const headerText = page.getByText('GREEN');

  await expect(headerText).toBeVisible();
});
test('Verify by get by test', async ({ page }) => {
  //await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

  const headerText = page.getByText('GREEN');

  await expect(headerText).toBeVisible();
});