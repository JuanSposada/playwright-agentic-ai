import { test, expect } from '@playwright/test';

test.describe('AUT Seed', () => {
  test('seed', async ({ page }) => {
    await page.goto('/practice-form');
    await expect(page.getByRole('heading', { name: 'Practice Form' })).toBeVisible();
  });
});
