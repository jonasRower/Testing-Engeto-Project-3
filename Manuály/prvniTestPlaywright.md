# Playwright - Javascript

## Spuštění prvního testu

Vygenerujeme a spustíme první test.<br>


Je potřeba mít nainstalované prostředí nodeJs, můžeme postupovat dle stránek níže: <br>
https://nodejs.org/en/download 
<br><br>
Níže zapisujeme příkazy do cmd:<br><br>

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

nodeJs vygeneroval projekt: <br>

<details>

<summary>Generovaný projekt</summary>

Strukturu můžeme ověřit příkazem v cmd:  <br>
```cmd
  tree
```

Cmd vrací:

```cmd
C:
├───node_modules
│   ├───.bin
│   ├───@playwright
│   │   └───test
│   ├───@types
│   │   └───node
│   │       ├───assert
│   │       ├───dns
│   │       ├───fs
│   │       ├───inspector
│   │       ├───path
│   │       ├───readline
│   │       ├───stream
│   │       ├───test
│   │       ├───timers
│   │       ├───ts5.6
│   │       │   └───compatibility
│   │       ├───ts5.7
│   │       │   └───compatibility
│   │       ├───util
│   │       ├───web-globals
│   │       └───zlib
│   ├───playwright
│   │   ├───lib
│   │   │   ├───agents
│   │   │   ├───cli
│   │   │   ├───common
│   │   │   ├───loader
│   │   │   ├───matchers
│   │   │   ├───mcp
│   │   │   │   └───test
│   │   │   ├───runner
│   │   │   ├───transform
│   │   │   └───worker
│   │   └───types
│   ├───playwright-core
│   │   ├───bin
│   │   ├───lib
│   │   │   ├───entry
│   │   │   ├───server
│   │   │   │   ├───chromium
│   │   │   │   └───electron
│   │   │   ├───tools
│   │   │   │   ├───cli-client
│   │   │   │   ├───dashboard
│   │   │   │   ├───skills
│   │   │   │   │   ├───playwright-cli
│   │   │   │   │   │   └───references
│   │   │   │   │   ├───playwright-component-testing
│   │   │   │   │   │   ├───references
│   │   │   │   │   │   └───templates
│   │   │   │   │   │       ├───react
│   │   │   │   │   │       └───vue
│   │   │   │   │   └───playwright-trace
│   │   │   │   └───utils
│   │   │   └───vite
│   │   │       ├───dashboard
│   │   │       │   └───assets
│   │   │       ├───htmlReport
│   │   │       ├───recorder
│   │   │       │   └───assets
│   │   │       └───traceViewer
│   │   │           └───assets
│   │   └───types
│   └───undici-types
├───test-results
└───tests
    └───example.spec.js
```

</details>
<br>

Vstoupíme do generované složky tests
```cmd
cd tests
```

Kde nalezneme generovaný test, který následně spustíme: <br>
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
