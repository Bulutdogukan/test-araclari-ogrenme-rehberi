# 02 — Cypress ile Web Test Otomasyonu

**Cypress + TypeScript** ile E2E testleri. Öğrenme merdiveninin **ikinci basamağı**: JavaScript dünyasının en popüler araçlarından biriyle Page Object, custom command, fixture, API testi ve ağ yakalamayı öğrendim.

![Cypress Test Raporu](docs/report-screenshot.png)

## 🧭 İzlediğim 3 adım

| Adım | Ne yaptım | Nerede | Ne öğrendim |
|------|-----------|--------|-------------|
| **1. Temel** | Login + sepet akışı | SauceDemo · `login.cy.ts`, `cart.cy.ts` | POM, custom command (`cy.login`), web-first assertion, raporlama |
| **2. 🟢 Kolay proje** | Fixture'dan data-driven login | SauceDemo · `login_ddt.cy.ts` | `cy.fixture`, tek akış + çok veri, pozitif/negatif ayrımı |
| **3. 🟡 Orta proje** | API testi + ağ katmanı | jsonplaceholder + demoqa · `api.cy.ts`, `network.cy.ts` | `cy.request` (CRUD), `cy.intercept` (spy + stub) |

## Test Kapsamı (13 test, hepsi geçiyor ✅)

**Temel**
| # | Test | Dosya |
|---|------|-------|
| 1 | Geçerli kullanıcı ürünler sayfasına yönlendirilir | `login.cy.ts` |
| 2 | Kilitli kullanıcı hata mesajı görür (negatif) | `login.cy.ts` |
| 3 | Sepete ürün eklenince rozet güncellenir | `cart.cy.ts` |
| 4 | Sepete eklenen ürün sepet sayfasında görünür | `cart.cy.ts` |

**🟢 Kolay — data-driven login (`login_ddt.cy.ts`)**
| # | Test |
|---|------|
| 5 | Geçerli kullanıcıların hepsi ürünler sayfasına ulaşır (fixture) |
| 6 | Geçersiz kullanıcıların her biri doğru hata mesajını görür (fixture) |

**🟡 Orta — API + ağ (`api.cy.ts`, `network.cy.ts`)**
| # | Test | Kavram |
|---|------|--------|
| 7–11 | GET/POST/PUT/DELETE (jsonplaceholder) | `cy.request` ile UI'sız API testi |
| 12 | Kitap listesi API çağrısı 200 döner (demoqa) | `cy.intercept` **spy** |
| 13 | Sahte kitap listesi UI'da gösterilir (demoqa) | `cy.intercept` **stub** |

## Mimari

```
02-cypress/
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.ts        # Adım 1: temel
│   │   ├── cart.cy.ts         # Adım 1: temel
│   │   ├── login_ddt.cy.ts    # Adım 2: kolay (fixture data-driven)
│   │   ├── api.cy.ts          # Adım 3: orta (cy.request)
│   │   └── network.cy.ts      # Adım 3: orta (cy.intercept)
│   ├── pages/                 # Page Object'ler (locator + eylem)
│   ├── support/
│   │   └── commands.ts        # cy.login() custom command
│   ├── fixtures/
│   │   ├── users.json
│   │   └── login-data.json    # data-driven veri (valid/invalid)
│   └── reports/               # HTML rapor (gitignore)
├── cypress.config.ts
└── package.json
```

## Kurulum ve Çalıştırma

```powershell
npm install
npm test                  # Tüm testleri headless koş (rapor üretir)
npm run cypress:open      # İnteraktif Test Runner'ı aç (canlı izle)

# Tek dosya
npx cypress run --spec "cypress/e2e/api.cy.ts"
```

Rapor: koşum sonrası `cypress/reports/index.html`.

## Öğrendiklerim / Notlar

- **Page Object + custom command:** Locator'lar `pages/` altında; tekrar eden login `cy.login()` ile tek satıra indi.
- **Web-first assertions:** `.should()` otomatik retry yapar; `cy.wait(ms)` kullanılmadı.
- **Data-driven (kolay proje):** Veriyi `fixtures/login-data.json`'a taşıdım; Cypress boş string'e `.type()` atamadığı için boş-kullanıcı senaryosunu koşullu ele aldım.
- **API testi (orta proje):** `cy.request` ile tarayıcı açmadan CRUD test ettim — SauceDemo'da hiç yapamadığım bir şey.
- **Ağ yakalama (orta proje):** `cy.intercept` ile gerçek çağrıyı **gözetledim** (spy), sonra **sahte yanıt** (stub) döndürüp backend'i bozmadan UI'ı test ettim.
- **Kurulum notu:** TypeScript 6 eski `moduleResolution: "node"` ile hata verdi; `tsconfig.json` modern `"bundler"` çözümlemesine güncellendi.
- **demoqa dersi:** Reklamların fırlattığı uygulama hataları testi düşürmesin diye `Cypress.on('uncaught:exception', () => false)` eklendi.
