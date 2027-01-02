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


