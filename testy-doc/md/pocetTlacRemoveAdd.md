
# Test scénář

<br><br>
## Název testu: <br>
Přihlásí se a klikne na všechny tlačítka 'Add to cart' a otestuje, zda se shoduje s počtem objednávek v košíku.

<br><br>
## Spuštění testu: <br>
Ve složce 'tests', daného projektu, napsat do cmd:
```cmd
    npx playwright test spoctiPocetObjednavek.spec.js
```

<br><br>
## Script testu: <br>

```javascript

import { test, expect } from '@playwright/test';

//spocitam pocet tlacitek remove / nebo Add to Cart
test('spocti pocet tlacitek "Add to cart" a "Remove"', async ({ page }) => {

    //nacte stranku
    await page.goto('https://www.saucedemo.com/');

    //vyhleda lokatory pro jmeno uzivatele, heslo, a submit-tlacitko
    const username = page.locator('#user-name');
    const password = page.locator('#password');
    const loginbutton = page.locator('#login-button');

    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginbutton.click();


    //zjisti indexy tlacitek na zaklade random funkce
    //tzn. bude klikat sice na stejny pocet tlacitek, ale pri kazdem spusteni testu, na tlacitka jina
    //tim se zabezpeci, ze budou testovana jednotliva tlacitka promenlive
    const indTlac1 = vratIndexTlacNaZakladeRandomFunkce(0);
    const indTlac2 = vratIndexTlacNaZakladeRandomFunkce(indTlac1);
    const indTlac3 = vratIndexTlacNaZakladeRandomFunkce(indTlac2);

    
    // vrati lokatory vsech tlacitek (uvnitr funkce se vypisuje xpath do konzole)
    const lokatorTlac1 = vratLokatorTlacitka(indTlac1, page);

    console.log("\n toto tlacitko(nize), pridava a pak jeste odebira.");
    const lokatorTlac2 = vratLokatorTlacitka(indTlac2, page);
    const lokatorTlac3 = vratLokatorTlacitka(indTlac3, page);

    
    //klikne na jednotliva tlacitka
    await lokatorTlac1.click();
    await lokatorTlac2.click();
    await lokatorTlac3.click();

    // klikne na tlacitko znovu, cimz ho odebere
    await lokatorTlac2.click();


    //zjisti lokator dle nazvu tlacitka
    const lokatorAddToCart = page.getByRole('button').filter({ hasText:'Add to cart'});
    const lokatorRemove = page.getByRole('button').filter({ hasText:'Remove'});

    const pocetAddToCartExp = 4;
    const pocetRemove = 2


    // testuje pocet tlacitek s jednotlivymi napisy
    await expect(lokatorAddToCart).toHaveCount(pocetAddToCartExp);
    await expect(lokatorRemove).toHaveCount(pocetRemove);

    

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


    function vratIndexTlacNaZakladeRandomFunkce(indOrig){

        var nahodneBoolean = vratRandomBoolean();
        if(nahodneBoolean == true){
            var indNew = indOrig + 2
        }
        else{
             var indNew = indOrig + 1
        }

        return(indNew);

    }


    function vratRandomBoolean(){

        var nahodneCislo = Math.random();
        var nahodneBoolean = false;

        if(nahodneCislo > 0.5){
            nahodneBoolean = true;
        }

        return(nahodneBoolean);

    }

});

```
<br><br>
## Popis testu: <br>

1. <a name="1"></a>Přihlásí se na stránky: https://www.saucedemo.com/
2. <a name="2"></a>Jako "Username" vyplní "standard_user"
3. <a name="3"></a>Jako "Password" vyplní "secret_sauce"
4. <a name="4"></a>Po přihlášení klikne na všechny tlačítka 'Add to cart'
5. <a name="5"></a>Testuje, zda ikona košíku obsahuje číslo 6

<br><br>
## Očekávaný výsledek testu: <br>

Ikona košíku musí obsahovat číslo 6

```javascript
    await expect(lokatorKosik).toHaveText('6');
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

Testuje text na lokátoru košíku, který by měl obsahovat text '6'
```javascript
   await expect(lokatorKosik).toHaveText('6');
```

Přičemž lokátor košíku je dán její xPath:
```javascript
    const pathKosik = 'html/body/div/div/div/header/div[1]/div[3]/a/span'
```
Což by mělo odpovídat umístění zde:
![lokKosik](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/lokKosik.png)
