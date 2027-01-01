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