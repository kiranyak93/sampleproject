/*//import playwright functions{ test, expect } from '@playwright/test';
const {test,expect} = require("@playwright/test");
//Defining a test case using Playwright's test function
test('browser context playwright test', async ({ browser}) => { 
 //Creating a new browser context
    const context = await browser.newContext ();
 //Creating a new page within the context
    await context.newPage();
 //Navigating to a specific URL
    const page = await context.newPage();
//Navigating to Google and logging the page title
    await page.goto('https://www.google.com');
console.log(await page.title());*/



const {test,expect} = require("@playwright/test");

test('browser context playwright test',async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://google.com");
    console.log(await page.title());
})



test('UIcontrols',async({page}) =>{
    await page.goto("https://selenium.qabible.in/index.php");
    await page.locator("//a[normalize-space()='Input Form']").click();
    await page.locator("a[href='check-box-demo.php']").click();
    await page.locator("#gridCheck").check();
    await page.locator("a[href='radio-button-demo.php']").click();
    await page.locator("#inlineRadio2").click();

})