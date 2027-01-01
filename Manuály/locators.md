# Playwright - Javascript

## Způsoby jak lokalizovat elementy

### Testovací stránka

Lokátory si ukážeme na html stránce, níže: <br>
Stránku jsme zjednodušili, její originál je zde: <br>
https://www.saucedemo.com/
<br>

```html
<html lang="en"><head>
    <head></head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root">
      <div class="login_container">
        <div class="login_logo">Swag Labs</div>
        <!-- Pro testování textu 'Swag Labs' nás zajímají pouze řádky výše. -->

        
        
        <div class="login_wrapper" data-test="login-container" role="main">
          <div class="login_wrapper-inner">
            <div id="login_button_container" class="form_column">
              <div class="login-box">
              
                <form aria-label="Login">
                  <div class="form_group">
                    <input class="input_error form_input" placeholder="Username" aria-label="Username" data-test="username" id="user-name" autocorrect="off" autocapitalize="none" type="text" value="" name="user-name">
                  </div>
                  <div class="form_group">
                    <input class="input_error form_input" placeholder="Password" aria-label="Password" data-test="password" id="password" autocorrect="off" autocapitalize="none" type="password" value="" name="password">
                  </div>
                  <div class="error-message-container"></div>
                  <input class="submit-button btn_action" data-test="login-button" id="login-button" type="submit" value="Login" name="login-button">
                </form>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>
```

Vzhledem k tomu, že testujeme existenci textu 'Swag Labs', bude nás zajímat pouze prvních cca 7 řádků kódu.<br>

### Funkční test v Playwrightu

Ve složce tests vytvoříme soubor testujNadpis.spec.js, do kterého vložíme kód: <br>

```javascript
import { test, expect } from '@playwright/test';

test('testuj nadpis', async ({ page }) => {

    // prihlasi se na stranku
    await page.goto('https://www.saucedemo.com/');

    // lokátor definovaný s xpath
    const locatorSwagLabs = page.locator('xpath=//html/body/div/div/div[1]');

    // pokud je lokátor správně, pak by test měl proběhnout
    await expect(locatorSwagLabs).toHaveText('Swag Labs');
    
});
```

Spuštěním testu, ověříme, že lokátor máme zadaný správně. Test spustíme v cmd příkazem: <br>
```cmd
    npx playwright test testujNadpis.spec.js
```

Cmd vrátí:
```cmd
   Running 1 test using 1 worker

  ok 1 testujNadpis.spec.js:3:1 › testuj nadpis (3.3s)

  1 passed (4.9s)
```

### Další způsoby zadání lokátoru
### 1 )

Pokud zadáváme lokátor pomocí xPath, pak můžeme zpřehlednit kód, pomocí:
```javascript
    const path = 'html/body/div/div/div[1]'
    const xpath = 'xpath=//' + path;
```

Celý test tedy bude vypadat následovně:
```javascript
import { test, expect } from '@playwright/test';

test('testuj nadpis', async ({ page }) => {

    // prihlasi se na stranku
    await page.goto('https://www.saucedemo.com/');

    //path uložíme jako proměnnou:
    const path = 'html/body/div/div/div[1]'
    const xpath = 'xpath=//' + path;

    // lokátor definovaný s xpath
    const locatorSwagLabs = page.locator(xpath);

    // pokud je lokátor správně, pak by test měl proběhnout
    await expect(locatorSwagLabs).toHaveText('Swag Labs');
    
});
```

### 2 )
Můžeme též přepsat xpath ve formátu:
```javascript
    const path = 'html/body/div[contains(@id, "root")]/div[contains(@class, "login_container")]/div[contains(@class, "login_logo")]'
    const xpath = 'xpath=//' + path;
```

### 3 )
Případně můžeme Lokátor definovat bez xpath:
```javascript
    const locatorSwagLabs = page.locator('#root > div > div:nth-child(1)');
```

V tomto případě, bude kód vypadat následovně:
```javascript
import { test, expect } from '@playwright/test';

test('testuj nadpis', async ({ page }) => {

    // prihlasi se na stranku
    await page.goto('https://www.saucedemo.com/');

    // lokátor definovaný s xpath
    const locatorSwagLabs = page.locator('#root > div > div:nth-child(1)');

    // pokud je lokátor správně, pak by test měl proběhnout
    await expect(locatorSwagLabs).toHaveText('Swag Labs');
    
});
```

### 4 )
Nebo lokátor můžeme definovat takto:
```javascript
    const locatorSwagLabs = page.locator('html > body > div > div > div:nth-child(1)');
```

Kód bude následovný:
```javascript
import { test, expect } from '@playwright/test';

test('testuj nadpis', async ({ page }) => {

    // prihlasi se na stranku
    await page.goto('https://www.saucedemo.com/');

    // lokátor definovaný s xpath
    const locatorSwagLabs = page.locator('html > body > div > div > div:nth-child(1)');

    // pokud je lokátor správně, pak by test měl proběhnout
    await expect(locatorSwagLabs).toHaveText('Swag Labs');
    
});
```


