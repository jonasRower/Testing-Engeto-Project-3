
# Test scénář



## Název testu: <br>
Přihlášení + počet tlač.

<br><br><br>
## Popis testu: <br>
Přihlášení na stránku a testování správného počtu tlačítek 'Add to cart'.

<br><br><br>
## Spuštění testu: <br>
Ve složce 'tests', daného projektu, napsat do cmd:
```cmd
    npx playwright test prihlasASpoctiPocetTlacitek.spec.js
```

<br><br>
## Script testu: <br>

```javascript

import { test, expect } from '@playwright/test';

test('prihlas se a spocti pocet tlacitek', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const username = page.locator('#user-name');
    const password = page.locator('#password');
    const loginbutton = page.locator('#login-button');

    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginbutton.click();

    const lokator = page.getByRole('button').filter({ hasText:'Add to cart'});
    const ocekavany_pocet_tlacitek = 6

    await expect(lokator).toHaveCount(ocekavany_pocet_tlacitek);

});

```
<br><br>
## Popis testu: <br>

1. <a name="1"></a>Přihlásí se na stránky: https://www.saucedemo.com/
2. <a name="2"></a>Jako "Username" vyplní "standard_user"
3. <a name="3"></a>Jako "Password" vyplní "secret_sauce"
4. <a name="4"></a>Po přihlášení spočítá počet tlačítek, které mají popis 'Add to cart'

<br><br>
## Očekávaný výsledek testu: <br>

Počet tlačítek 'Add to cart' je 6

<br><br>
## Popis testu - GUI: <br>

- Bod [1.-3.](#1) - Stránky https://www.saucedemo.com, kde se přihlašuje:<br><br>
![saucedemo](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/swagLabs.png)

- Bod [4.](#4) - Očekávaný počet tlačítek 'Add to cart' je 6:<br><br>
![butt](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/AddToCart.png)

<br><br>
## Lokátory: <br>
Lokátory Username, Password a Login-button
![lok](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/lokPrihl.png)

