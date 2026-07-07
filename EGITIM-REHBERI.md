# Test Otomasyonu Çalışma Rehberi — 4 Araç, Sıfırdan Uzmanlığa

Bu klasör (`test-auto/`) dört ayrı web test otomasyon aracını içeriyor. Hepsi **aynı hedef siteyi** ([SauceDemo](https://www.saucedemo.com) — bir demo e-ticaret sitesi) test ediyor. Böylece "aynı işi 4 farklı araçla nasıl yaparım" sorusunun cevabını yan yana görebiliyorsun.

Bu rehber sana şunları verir:
1. Her aracın **ne olduğu, ne işe yaradığı, nerede kullanıldığı**
2. **Ne yapman gerektiği** (kurulum + çalıştırma + öğrenilecek kavramlar)
3. Her araç için **2 proje**: biri **kolay** (ısınma), biri **orta seviye** (portfolyoya değer)

> **Genel çalışma yöntemi:** Önce mevcut klasördeki kodu çalıştır → sonra kolay projeyi yap → sonra orta projeyi yap. Her araçta aynı 3 kavram döner: **Locator (element bulma)**, **Assertion (doğrulama)**, **Page Object (kodun düzeni)**. Araç değişse de bu 3 fikir değişmez; sadece sözdizimi (syntax) değişir.

> **Site stratejisi:** **Kolay (4 proje) → SauceDemo** (kararlı, otomasyona uygun; temel kavramları sabit zeminde öğren ve 4 aracı kıyasla). **Orta (4 proje) → farklı siteler** ([the-internet.herokuapp.com](https://the-internet.herokuapp.com), [demoqa.com](https://demoqa.com), API için [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com)). Sebep: SauceDemo bilinçli olarak basittir; iframe, dosya yükleme, alert, sürükle-bırak, tablo, gerçek API gibi **gerçek-dünya senaryolarını** ancak bu sitelerde öğrenebilirsin. Portfolyon da tek tip görünmez.

---

## Genel Sözlük (4 aracın hepsinde geçer)

| Terim | Ne demek | Günlük dille |
|-------|----------|--------------|
| **Locator / Selector** | Sayfadaki bir elementi (buton, kutu) bulma yolu | "Şu butonu bul" |
| **Assertion** | Bir şeyin doğru olduğunu kanıtlama | "Başlık gerçekten 'Products' mı?" |
| **Page Object Model (POM)** | Her sayfanın locator ve eylemlerini tek dosyada toplama | "Login sayfasıyla ilgili her şey LoginPage'de" |
| **E2E (uçtan uca) test** | Gerçek kullanıcı gibi baştan sona akışı deneme | Giriş → sepet → ödeme → teşekkür ekranı |
| **Fixture / Test verisi** | Testte kullanılan girdi verisi | Kullanıcı adı/şifre listesi |
| **Web-first / Auto-wait** | Element hazır olana kadar aracın otomatik beklemesi | "El ile `bekle 3 saniye` yazma" |
| **Headless** | Tarayıcıyı ekranda göstermeden çalıştırma | CI/sunucuda görünmez koşum |
| **Data-driven test** | Tek test şablonu + çok veri satırı = çok test | 1 şablon, 5 kullanıcı = 5 test |
| **Smoke test** | En kritik "çalışıyor mu" kontrolü | "Bina yanıyor mu?" hızlı bakış |
| **Negatif test** | Yanlış girdide sistem doğru hata veriyor mu | Kilitli kullanıcı giriş yapamamalı |

---

# 1) Robot Framework — `01-robot-framework/`

### Nedir / Ne işe yarar
Python tabanlı, **keyword-driven** (anahtar-kelime güdümlü) bir test çatısı. Testleri neredeyse **düz İngilizce/Türkçe cümlelerle** yazarsın: `Kullanıcı Girişi Yap    standard_user    secret_sauce`. Teknik detay (hangi butona nasıl tıklanır) `resources/` altındaki keyword dosyasında gizlenir. Web testi için `SeleniumLibrary` kullanır.

### Nerede kullanılır
- Test yazanların **hepsi kod bilmediği** ekiplerde (manuel testçiler de okuyabilir/yazabilir).
- **Kabul testleri (acceptance)** ve **regresyon** paketlerinde.
- Sadece web değil; API, mobil, veritabanı, robotik test — kütüphane ekleyerek her şeyi test edebilir. Sektörde bankacılık/telekom gibi büyük kurumlarda yaygın.

### Ne yapman gerekiyor (kurulum + çalıştırma)
```powershell
cd 01-robot-framework
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

robot --outputdir results tests/          # Chrome açılır, görerek koşar
robot --outputdir results --include smoke tests/   # Sadece 'smoke' etiketliler
```
Koşum bitince `results/report.html` (özet) ve `results/log.html` (adım adım) açılır.

### Öğrenmen gereken kavramlar (bu klasörde canlı örnekleri var)
- **`*** Settings ***` / `*** Variables ***` / `*** Keywords ***` / `*** Test Cases ***`** bölümleri.
- **Resource dosyası** = Robot'un Page Object'i. Locator'lar `saucedemo.resource` içinde tek yerde (`${LOGIN_BUTTON}    id:login-button`).
- **`Test Setup` / `Test Teardown`** — her test kendi tarayıcısını açar/kapatır (test bağımsızlığı).
- **Koşullu bekleme** — `Wait Until Element Is Visible`, asla `Sleep` değil.
- **`[Tags]`** ile testleri gruplayıp `--include`/`--exclude` ile seçme.
- **`Test Template`** ile data-driven test (bkz. `data_driven_login.robot` — içinde senin doldurman gereken TODO'lar var, bunları bitir!).

### İlk görev: Yarım kalan dosyayı tamamla
`tests/data_driven_login.robot` içinde `TODO-1` ve `TODO-2` var. Resource dosyasına 3 parametreli (`kullanici, sifre, beklenen`) genel bir keyword yaz, sonra 4+ veri satırı ekle. Bu, data-driven mantığını kavratır.

### 🟢 Kolay Proje — "Ürün Sıralama Doğrulaması"
**Hedef:** SauceDemo'da giriş yaptıktan sonra sağ üstteki sıralama menüsünden (`Name (A to Z)`, `Price (low to high)`) sıralama yap ve doğru sıralandığını doğrula.
- `resources/` dosyasına şu keyword'leri ekle: `Sıralama Seç [Arguments] ${secenek}`, `Ürün İsimleri Alfabetik Sıralı Olmalı`.
- Locator ipucu: sıralama menüsü `[data-test="product-sort-container"]`, ürün adları `.inventory_item_name`.
- İlk fiyata ve son fiyata bakıp "düşükten yükseğe" sıralamayı sayısal olarak doğrula.
- **Öğreteceği:** `Get Web Elements`, liste üzerinde döngü (`FOR`), `Should Be Equal`.

### 🟡 Orta Proje — "Selenium Klasikleri" · Site: `the-internet.herokuapp.com`
**Hedef:** SauceDemo'da hiç olmayan senaryoları tek pakette test et. [the-internet.herokuapp.com](https://the-internet.herokuapp.com) tam da bunun için tasarlanmış bir alıştırma sitesi.
- **Form Authentication** (`/login`): `tomsmith / SuperSecretPassword!` ile gir → başarı mesajı doğrula; yanlış şifre → hata (pozitif + negatif, data-driven `Test Template` ile).
- **Dosya Yükleme** (`/upload`): `Choose File` keyword'ü ile bir dosya yükle → yüklenen dosya adını doğrula.
- **Dinamik Bekleme** (`/dynamic_loading/1` ve `/2`): "Start" tıkla → element **görünene kadar** `Wait Until Element Is Visible` (koşullu bekleme; `Sleep` değil).
- **iframe** (`/iframe` — TinyMCE editörü): `Select Frame` ile içine gir, metin yaz, `Unselect Frame` ile çık — SauceDemo'nun öğretemediği kritik beceri.
- Her sayfa için `resources/` altında ayrı Page Object (resource) dosyası.
- **Öğreteceği:** `Choose File`, `Select Frame`/`Unselect Frame`, koşullu bekleme, çok-sayfa POM, pozitif+negatif data-driven.

---

# 2) Cypress — `02-cypress/`

### Nedir / Ne işe yarar
**JavaScript/TypeScript** dünyasının en popüler E2E test araçlarından biri. Tarayıcının **içinde** çalışır (aynı çalışma zamanında), bu yüzden çok hızlı ve hata ayıklaması kolaydır. Geliştirici dostu bir **Test Runner** arayüzü (`cypress open`) ile testleri canlı adım adım izlersin — "time travel" ile her komutun anındaki DOM'u görürsün.

### Nerede kullanılır
- **Frontend ağırlıklı** (React/Vue/Angular) web projelerinde, çoğunlukla geliştiricilerin kendi yazdığı testlerde.
- **CI/CD pipeline**'larında PR başına otomatik regresyon.
- Component testing (tek bir React bileşenini izole test etme) de yapabilir.

### Ne yapman gerekiyor (kurulum + çalıştırma)
```powershell
cd 02-cypress
npm install
npm test                  # Headless koşar + HTML rapor üretir
npm run cypress:open      # İnteraktif Runner (canlı izle)
```
Rapor: `cypress/reports/index.html`.

### Öğrenmen gereken kavramlar (bu klasörde canlı örnekleri var)
- **Zincirleme komutlar:** `cy.get(...).type(...).click()` — hepsi asenkron ama sırayla akar.
- **Web-first assertion:** `.should('have.text', 'Products')` — otomatik **retry** yapar; `cy.wait(3000)` YASAK.
- **Page Object:** `pages/LoginPage.ts`, `pages/InventoryPage.ts` — locator + eylem.
- **Custom command:** `cy.login(...)` — tekrar eden login tek satıra indi (`support/commands.ts`).
- **Fixture:** `fixtures/users.json` — test verisini koddan ayır.
- **Şifre gizleme:** `.type(pass, { log: false })`.
- **Raporlama:** `cypress-mochawesome-reporter` — grafikli, ekran görüntülü tek HTML.

### 🟢 Kolay Proje — "Fixture'dan Data-Driven Login"
**Hedef:** `users.json`'a birkaç kullanıcı daha ekle (`problem_user`, hatalı şifreli bir kullanıcı) ve `cy.fixture('users')` ile döngüde her birini test et.
- Geçerli kullanıcılar `/inventory.html`'e gitmeli; geçersizler doğru hata mesajını göstermeli.
- Locator/eylemler için mevcut `LoginPage` Page Object'ini kullan (yeni bir şey icat etme, yeniden kullanımı öğren).
- **Öğreteceği:** `cy.fixture`, veri ile döngü, `.each()`, mevcut POM'u yeniden kullanma.

### 🟡 Orta Proje — "API + Ağ Katmanı" · Site: `jsonplaceholder.typicode.com` (+ `demoqa.com`)
**Hedef:** Cypress'in en güçlü ama SauceDemo'da hiç kullanamadığın yanını öğren: **API testi (`cy.request`)** ve **ağ trafiğini yakalama/sahteleme (`cy.intercept`)**.
- **`cy.request` ile CRUD** ([jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com) — çok kararlı, ücretsiz, anahtar gerektirmez): `/posts` üzerinde GET → status 200 ve gövde doğrula; POST/PUT/DELETE → dönen status ve alanları doğrula. **Tarayıcı açmadan, saf API testi.**
- **`cy.intercept` ile spy + stub** ([demoqa.com/books](https://demoqa.com/books) gibi API'den beslenen bir sayfada): kitap listesi çağrısını **yakala** (spy) ve doğru URL'e gittiğini kanıtla; sonra **sahte yanıt** döndürüp (stub) "boş liste" veya "sunucu hatası" durumunda UI'ın ne yaptığını backend'i bozmadan test et.
- **Hız için API'den login:** kullanıcıyı/token'ı `cy.request` ile al, UI'a hazır oturumla gir (login'i her testte tıklama).
- **Öğreteceği:** `cy.request` (API CRUD), `cy.intercept` (spy/stub), API+UI birleşik test, backend'siz hata senaryosu simülasyonu.

---

# 3) Playwright — `03-playwright/`

### Nedir / Ne işe yarar
Microsoft'un modern E2E test aracı; günümüzde **sektör standardı** haline geldi. Tek kod tabanıyla **Chromium + Firefox + WebKit** (3 motor) test eder. **Auto-wait** (her eylemden önce element hazır mı otomatik bekler) ve **Trace Viewer** (hata anının adım adım zaman-yolculuğu kaydı — en iyi debug aracı) en güçlü yanlarıdır.

### Nerede kullanılır
- Modern web uygulamalarının **cross-browser** (çoklu tarayıcı) E2E testinde.
- CI/CD'de paralel, hızlı, kararlı regresyonda.
- Yeni projelerde çoğunlukla **ilk tercih** (Cypress'e göre daha az kırılgan, gerçek çok-sekme/çok-origin senaryolarını destekler).

### Ne yapman gerekiyor (kurulum + çalıştırma)
```powershell
cd 03-playwright
npm install
npx playwright install     # tarayıcı motorlarını indirir (ilk sefer)
npm test                   # Chromium + Firefox'ta koşar
npm run test:headed        # Tarayıcıyı görerek
npm run report             # HTML raporu aç
```

### Öğrenmen gereken kavramlar (bu klasörde canlı örnekleri var)
- **`projects` ile cross-browser:** `playwright.config.ts` içinde chromium+firefox → 5 senaryo × 2 tarayıcı = 10 test.
- **Kullanıcı odaklı locator:** `getByPlaceholder('Username')`, `getByRole('button', { name: 'Login' })` — CSS yerine kullanıcının gördüğü şekilde.
- **Auto-wait + web-first assertion:** `await expect(locator).toHaveText(...)` — polling yapar, `waitForTimeout` yok.
- **Page Object sınıfları:** `LoginPage`, `InventoryPage`, `CheckoutPage` — constructor'da `page` alır, locator'ları tanımlar.
- **`test.beforeEach`** ile ortak kurulum (login).
- **Trace:** `trace: 'on-first-retry'` — hata olunca Trace Viewer ile ne olduğunu izle.

### 🟢 Kolay Proje — "Sıralama ve Filtre Testleri"
**Hedef:** Ürün sıralama menüsünü (Name A-Z, Z-A, Price low-high, high-low) test et; her seçimde listenin gerçekten öyle sıralandığını `expect` ile doğrula.
- Mevcut `InventoryPage`'e `sortBy(option)`, `getProductNames()`, `getProductPrices()` metotları ekle.
- JS ile listeyi kopyala, `sort` et, sayfadan gelenle karşılaştır → gerçekten sıralı mı?
- **Öğreteceği:** `locator.allTextContents()`, dizi karşılaştırma, parametrik test (`for` döngüsüyle 4 seçenek).

### 🟡 Orta Proje — "Zengin UI: Dialog, iframe, Sürükle-Bırak, Tablo" · Site: `demoqa.com`
**Hedef:** SauceDemo'da hiç bulunmayan modern widget'ları Playwright'ın kullanıcı-odaklı locator'ları ve auto-wait'i ile test et. [demoqa.com](https://demoqa.com) bunlarla dolu.
- **Alert/Dialog** (`/alerts`): JS `alert`/`confirm`/`prompt` kutularını `page.on('dialog', ...)` ile yakala ve yönet (kabul/ret/metin gir).
- **iframe** (`/frames`, `/nestedframes`): `page.frameLocator(...)` ile iframe içindeki metni doğrula.
- **Sürükle-Bırak** (`/droppable`): `locator.dragTo(target)` ile bırak → "Dropped!" doğrula.
- **Web Tablosu** (`/webtables`): satır ekle, ara, sil; tablo hücrelerini `getByRole`/satır locator'ı ile doğrula.
- Locator'ları `getByRole`/`getByLabel` ile kullanıcı gözünden seç; hepsini `pages/` altında Page Object'e topla.
- **(Opsiyonel ileri)** demoqa Book Store login'inde `storageState` ile oturumu diske kaydedip testleri hazır oturumla başlat.
- **Öğreteceği:** dialog yönetimi, `frameLocator`, `dragTo`, tablo testleri, çok-widget POM, (opsiyonel) `storageState`.

---

# 4) Katalon Studio — `04-katalon/`

### Nedir / Ne işe yarar
**Low-code / kodsuza yakın** bir masaüstü test otomasyon uygulaması. Selenium'u ve Groovy dilini bir GUI ardında gizler. **Record & Playback** (tıkla-kaydet) ile hızlı başlarsın; test mantığını **Script View**'da Groovy ile elle yazarsın. Object Repository = yerleşik Page Object. Web + API + mobil + masaüstü test eder.

### Nerede kullanılır
- **Kod yazmak istemeyen / az yazan** QA ekiplerinde, hızlı POC ve manuel testten otomasyona geçişte.
- Selenium bilgisini soyutlayıp **hızlı sonuç** isteyen kurumlarda.
- Trade-off: Record & Playback çıktısı bakımsız kalırsa kırılgan olur — bu yüzden mantığı **elle** yazmayı öğrenmelisin.

### Ne yapman gerekiyor (kurulum + çalıştırma)
> Katalon komut satırından kurulamaz; masaüstü uygulaması. `README.md` içinde adım adım anlatılıyor.
1. [katalon.com/download](https://katalon.com/download) → ücretsiz sürümü indir, hesap oluştur, `katalon.exe`'yi çalıştır.
2. **File → New → Project** → `04-katalon` klasörünü seç.
3. **Object Repository**'de locator'ları "Test Object" olarak oluştur (README'deki tabloda hazır: `[data-test="username"]` vb.).
4. **Test Case**'leri oluştur, **Script View**'da README'deki Groovy kodunu yapıştır.
5. **Test Suite** (`RegressionSuite`) oluştur, Test Case'leri ekle, **Run**.
6. Koşum sonrası `Reports/` klasöründen rapor ekran görüntüsü al → `docs/report-screenshot.png`.

### Öğrenmen gereken kavramlar
- **Object Repository** = merkezi locator deposu (POM'un GUI hali).
- **Test Case (Script View)** — `WebUI.setText`, `WebUI.click`, `WebUI.verifyElementText` gibi built-in keyword'ler.
- **Test Suite** — Test Case'leri gruplayıp topluca koşma.
- **`setEncryptedText`** + Help → Encrypt Text ile parolayı koda düz yazmama.
- **Soyutlamanın altı:** iframe/shadow DOM olduğunda `DriverFactory.getWebDriver()` ile Selenium'a inebilmen gerekir — Katalon seni Selenium'dan muaf tutmaz.

### 🟢 Kolay Proje — "Çıkış (Logout) + Sıralama Test Case'leri"
**Hedef:** README'deki 3 hazır test case'e (Login, LockedUser, AddToCart) **iki yeni** ekle: TC04_Logout (menü → logout → login sayfasına dönüş) ve TC05_Sort (sıralama seç → başlık/ilk ürün doğrula).
- Yeni Test Object'ler ekle: `btn_Menu` (`#react-burger-menu-btn`), `link_Logout` (`#logout_sidebar_link`), sıralama `[data-test="product-sort-container"]`.
- Hepsini `RegressionSuite`'e ekle, topluca koştur.
- **Öğreteceği:** Object Repository büyütme, Test Suite yönetimi, WebUI keyword çeşitliliği.

### 🟡 Orta Proje — "Büyük Form + Custom Keyword + Data-Driven Suite" · Site: `demoqa.com`
**Hedef:** [demoqa.com/automation-practice-form](https://demoqa.com/automation-practice-form) — QA dünyasının klasik alıştırması: ad/soyad, e-posta, cinsiyet (radio), telefon, doğum tarihi, hobi (checkbox), dosya yükleme, adres, il/ilçe (dropdown) içeren büyük bir form.
- Form elementlerini **Object Repository**'de Test Object olarak oluştur.
- Tekrar eden form doldurmayı bir **Custom Keyword** haline getir (`Keywords/` altında `@Keyword` anotasyonlu Groovy metodu, ör. `FormActions.fillForm(...)`); Test Case'te `CustomKeywords.'...fillForm'(...)` ile çağır.
- Bir `FormData.csv` oluştur (birkaç farklı kişi verisi) ve **Data-Driven Test Suite** ile aynı formu her satırla doldur; gönderim sonrası çıkan **özet modalını** doğrula.
- **Gerçek hayat dersi:** demoqa'da reklamlar/sabit üst-alt bar tıklamayı bozabilir → `DriverFactory.getWebDriver()` ile Selenium'a inip JavaScript scroll/click yap. Bu tam da README'deki *"Katalon seni Selenium bilgisinden muaf tutmaz"* dersidir.
- **Öğreteceği:** büyük form otomasyonu, Custom Keyword mimarisi (DRY), CSV data-driven suite, reklam/overlay ile başa çıkma + Selenium'a inme.

---

# Nereden Başlamalı? — Önerilen Sıra

Kolaydan zora dizilmiş bir öğrenme yolu:

1. **Robot Framework** (en okunur, kavramları en açık) → `data_driven_login.robot` TODO'larını bitir + kolay proje.
2. **Cypress** (interaktif Runner ile görerek öğren) → fixture data-driven + `cy.session`.
3. **Playwright** (modern standart, en çok iş ilanında geçen) → storageState + cross-browser.
4. **Katalon** (low-code'u görüp trade-off'unu anla) → Custom Keyword + data-driven suite.

**Her araçta bittiğinde şunu yapabiliyor olmalısın:** yeni bir sayfa için Page Object yaz, locator seç, web-first assertion ile doğrula, data-driven koştur, rapor üret, hatayı ekran görüntüsü/trace ile teşhis et. Bu beceri seti araçtan bağımsızdır — asıl öğrendiğin şey **test otomasyonu düşünme biçimi**, araçlar sadece kalem.

## Projelerde Kullanılacak Siteler (özet)

| Site | Hangi projeler | Ne için |
|------|----------------|---------|
| **saucedemo.com** | **4 kolay projenin hepsi** (Robot, Cypress, Playwright, Katalon) | Kararlı zemin; temel kavramlar + 4 araç kıyası |
| **the-internet.herokuapp.com** | Robot **orta** | Form auth, dosya yükleme, dinamik bekleme, iframe |
| **jsonplaceholder.typicode.com** | Cypress **orta** (API kısmı) | `cy.request` ile saf API/CRUD testi |
| **demoqa.com** | Cypress orta (intercept), Playwright **orta**, Katalon **orta** | Alert, iframe, sürükle-bırak, tablo, büyük form (farklı sayfalar) |

Diğer faydalı alıştırma siteleri (istersen keşfet): **uitestingplayground.com** (zor locator senaryoları), **automationexercise.com** (tam e-ticaret akışı), **reqres.in** (REST API — bazı uçları artık ücretsiz anahtar ister).
