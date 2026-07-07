# 03 — Playwright ile Web Test Otomasyonu

**Playwright + TypeScript** ile **iki tarayıcıda** (Chromium + Firefox) koşan E2E testleri. Öğrenme merdiveninin **üçüncü basamağı**: günümüzün sektör standardıyla cross-browser koşum, uçtan uca akış ve zor UI senaryolarını öğrendim.

![Playwright Test Raporu](docs/report-screenshot.png)

## 🧭 İzlediğim 3 adım

| Adım | Ne yaptım | Nerede | Ne öğrendim |
|------|-----------|--------|-------------|
| **1. Temel** | Login + sepet + uçtan uca checkout | SauceDemo · `login/cart/checkout.spec.ts` | POM sınıfları, `getByRole`/`getByPlaceholder`, auto-wait, cross-browser |
| **2. 🟢 Kolay proje** | Sıralama/filtre doğrulama | SauceDemo · `sorting.spec.ts` | `selectOption`, `allTextContents`, dizi karşılaştırma |
| **3. 🟡 Orta proje** | Zengin UI: dialog, iframe, sürükle-bırak, tablo | demoqa · `demoqa.spec.ts` | `page.on('dialog')`, `frameLocator`, `dragTo`, gerçek hata teşhisi |

Her senaryo Chromium ve Firefox'ta ayrı koşar → **14 senaryo × 2 tarayıcı = 28 test**.

## Test Kapsamı (28 test, hepsi geçiyor ✅)

**Temel**
| # | Test | Dosya |
|---|------|-------|
| 1 | Geçerli kullanıcı ürünler sayfasına yönlendirilir | `login.spec.ts` |
| 2 | Kilitli kullanıcı hata mesajı görür (negatif) | `login.spec.ts` |
| 3–4 | Sepet rozet güncellemeleri | `cart.spec.ts` |
| 5 | Satın alma akışı uçtan uca tamamlanır | `checkout.spec.ts` |

**🟢 Kolay — sıralama/filtre (`sorting.spec.ts`)**
| # | Test |
|---|------|
| 6–9 | İsim A-Z / Z-A, fiyat düşük→yüksek / yüksek→düşük |

**🟡 Orta — demoqa zengin UI (`demoqa.spec.ts`)**
| # | Test | Kavram |
|---|------|--------|
| 10 | Confirm dialog kabul edilince sonuç güncellenir | `page.on('dialog')` |
| 11 | Prompt dialog metin girilince sonuç güncellenir | dialog + metin |
| 12 | iframe içeriği okunur | `frameLocator` |
| 13 | Sürükle-bırak çalışır | mouse ile jQuery-UI drag |
| 14 | Web tablosunda arama filtresi çalışır | tablo doğrulama |

## Mimari

```
03-playwright/
├── tests/
│   ├── login.spec.ts          # Adım 1: temel
│   ├── cart.spec.ts           # Adım 1: temel
│   ├── checkout.spec.ts       # Adım 1: temel (uçtan uca)
│   ├── sorting.spec.ts        # Adım 2: kolay proje
│   └── demoqa.spec.ts         # Adım 3: orta proje
├── pages/
│   ├── LoginPage.ts / InventoryPage.ts / CheckoutPage.ts
│   └── DemoqaPage.ts          # demoqa widget'ları
├── playwright.config.ts       # projects (chromium/firefox), reporter, trace
├── playwright-report/         # HTML rapor (gitignore)
└── package.json
```

## Kurulum ve Çalıştırma

```powershell
npm install
npx playwright install        # tarayıcı motorlarını indirir (ilk kurulumda)

npm test                      # Tüm testleri iki tarayıcıda koş
npm run test:headed           # Tarayıcıyı görerek
npm run report                # HTML raporu aç

npx playwright test demoqa.spec.ts   # tek dosya
```

## Öğrendiklerim / Notlar

- **Cross-browser:** `projects` ile aynı testler tek komutla Chromium + Firefox'ta koşar.
- **Kullanıcı odaklı locator:** `getByPlaceholder`, `getByRole` — kullanıcının gördüğü şekilde element seçimi.
- **Auto-wait + web-first assertion:** `expect(locator).toHaveText(...)` polling yapar; hiç `waitForTimeout` yazmadım (demoqa reklam gecikmesi hariç — aşağıda).
- **Uçtan uca akış:** login → sepet → bilgi formu → özet → "Thank you for your order!" doğrulaması.
- **Orta projede çözdüğüm gerçek hatalar (en öğretici kısım):**
  - **Tablo:** demoqa artık eski `.rt-*` sınıflarını değil gerçek `<table>` kullanıyordu → selektörü düzelttim.
  - **Sürükle-bırak:** Sekme başına ikişer `#draggable/#droppable` vardı → `:visible` ile daralttım; jQuery-UI tek fare hamlesini yok sayıyordu → başlangıç "kıpırtı"sı + adımlı hareket ekledim.
  - **Reklam katmanı:** Reklamlar geç yüklenip layout'u kaydırıyor, `boundingBox` bayatlıyordu → sabit banner'ı kaldırıp yerleşmeyi bekledim. **Kök nedeni tahminle değil, ampirik deneyle buldum.**
