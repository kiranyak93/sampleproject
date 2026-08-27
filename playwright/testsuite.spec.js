const {test,expect}= require("@playwright/test");

test.describe('sauce demo login test',()=>{
    //beforeeach and aftereach and have done asserations too
    test.beforeEach(async({page})=>{
        await page.goto("https://www.saucedemo.com/");

    })
    test.afterEach(async({page})=>{
        console.log("Test completed");
        await page.close();
    });
    test('valid login',async({page})=>{
        await page.fill('#user-name','standard_user');
        await page.fill('#password','secret_sauce');
        await page.click('#login-button');
        //using asseration
        await expect(page.locator('.title')).toHaveText('Products');
    });
    test('Invalid login',async({page})=>{
       await page.fill('#user-name','standard_user');
       await page.fill('#password','wrong_password');
       await page.click('#login-button');
       //using asseration
       await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    
});