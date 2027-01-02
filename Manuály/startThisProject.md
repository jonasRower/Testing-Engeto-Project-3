
## Spuštění tohoto projektu - manuálně

Do vytvořené složky v PC klonujeme projekt pomocí cmd

```cmd
  git clone https://github.com/jonasRower/Testing-Engeto-Project-3.git
```

V cmd vstoupíme do dané složky s testy
```cmd
  cd Testing-Engeto-Project-3\Playwright_javascript\tests
```

A můžeme spustit např. test:
```cmd
  npx playwright test prihlasASpoctiPocetTlacitek.spec.js
```

### Pokud se start testu nezdařil:

Může nastat situace, kdy cmd vrací:

```cmd
  node:internal/modules/cjs/loader:1051
  throw err;
  ^
  
  Error: Cannot find module 'C:\Users\jonas\node_modules\playwright\cli.js'
      at Module._resolveFilename (node:internal/modules/cjs/loader:1048:15)
      at Module._load (node:internal/modules/cjs/loader:901:27)
      at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:83:12)
      at node:internal/main/run_main_module:23:47 {
    code: 'MODULE_NOT_FOUND',
    requireStack: []
  }
  
  Node.js v20.9.0
```

V tom případě je potřeba updatnout projekt. Před samotným příkazem je potřeba vyskočit do nadřazené složky. Zapsat tedy do cmd příkazy:
```cmd
  cd ..
  npm init playwright@latest
```

Při instalaci samozřejmě nastavíme Javascript
```cmd
  Do you want to use TypeScript or JavaScript? · JavaScript
```

Pak by již první test měl by být spustitelný
```cmd
  npx playwright test prihlasASpoctiPocetTlacitek.spec.js
```



