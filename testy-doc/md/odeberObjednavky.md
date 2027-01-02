

# Test scénář

<br><br>
## Název testu: <br>
Neexistující počet objednávek.

<br><br>
## Popis testu <br>
Přihlásí se a klikne na všechny tlačítka 'Add to cart' a pak na ně klikne znovu, čímž otestuje, že košík je prázdný. Ikona košíku tedy nemá obsahovat žádné číslo, Jedná se o test negativní.

<br><br>
## Spuštění testu: <br>
Ve složce 'tests', daného projektu, napsat do cmd:
```cmd
    npx playwright test odeberObjednavky.spec.js
```

<br><br>
## Script testu: <br>

```javascript

import { test, expect } from '@playwright/test';

//kliknu na vsechna tlacitka "Add to cart" a pak na ně kliknu znovu, čímž je odeberu. V košíku by tedy neměla byt žádná objednavka.
test('spocti pocet objednavek', async ({ page }) => {

    //nacte stranku
    await page.goto('https://www.saucedemo.com/');

    //vyhleda lokatory pro jmeno uzivatele, heslo, a submit-tlacitko
    const username = page.locator('#user-name');
    const password = page.locator('#password');
    const loginbutton = page.locator('#login-button');

    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginbutton.click();

    
    // vrati lokatory vsech tlacitek (uvnitr funkce se vypisuje xpath do konzole)
    const lokatorTlac1 = vratLokatorTlacitka(1, page);
    const lokatorTlac2 = vratLokatorTlacitka(2, page);
    const lokatorTlac3 = vratLokatorTlacitka(3, page);
    const lokatorTlac4 = vratLokatorTlacitka(4, page);
    const lokatorTlac5 = vratLokatorTlacitka(5, page);
    const lokatorTlac6 = vratLokatorTlacitka(6, page);

    
    //klikne na jednotliva tlacitka
    await lokatorTlac1.click();
    await lokatorTlac2.click();
    await lokatorTlac3.click();
    await lokatorTlac4.click();
    await lokatorTlac5.click();
    await lokatorTlac6.click();


    //odebere objednavky, tim ze na ne klikne znovu
    await lokatorTlac6.click();
    await lokatorTlac5.click();
    await lokatorTlac4.click();
    await lokatorTlac3.click();
    await lokatorTlac2.click();
    await lokatorTlac1.click();


    //vrati lokator neexistujicho elementu
    const pathKosik = 'html/body/div/div/div/header/div[1]/div[3]/a/span'
    const xpathKosik = doplnXPath(pathKosik);
    const lokatorKosik = page.locator(xpathKosik);



    // pokud opravdu neexistuje, pak by mel vracet 0
    await expect(lokatorKosik).toHaveCount(0);
    

    //vati lokator tlacitka (a soucasne vypise xpath do konzole)
    function vratLokatorTlacitka(indexTlacitka, page){

        //zjisti x path a vypise ji
        const xpathTlacitka = vratXpathTlacitka(indexTlacitka);

        //vypise xpath do konzole
        console.log("\nxPath tlacitka " + indexTlacitka + " je :\n" + xpathTlacitka)

        const lokatorTlac1 = page.locator(xpathTlacitka);
        
        return(lokatorTlac1);

    }


    function doplnXPath(path){

        var xpath = 'xpath=//' + path;
        return(xpath)
    };


    // na zaklade indexu, sestavuje xpath
    function vratXpathTlacitka(indexTlacitka){

        var pathPredDiv = "html/body/div/div/div/div/div/div/div/"
        var pathZaDiv = "div[2]/div[2]/button"
        var pathDiv = "div[" + indexTlacitka + "]/"

        var pathCelkem =  pathPredDiv + pathDiv + pathZaDiv
        var xpath = doplnXPath(pathCelkem);

        return(xpath);

    }

});

```
<br><br>
## Popis testu: <br>

1. <a name="1"></a>Přihlásí se na stránky: https://www.saucedemo.com/.
2. <a name="2"></a>Jako "Username" vyplní "standard_user".
3. <a name="3"></a>Jako "Password" vyplní "secret_sauce".
4. <a name="4"></a>Po přihlášení klikne na všechny tlačítka 'Add to cart'.
5. <a name="4"></a>klikne na všechny tlačítka 'Add to cart' znovu, čímž počet objednávek postupně sníží.
6. <a name="5"></a>Testuje neexistenci čísla u ikony košíku.

<br><br>
## Očekávaný výsledek testu: <br>

Počet lokátorů čísel u ikony košíku je = 0

```javascript
    await expect(lokatorKosik).toHaveCount(0);
```

<br><br>
## Popis testu - GUI: <br>

- Bod [1.-3.](#1) - Stránky https://www.saucedemo.com, kde se přihlašuje:<br><br>
![saucedemo](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/swagLabs.png)

- Bod [4.](#4) - Klikne na všechna tlačítka 'Add to cart':<br><br>
![butt](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/AddToCart.png)

- Bod [5.](#5) - Testuje, zda ikona košíku obsahuje číslo 6:<br><br>
![pocObj](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/pocetObjednavek.png)

<br><br>
## Lokátory: <br>

Volání funkce, např:
```javascript
    const lokatorTlac1 = vratLokatorTlacitka(1, page);
```

znamená, že sestaví xpath, dle indexu, vytvoří lokátor a ten následně vrátí

Na konzoli, pak vypisuje xPath jednotlivých tlačítek:
```cmd
xPath tlacitka 1 je :
xpath=//html/body/div/div/div/div/div/div/div/div[1]/div[2]/div[2]/button

xPath tlacitka 2 je :
xpath=//html/body/div/div/div/div/div/div/div/div[2]/div[2]/div[2]/button

xPath tlacitka 3 je :
xpath=//html/body/div/div/div/div/div/div/div/div[3]/div[2]/div[2]/button

xPath tlacitka 4 je :
xpath=//html/body/div/div/div/div/div/div/div/div[4]/div[2]/div[2]/button

xPath tlacitka 5 je :
xpath=//html/body/div/div/div/div/div/div/div/div[5]/div[2]/div[2]/button

xPath tlacitka 6 je :
xpath=//html/body/div/div/div/div/div/div/div/div[6]/div[2]/div[2]/button
```

Ty se sestavují a vypisují ve funkci:
```javascript
    //vati lokator tlacitka (a soucasne vypise xpath do konzole)
    function vratLokatorTlacitka(indexTlacitka, page){

        //zjisti x path a vypise ji
        const xpathTlacitka = vratXpathTlacitka(indexTlacitka);

        //vypise xpath do konzole
        console.log("\nxPath tlacitka " + indexTlacitka + " je :\n" + xpathTlacitka)

        const lokatorTlac1 = page.locator(xpathTlacitka);
        
        return(lokatorTlac1);

    }
```

Klikne na jednotlivá tlačítka dané lokátory, např:
```javascript
    await lokatorTlac1.click();
```

Druhým kliknutím na jednotlivá tlačítka dané lokátory, by měl objednávyk odebrat:
```javascript
    await lokatorTlac1.click();
```

Negativní existenci lokátoru zjistí následujícím způsobem:
```javascript
   await expect(lokatorKosik).toHaveCount(0);
```

Přičemž lokátor košíku je dán její xPath:
```javascript
    const pathKosik = 'html/body/div/div/div/header/div[1]/div[3]/a/span'
```

Jedná se tedy ale o lokátor neexistující


```javascript
    const pathKosik = 'html/body/div/div/div/header/div[1]/div[3]/a/span'
```
Což by mělo odpovídat umístění zde:
![lokKosik](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/lokKosik.png)

