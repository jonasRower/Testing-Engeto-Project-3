import { test, expect } from '@playwright/test';

// prihlasim se a spoctu pocet tlacitek
test.only('prihlas se a spocti pocet tlacitek', async ({ page }) => {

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


//kliknu na vsechna tlacitka "Add to cart" a overim pocet oobjednavek
test.only('spocti pocet objednavek', async ({ page }) => {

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
    


    const pathKosik = 'html/body/div/div/div/header/div[1]/div[3]/a/span'
    const xpathKosik = doplnXPath(pathKosik);
    const lokatorKosik = page.locator(xpathKosik);

    await expect(lokatorKosik).toHaveText('6');
    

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


//kliknu na vsechna tlacitka "Add to cart" a pak na ně kliknu znovu, čímž je odeberu. V košíku by tedy neměla být žádná objednavka.
test.only('neexistujici objednavka', async ({ page }) => {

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
    

   // await page.locator('article:has-text("Add to cart")').click();

    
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


//spocitam pocet tlacitek remove / nebo Add to Cart
test.only('spocti pocet tlacitek "Add to cart" a "Remove"', async ({ page }) => {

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


test.only('Nazvy polozek A - Z', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const username = page.locator('#user-name');
    const password = page.locator('#password');
    const loginbutton = page.locator('#login-button');

    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginbutton.click();


    await page.waitForTimeout(3000);

    const itemname = await page.locator(".inventory_item_name").allTextContents(); 
    const sortedNames = zkopirujPole(itemname).sort();

    
    // testuje shodu poli polozek s polozkami serazenymi abecedne
    await expect(itemname).toEqual(sortedNames);

    //zkopiruje pole
    function zkopirujPole(poleOrig){

        var poleStr = JSON.stringify(poleOrig);
        var poleNew = JSON.parse(poleStr);

        return(poleNew);

    }

});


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


test.only('Sestupne podle ceny', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const username = page.locator('#user-name');
    const password = page.locator('#password');
    const loginbutton = page.locator('#login-button');

    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginbutton.click();

    
    await page.selectOption(".product_sort_container", {value : 'hilo'})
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
        poleBezDolaru.sort(function(a, b){return b-a});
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
