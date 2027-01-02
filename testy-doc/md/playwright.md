
# Testovací scénáře

## Testovací rozhraní: <br>
Playwright - Javascript
<br><br>

## Stránky: <br>
https://www.saucedemo.com
<br><br>

## Scénáře:
| Název testu     | Popis testu  | Odkaz doc  | Testovací skript  |
| -------- | ------- | --------  |:--------:|  
| Přihlášení + počet tlač. | Přihlášení na stránku a testování správného počtu tlačítek 'Add to cart'. | [Přihlášení](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/md/prihlaseni.md) | [skript](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/Playwright_javascript/tests/prihlasASpoctiPocetTlacitek.spec.js) |
| Spočti počet objednávek. | Přihlášení na stránku a testování správného počtu objednávek v košíku. | [Počet objednávek](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/md/pocetObjednavek.md) |  [skript](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/Playwright_javascript/tests/spoctiPocetObjednavek.spec.js) |
| Neexistující počet objednávek. | Přihlášení na stránku, přidání a odebrání počtu objednávek. Následně testuji, zda v košíku není žádná objednávka. | [Odeber objednávky](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/md/odeberObjednavky.md) | [skript](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/Playwright_javascript/tests/odeberObjednavky.spec.js) |
| Testuje počet tlačítek 'Add to cart' a 'Remove'. | Přihlášení na stránku, přidání 3 objednávek a odebrání 1. Testuji počet tlačítek 'Add to cart' a 'Remove'. | [Počet 'Add to cart' a 'Remove'](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/md/pocetTlacRemoveAdd.md) | [skript](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/Playwright_javascript/tests/pocetTlacRemoveAdd.spec.js) |
| Položky řazeny dle názvu, vzestupně. | Po přihlášení kliknu na "Name (A to Z) a testuji pořadí položek - vzestupně. | [Name(A to Z)](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/md/seznamPolozekAtoZ.md) | [skript](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/Playwright_javascript/tests/seznamPolozekAtoZ.spec.js) |
| Položky řazeny dle názvu, sestupně. | Po přihlášení kliknu na "Name (Z to A) a testuji pořadí položek - sestupně. | [Name(Z to A)](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/md/seznamPolozekZtoA.md) | [skript](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/Playwright_javascript/tests/seznamPolozekZtoA.spec.js) |
| Ceny položek řazeny, vzestupně. | Po přihlášení kliknu na "Price (low to high) a testuji pořadí položek dle ceny - vzestupně. | [Price(low to high)](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/md/cenaVzestupne.md) | [skript](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/Playwright_javascript/tests/cenaVzestupne.spec.js) |
| Ceny položek řazeny, sestupně. | Po přihlášení kliknu na "Price (high to low) a testuji pořadí položek dle ceny - sestupně. | [Price(high to low)](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/testy-doc/md/cenaSestupne.md) | [skript](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/Playwright_javascript/tests/cenaSestupne.spec.js) |

<br><br>
V [souboru zde](https://github.com/jonasRower/Testing-Engeto-Project-3/blob/main/Playwright_javascript/tests/all_Tests.spec.js) jsou zkopirovány všechny testy, tak aby se dali testy spustit jedním příkazem.
```cmd
    npx playwright test prihlasASpoctiPocetTlacitek.spec.js
```


