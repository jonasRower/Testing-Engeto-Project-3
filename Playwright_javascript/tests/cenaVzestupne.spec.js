import { test, expect } from '@playwright/test';


test.only('Vzestupne podle ceny', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const username = page.locator('#user-name');
    const password = page.locator('#password');
    const loginbutton = page.locator('#login-button');

    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginbutton.click();

    
    await page.selectOption(".product_sort_container", {value : 'lohi'})
    await page.waitForTimeout(3000);

    const itemname = await page.locator(".inventory_item_price").allTextContents(); 
    const sortedItems = seradPoleSDolary(itemname);


    await expect(itemname).toEqual(sortedItems);


    //jelikož text obsahuje sice číslo, ale před tim znak ß, 
    //metoda sort řadí položky jako text, nikoliv jako číslo

    //pak je potřeba text rozložit, seřadit a zbovu spojit, proto používám vlastní funkce
    function seradPoleSDolary(poleOrig){

        var poleBezDolaru = [];
        var sortedArr = [];
        var poleSDolary 

        poleBezDolaru = odeberZPoleDolary(poleOrig);
        poleBezDolaru.sort(function(a, b){return a-b});
        poleSDolary = pridejKPoliDolary(poleBezDolaru);

        seradPoleSDolary = poleSDolary;

        return(seradPoleSDolary);

    }


    function odeberZPoleDolary(poleOrig){

        var pol;
        var polBezDol;
        var polCislo;;
        var poleNew = [];

        for (let i = 0; i < poleOrig.length; i++) {
            pol = poleOrig[i];
            polBezDol = pol.replace('$', '');
            polCislo = Number(polBezDol);
            poleNew.push(polCislo);
        }

        return(poleNew);

    }


    function pridejKPoliDolary(poleOrig){

        var pol;
        var polDol;
        var poleNew = [];

        for (let i = 0; i < poleOrig.length; i++) {
            pol = poleOrig[i];
            polDol = '$' + pol;
            poleNew.push(polDol);
        }

        return(poleNew);

    }


});