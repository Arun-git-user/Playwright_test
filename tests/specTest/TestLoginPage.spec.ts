import { test, expect } from '@playwright/test';


test.describe('Smoke test', () => {

  test('Verify login', async ({ page }) => {
    
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await expect(page).toHaveURL(/dashboard/);
  });

});
