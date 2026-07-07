# 🧪 Web Test Otomasyonu — 4 Araçla Öğrenme Yolculuğum

Bu repo **bitmiş bir ürünü** değil, web test otomasyonunu öğrenirken **adım adım izlediğim yolu** gösterir. Aynı e-ticaret akışlarını (giriş → sepet → ödeme) **dört farklı araçla** test ettim; her araçta önce temeli attım, sonra kolaydan zora iki proje geliştirdim.

> **Amacım:** "Aynı işi 4 farklı araçla nasıl yaparım?" sorusunu yanıtlarken, bir aracın sözdizimini değil **test otomasyonu düşünme biçimini** öğrenmek. Araç değişse de üç kavram sabit kalıyor: **Locator** (element bulma), **Assertion** (doğrulama), **Page Object** (kodun düzeni).

---

## 📈 İzlediğim gelişim merdiveni

Araçları kolaydan zora sıraladım; her birinde **temel → kolay proje → orta proje** diye ilerledim.

| # | Araç | 🟢 Kolay proje (SauceDemo) | 🟡 Orta proje (gerçek-dünya sitesi) | Durum |
|---|------|----------------------------|--------------------------------------|-------|
| 1 | **Robot Framework** | Ürün sıralama doğrulama | the-internet: form auth, dosya yükleme, dinamik bekleme, iframe | ✅ 12 test |
| 2 | **Cypress** | Fixture ile data-driven login | API testi (`cy.request`) + ağ yakalama (`cy.intercept`) | ✅ 13 test |
| 3 | **Playwright** | Sıralama/filtre (2 tarayıcı) | demoqa: dialog, iframe, sürükle-bırak, tablo | ✅ 28 test |
| 4 | **Katalon Studio** | Logout + sıralama | demoqa büyük form + Custom Keyword + CSV data-driven | 📝 kod hazır (IDE'de koşulur) |

**Doğrulama:** İlk 3 aracın 6 projesi de gerçek sitelerde **headless koşuldu ve toplam 53 test geçti**. Katalon masaüstü uygulaması olduğu için kod/veri hazır, koşum IDE'de yapılır.

---

## 🎯 Öğrenme felsefem: neden iki farklı site?

| Seviye | Site | Neden |
|--------|------|-------|
| **Kolay** | [saucedemo.com](https://www.saucedemo.com) | Kararlı, otomasyona uygun zemin. Temelleri (locator, assertion, POM) sabit bir yerde öğrendim ve 4 aracı birebir kıyasladım. |
| **Orta** | [the-internet](https://the-internet.herokuapp.com), [demoqa](https://demoqa.com), [jsonplaceholder](https://jsonplaceholder.typicode.com) | SauceDemo bilinçli olarak basit. iframe, dosya yükleme, sürükle-bırak, tablo, gerçek API gibi **gerçek-dünya senaryolarını** ancak bu sitelerde öğrenebildim. |

---

## 🧭 Her araçta izlediğim 3 adım

1. **Temel giriş** — login akışını yazıp aracın iskeletini (config, ilk test, ilk Page Object) kurdum.
2. **Kolay proje** — SauceDemo üzerinde yeni bir senaryo (sıralama/data-driven) ile bir kavramı derinleştirdim.
3. **Orta proje** — başka bir sitede, SauceDemo'nun öğretemediği zor senaryoları çözdüm (ve gerçek hatalarla boğuştum — bkz. araç README'lerindeki "Öğrendiklerim").

Her aracın kendi README'sinde bu üç adım ve **o adımda ne öğrendiğim** ayrı ayrı anlatılıyor.

---

## 📂 Repo yapısı

```
test-auto/
├── README.md                 # (bu dosya) genel giriş + gelişim haritası
├── EGITIM-REHBERI.md         # ayrıntılı çalışma metni: her konu nerede, ne işe yarar
├── 01-robot-framework/       # Python · keyword-driven · Selenium
├── 02-cypress/               # TypeScript · E2E · API + network
├── 03-playwright/            # TypeScript · cross-browser (Chromium+Firefox)
└── 04-katalon/               # Low-code masaüstü (referans kod + adım-adım rehber)
```

Detaylı öğrenme metni için: **[EGITIM-REHBERI.md](EGITIM-REHBERI.md)** — her aracın ne olduğu, nerede kullanıldığı ve konu konu ne öğrenilmesi gerektiği.

---

## ▶️ Hızlı başlangıç

```bash
# 1) Robot Framework
cd 01-robot-framework && python -m venv venv && ./venv/Scripts/Activate.ps1
pip install -r requirements.txt
robot --outputdir results --variable BROWSER:headlesschrome tests/sorting.robot tests/theinternet.robot

# 2) Cypress
cd 02-cypress && npm install && npm test

# 3) Playwright
cd 03-playwright && npm install && npx playwright install && npm test

# 4) Katalon → 04-katalon/PROJELER.md içindeki adımları Katalon Studio'da izle
```

---

## 🧠 Araç-bağımsız kazandığım beceriler

| Beceri | Nerede gösterdim |
|--------|------------------|
| Page Object Model | 4 aracın hepsinde |
| Web-first / auto-wait assertion (sabit `sleep` yok) | Robot, Cypress, Playwright |
| Data-driven test (tek şablon, çok veri) | Robot (`Test Template`), Cypress (fixture), Katalon (CSV) |
| Cross-browser koşum | Playwright (Chromium + Firefox) |
| API testi + ağ yakalama/sahteleme | Cypress (`cy.request`, `cy.intercept`) |
| Zor UI: iframe, dosya yükleme, sürükle-bırak, tablo | Robot (the-internet), Playwright (demoqa) |
| Gerçek hata teşhisi (locator kayması, jQuery-UI drag, reklam katmanı) | Playwright demoqa projesi |

---

## 📝 Notlar (dürüstçe)

- `01-robot-framework/tests/data_driven_login.robot` **bilerek yarım** bırakıldı — içindeki TODO'lar benim çözdüğüm bir alıştırma; öğrenme sürecinin bir parçası olarak repoda duruyor.
- **Katalon** projeleri koda dökülü ama masaüstü/lisans nedeniyle koşumu IDE'de yapılır; `04-katalon/PROJELER.md` her adımı (Object Repository, veri bağlama, çalıştırma) anlatır.
