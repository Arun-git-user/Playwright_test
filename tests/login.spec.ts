import {test, expect} from '@playwright/test'

// test ('page', async({page})=>{

//     await page.goto('https://practicetestautomation.com/practice-test-login/');
//     expect(page.getByText('Test login'));
//     await page.getByLabel("username").fill('student');
//     await page.getByLabel("password").fill('Password123');
//     expect(page.locator('button',{hasText: "Submit"})).toBeVisible();
//     await page.locator('button',{hasText: "Submit"}).click();
//     // expect(page.getByText('Submit').nth(1) ).toBeVisible();
//     // await page.getByText('Submit').nth(1).click();
   
//    await page.waitForURL('https://practicetestautomation.com/logged-in-successfully/');

// //    const afterLogin = page.locator('h1.post-title');
// //     expect(afterLogin).toHaveText('Logged In Successfully');

// expect(page.getByText('Logged In Successfully')).toBeVisible(); 






// })

// import { LoginPage } from './pages/login';

// test('Login user', async({page})=>{

//     const loginPage = new LoginPage(page)

//     await loginPage.open();
//     await loginPage.login('student','Password123')
    
// })

