# Playwright - Javascript

## Spuštění prvního testu

Vygenerujeme a spustíme první test.<br>
Zapisujeme příkazy do cmd:<br>

Je potřeba mít nainstalované prostředí nodeJs, můžeme postupovat dle stránek níže: <br>
https://nodejs.org/en/download 
<br><br>

Po instalaci ověříme verzi nodeJs: <br>
```cmd
node --version
```

Vstoupíme do složky, kde je projekt: <br>
```cmd
cd sauceDemo
```

Instalujeme framework v dané složce: <br>
```cmd
npm init playwright@latest
```

první test spustíme: <br>
```cmd
npx playwright test example.spec.js
```

Cmd vrací:
```cmd
Running 2 tests using 1 worker

  ok 1 example.spec.js:4:1 › has title (3.6s)
  ok 2 example.spec.js:11:1 › get started link (601ms)

  2 passed (6.2s)
```
