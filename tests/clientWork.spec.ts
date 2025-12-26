import { test, expect } from '@playwright/test';

test('Verify Client Work page navigation and text visibility', async ({ page }) => {
  // Step a: Navigate to https://www.epam.com/
  await page.goto('https://www.epam.com/');

  // Step b: Select "Services" from the header menu
  const servicesMenu = page.locator('header >> text=Services');
  await servicesMenu.click();

  // Step c: Click the "Explore Our Client Work" link
  const exploreClientWorkLink = page.locator('text=Explore Our Client Work');
  await exploreClientWorkLink.click();

  // Step d: Verify that the "Client Work" text is visible on the page
  const clientWorkText = page.locator('text=Client Work');
  await expect(clientWorkText).toBeVisible();
});