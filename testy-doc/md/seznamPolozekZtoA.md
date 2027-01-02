
# Test scénář

<br><br>
## Název testu: <br>
Položky řazeny dle názvu, sestupně.

<br><br>
## Popis testu: <br>
Přihlásí se, v rozevíracím seznamu vybere položku "Name (Z to A)" a ověří zda jsou položky řazeny sestupně.

<br><br>
## Spuštění testu: <br>
Ve složce 'tests', daného projektu, napsat do cmd:
```cmd
    npx playwright test seznamPolozekZtoA.spec.js
```

<br><br>
## Script testu: <br>

```javascript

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

```
<br><br>
## Popis testu: <br>

1. <a name="1"></a>Přihlásí se na stránky: https://www.saucedemo.com/
2. <a name="2"></a>Jako "Username" vyplní "standard_user"
3. <a name="3"></a>Jako "Password" vyplní "secret_sauce"
4. <a name="4"></a>Po přihlášení vybere z rozevíracího seznamu položku "Name (Z to A)".
5. <a name="5"></a>Testuje, zda názvy položek jsou řazeny, v abecedním pořadí, sestupném.

<br><br>
## Očekávaný výsledek testu: <br>

pole itemname a reversedNames musí být shodné
- itemname obsahuje názvy položek načtené na stránce
- reversedNames obsahuje seřazené názvy, sestupně

```javascript
    await expect(itemname).toEqual(reversedNames);
```
<br><br>
## Popis testu - GUI: <br>

- Bod [1.-3.](#1) - Stránky https://www.saucedemo.com, kde se přihlašuje:<br><br>
![saucedemo](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/swagLabs.png)

- Bod [4.](#4) - Klikne na položku, v rozevíracím seznamu "Name (Z to A)":<br><br>
![AZ](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/ZA.png)

- Bod [5.](#5) - Testuje, zda názvy položek jsou skutečně řazeny v abecedním pořadí, vzestupně:<br><br>
![AZPol](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/zapol.png)

<br><br>
## Lokátory: <br>

Lokátor popisu položky, je dán třídou:
![lokPop](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/invitname.png)


