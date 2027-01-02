
# Test scénář

<br><br>
## Název testu: <br>
Testuje počet tlačítek 'Add to cart' a 'Remove'.

<br><br>
## Popis testu: <br>
Přihlášení na stránku, přidání 3 objednávek a odebrání 1. Testuji počet tlačítek 'Add to cart' a 'Remove'.

<br><br>
## Spuštění testu: <br>
Ve složce 'tests', daného projektu, napsat do cmd:
```cmd
    npx playwright test pocetTlacRemoveAdd.spec.js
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
4. <a name="4"></a>Po přihlášení klikne na 3 tlačítka 'Add to cart'
5. <a name="5"></a>Pak klikne ještě na jedno tlačítko znovu, čímž ho odklikne.
6. <a name="6"></a>Očekávám že bude počet tlačítek s nápisem 'Add to cart' rovno 4 a s nápisem 'Remove', ty budou 2.

<br><br>
## Očekávaný výsledek testu: <br>

Filtruje tlačítka s názvy 'Add to cart' a 'Remove', pomocí:

```javascript
    const lokatorAddToCart = page.getByRole('button').filter({ hasText:'Add to cart'});
    const lokatorRemove = page.getByRole('button').filter({ hasText:'Remove'});
```

Počty tlačítek by měly být:
```javascript
    // testuje pocet tlacitek s jednotlivymi napisy
    await expect(lokatorAddToCart).toHaveCount(4);
    await expect(lokatorRemove).toHaveCount(2);
```

<br><br>
## Popis testu - GUI: <br>

- Bod [1.-3.](#1) - Stránky https://www.saucedemo.com, kde se přihlašuje:<br><br>
![saucedemo](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/swagLabs.png)

- Bod [4.](#4) - Klikne na 3 tlačítka 'Add to cart':<br><br>
![butt](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/3.png)

- Bod [5.](#5) - Odklikne jedno tlačítko:<br><br>
![pocObj](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/odklik.png)

- Bod 6 - Testuji počet tlačítek:<br>'Add to cart' - 4x<br>'Remove' - 2x<br><br>
![42](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/png/4_2.png)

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

toto tlacitko(nize), pridava a pak jeste odebira.

xPath tlacitka 3 je :
xpath=//html/body/div/div/div/div/div/div/div/div[3]/div[2]/div[2]/button

xPath tlacitka 4 je :
xpath=//html/body/div/div/div/div/div/div/div/div[4]/div[2]/div[2]/button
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

Klikne na 3 tlačítka dané lokátory, např:
```javascript
    await lokatorTlac1.click();
    await lokatorTlac2.click();
    await lokatorTlac3.click();  
```

A pak jedno tlačítko ještě jednou, čímž ho odklikne.
```javascript
    await lokatorTlac2.click();
```

Vyfiltruje si lokátory dle názvu tlačítek a otestuje jejich počty
```javascript
    //zjisti lokator dle nazvu tlacitka
    const lokatorAddToCart = page.getByRole('button').filter({ hasText:'Add to cart'});
    const lokatorRemove = page.getByRole('button').filter({ hasText:'Remove'});

    const pocetAddToCartExp = 4;
    const pocetRemove = 2


    // testuje pocet tlacitek s jednotlivymi napisy
    await expect(lokatorAddToCart).toHaveCount(pocetAddToCartExp);
    await expect(lokatorRemove).toHaveCount(pocetRemove);
```

