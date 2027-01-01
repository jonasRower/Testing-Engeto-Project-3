import { test, expect } from '@playwright/test';

test.only('Nazvy polozek Z - A', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const username = page.locator('#user-name');
    const password = page.locator('#password');
    const loginbutton = page.locator('#login-button');

    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginbutton.click();

    
    await page.selectOption(".product_sort_container", {value : 'za'})
    await page.waitForTimeout(3000);

    const itemname = await page.locator(".inventory_item_name").allTextContents(); 
    const sortedNames = zkopirujPole(itemname).sort();
    const reversedNames = sortedNames.reverse();

    await expect(itemname).toEqual(reversedNames);


    function zkopirujPole(poleOrig){

        var poleStr = JSON.stringify(poleOrig);
        var poleNew = JSON.parse(poleStr);

        return(poleNew);

    }

});