
# Test scénář

## Testovací rozhraní: <br>
Playwright - Javascript
<br><br>

## Stránky: <br>
https://www.saucedemo.com
<br><br>

## Název testu: <br>
Přihlásí se a spočte počet tlačítek
<br><br>

## Script testu v jazyce Javascript: <br>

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


