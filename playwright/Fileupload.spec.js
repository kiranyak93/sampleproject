const { test, expect } = require('@playwright/test');
const path = require('path');

test('upload a file',async({page})=>{
    await page.goto("https://demo.guru99.com/test/upload/");

    const filePath="/home/jijeesh/Pictures/Screenshots/Assignment1.png"
    await page.locator("#uploadfile_0").setInputFiles(filePath);
    await page.locator("#terms").check();
    await page.locator("#submitbutton").click();
    //await expect(page.locator())
    await expect(page.locator('#res')).toContainText('successfully uploaded');
});



/*const { test, expect } = require('@playwright/test');
const path = require('path');

test('Upload a file', async ({ page }) => {

    // Navigate to the application
    await page.goto('https://demo.guru99.com/test/upload/');

    // Path of the file to upload
    //const filePath = path.join("C:/Users/DELL/Downloads/Obsqura Testing.xlsx", 'Obsqura Testing.xlsx');
const filePath = "C:/Users/DELL/Downloads/Obsqura Testing.xlsx";

await page.locator("#uploadfile_0").setInputFiles(filePath);
    // Upload the file
    await page.locator('#uploadfile_0').setInputFiles(filePath);

    // Accept terms and conditions
    await page.locator('#terms').check();

    // Click Upload button
    await page.locator('#submitbutton').click();

    // Verify upload success
    await expect(page.locator('#res')).toContainText('successfully uploaded');
});*/