import {test as setup, expect} from '@playwright/test'
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.aut/user.json')

setup('authenticate', async({page})=>{

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.locator('button',{hasText:'Login'}).click();
  await page.waitForURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  const adminMenuItem = page.locator('span.oxd-main-menu-item--name');

  // Assert that the element is visible
  await expect(adminMenuItem.nth(0)).toBeVisible();

  // Assert that the text is exactly "Admin"
  await expect(adminMenuItem.nth(0)).toHaveText('Admin');

  await page.context().storageState({
    path: 'playwright/.aut/user.json'},
  );

  

});