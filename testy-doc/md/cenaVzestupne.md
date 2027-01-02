

# Test scénář

<br><br>
## Název testu: <br>
Ceny položek řazeny, vzestupně.

<br><br>
## Popis testu: <br>
Přihlásí se, v rozevíracím seznamu vybere položku "Price (low to high)" a ověří zda jsou položky (ceny) řazeny vzestupně.


<br><br>
## Spuštění testu: <br>
Ve složce 'tests', daného projektu, napsat do cmd:
```cmd
    npx playwright test cenaVzestupne.spec.js
```

<br><br>
## Script testu: <br>

```javascript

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

```
<br><br>
## Popis testu: <br>

1. <a name="1"></a>Přihlásí se na stránky: https://www.saucedemo.com/
2. <a name="2"></a>Jako "Username" vyplní "standard_user"
3. <a name="3"></a>Jako "Password" vyplní "secret_sauce"
4. <a name="4"></a>Po přihlášení vybere z rozevíracího seznamu položku "Price (low to high)".
5. <a name="5"></a>Testuje, zda ceny položek jsou řazeny, v pořadí, vzestupném.

<br><br>
## Očekávaný výsledek testu: <br>

pole itemname a sortedNames musí být shodné
- itemname obsahuje názvy položek načtené na stránce
- sortedNames obsahuje seřazené názvy, vzestupně

```javascript
    await expect(itemname).toEqual(sortedItems);
```
<br><br>
## Popis testu - GUI: <br>

- Bod [1.-3.](#1) - Stránky https://www.saucedemo.com, kde se přihlašuje:<br><br>
![saucedemo](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/swagLabs.png)

- Bod [4.](#4) - Klikne na položku, v rozevíracím seznamu "Name (A to Z)":<br><br>
![AZ](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/lohi.png)

- Bod [5.](#5) - Testuje, zda názvy položek jsou skutečně řazeny v abecedním pořadí, vzestupně:<br><br>
![AZPol](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/prlohi.png)

<br><br>
## Lokátory: <br>

Lokátor ceny položky, je dán třídou:
![lokPop](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/invitprice1.png)
