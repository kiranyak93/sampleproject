const {test,expect}= require("@playwright/test");
//dropdown using three methods
test('dropdown',async({page})=>{
    await page.goto("https://selenium.qabible.in/select-input.php");

    //select by label
    await page.locator("#single-input-field").selectOption({label:'Red'});
    console.log("selectBylabel:",await page.locator('#single-input-field').inputValue());
    //select by value
    await page.locator("#single-input-field").selectOption({value:'Yellow'});
    console.log("selectByValue:",await page.locator('#single-input-field').inputValue());
    //select by index
    await page.locator("#single-input-field").selectOption({index:3});
    console.log("selectByIndex:",await page.locator('#single-input-field').inputValue());
});