import { test, expect } from '@playwright/test';


test.only('Nazvy polozek A - Z', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const username = page.locator('#user-name');
    const password = page.locator('#password');
    const loginbutton = page.locator('#login-button');

    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginbutton.click();


    await page.waitForTimeout(3000);

    const itemname = await page.locator(".inventory_item_name").allTextContents(); 
    const sortedNames = zkopirujPole(itemname).sort();

    
    // testuje shodu poli polozek s polozkami serazenymi abecedne
    await expect(itemname).toEqual(sortedNames);

    //zkopiruje pole
    function zkopirujPole(poleOrig){

        var poleStr = JSON.stringify(poleOrig);
        var poleNew = JSON.parse(poleStr);

        return(poleNew);

    }

});