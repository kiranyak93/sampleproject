const {test,expect}= require("@playwright/test");

test('special locator',async({page})=>{
    await page.goto('https://selenium.qabible.in/index.php');
    await page.getByRole('link',{name:'Input Form'}).click();
    await page.getByRole('link',{name:'Checkbox Demo'}).click();
    await page.getByLabel("Click on this check box").check();
    await page.getByRole('link',{name:'Radio Buttons Demo'}).click();
    await page.getByLabel('1 to 18').check();
    await page.getByRole('link',{name:'select Input'}).click();
    await page.getByLabel("Select Color").selectOption("Red");
    await page.getByRole('link',{name:'Form Submit',exact:true}).click();
    await page.getByPlaceholder("First name").fill("Kiranya");
    await page.getByPlaceholder("Last name").fill("K");
    await page.getByPlaceholder("Username").fill("Kiranya123");
    await page.getByPlaceholder("City").fill("Palakkad");
    await page.getByPlaceholder("State").fill("Kerala");
    await page.getByPlaceholder("Zip").fill("678571");
    await page.getByLabel("Agree to terms and conditions").click();
    await page.getByRole('button',{name:'Submit form'}).click();
})