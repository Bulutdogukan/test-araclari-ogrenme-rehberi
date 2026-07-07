# 04 — Katalon Studio ile Web Test Otomasyonu

**Katalon Studio** ile low-code test otomasyonu. Öğrenme merdiveninin **son basamağı**: kod yazımını bir GUI ardında gizleyen low-code bir aracın gücünü ve **takas bedelini** (Record & Playback bakımsız kalırsa kırılganlaşır) gördüm.

> **Not:** Katalon masaüstü bir uygulamadır ve komut satırından koşturulamaz. Diğer 3 araçtan farklı olarak burada testleri **Katalon Studio IDE'sinde ben çalıştırıyorum**; tüm Groovy kodu, locator ve veri hazır.

## 🧭 İzlediğim 3 adım

| Adım | Ne yaptım | Nerede | Kod |
|------|-----------|--------|-----|
| **1. Temel** | Login, kilitli kullanıcı, sepete ekleme (TC01–TC03) | SauceDemo | aşağıdaki bölümler |
| **2. 🟢 Kolay proje** | Logout + sıralama (TC04–TC05) | SauceDemo | [`reference-scripts/easy/`](reference-scripts/easy/) |
| **3. 🟡 Orta proje** | Büyük form + Custom Keyword + CSV data-driven | demoqa | [`reference-scripts/intermediate/`](reference-scripts/intermediate/) |

**Kolay ve orta projelerin adım-adım rehberi (Object Repository tabloları, veri bağlama, çalıştırma):** **[PROJELER.md](PROJELER.md)**

---

## 1. Kurulum

1. [katalon.com/download](https://katalon.com/download) → **Katalon Studio** (ücretsiz sürüm) indir.
2. Ücretsiz bir Katalon hesabı oluştur (uygulama ilk açılışta ister).
3. Zip'i aç, `katalon.exe`'yi çalıştır. Ayrı kurulum gerekmez (taşınabilir).
4. **File → New → Project** → adı `04-katalon`, konumu bu klasör.

---

## 2. Proje Tasarımı (Kolaydan Zora Merdiveninin Son Basamağı)

### Test Senaryoları
| # | Test Case | Amaç |
|---|-----------|------|
| 1 | TC01_ValidLogin | Geçerli giriş → Products sayfası |
| 2 | TC02_LockedUser | Kilitli kullanıcı → hata mesajı (negatif) |
| 3 | TC03_AddToCart | Sepete ürün ekle → rozet doğrula |

### Hedef Klasör Yapısı (Katalon otomatik üretir)
```
04-katalon/
├── Object Repository/
│   └── Pages/
│       ├── LoginPage/
│       │   ├── input_Username
│       │   ├── input_Password
│       │   └── btn_Login
│       ├── LoginPage/txt_Error
│       └── InventoryPage/
│           ├── lbl_Title
│           ├── btn_AddBackpack
│           └── lbl_CartBadge
├── Test Cases/
│   └── Login/
│       ├── TC01_ValidLogin
│       ├── TC02_LockedUser
│       └── TC03_AddToCart
├── Test Suites/
│   └── RegressionSuite
├── Keywords/                 # (opsiyonel) Custom Keyword'ler
├── Profiles/
│   └── default               # GlobalVariable.baseUrl vb.
└── Reports/                  # koşum raporları (gitignore)
```

---

## 3. Object Repository — Test Object'ler

Her locator'ı **Object Repository**'de "Test Object" olarak oluştur (New → Test Object). SauceDemo locator'ları:

| Test Object | Selector tipi | Değer |
|-------------|---------------|-------|
| `LoginPage/input_Username` | CSS | `[data-test="username"]` |
| `LoginPage/input_Password` | CSS | `[data-test="password"]` |
| `LoginPage/btn_Login` | CSS | `[data-test="login-button"]` |
| `LoginPage/txt_Error` | CSS | `[data-test="error"]` |
| `InventoryPage/lbl_Title` | CSS | `[data-test="title"]` |
| `InventoryPage/btn_AddBackpack` | CSS | `[data-test="add-to-cart-sauce-labs-backpack"]` |
| `InventoryPage/lbl_CartBadge` | CSS | `[data-test="shopping-cart-badge"]` |

> **İpucu:** Record & Playback yalnızca Object Repository'yi hızlı doldurmak için kullan; test mantığını daima Script View'da elle yaz.

---

## 4. Test Case Kodu (Script View — Groovy)

Her Test Case'i açıp sağ üstteki **Script** sekmesine geçerek aşağıdaki kodu yapıştır.

### TC01_ValidLogin
```groovy
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

WebUI.openBrowser('')
WebUI.navigateToUrl('https://www.saucedemo.com')

WebUI.setText(findTestObject('Object Repository/Pages/LoginPage/input_Username'), 'standard_user')
WebUI.setEncryptedText(findTestObject('Object Repository/Pages/LoginPage/input_Password'), 'secret_sauce')
WebUI.click(findTestObject('Object Repository/Pages/LoginPage/btn_Login'))

WebUI.verifyElementText(findTestObject('Object Repository/Pages/InventoryPage/lbl_Title'), 'Products')
WebUI.verifyElementPresent(findTestObject('Object Repository/Pages/InventoryPage/btn_AddBackpack'), 10)

WebUI.closeBrowser()
```

### TC02_LockedUser (negatif)
```groovy
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

WebUI.openBrowser('')
WebUI.navigateToUrl('https://www.saucedemo.com')

WebUI.setText(findTestObject('Object Repository/Pages/LoginPage/input_Username'), 'locked_out_user')
WebUI.setEncryptedText(findTestObject('Object Repository/Pages/LoginPage/input_Password'), 'secret_sauce')
WebUI.click(findTestObject('Object Repository/Pages/LoginPage/btn_Login'))

WebUI.verifyElementVisible(findTestObject('Object Repository/Pages/LoginPage/txt_Error'))
WebUI.verifyElementText(findTestObject('Object Repository/Pages/LoginPage/txt_Error'),
    'Epic sadface: Sorry, this user has been locked out.')

WebUI.closeBrowser()
```

### TC03_AddToCart
```groovy
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

WebUI.openBrowser('')
WebUI.navigateToUrl('https://www.saucedemo.com')

WebUI.setText(findTestObject('Object Repository/Pages/LoginPage/input_Username'), 'standard_user')
WebUI.setEncryptedText(findTestObject('Object Repository/Pages/LoginPage/input_Password'), 'secret_sauce')
WebUI.click(findTestObject('Object Repository/Pages/LoginPage/btn_Login'))

WebUI.click(findTestObject('Object Repository/Pages/InventoryPage/btn_AddBackpack'))
WebUI.verifyElementText(findTestObject('Object Repository/Pages/InventoryPage/lbl_CartBadge'), '1')

WebUI.closeBrowser()
```

> **Şifre notu:** `setEncryptedText` düz metin de kabul eder ama en doğrusu Katalon'un **Help → Encrypt Text** aracıyla `secret_sauce`'u şifreleyip çıkan değeri kullanmaktır — böylece parola koda düz yazılmaz.

---

## 5. Test Suite ve Çalıştırma

1. **New → Test Suite** → `RegressionSuite`.
2. Üç Test Case'i suite'e ekle.
3. Araç çubuğundan tarayıcıyı seç (Chrome) → **Run**.
4. Testler tarayıcıda sırayla koşar.

---

## 6. Raporlama

- Test Suite koşumundan sonra Katalon otomatik olarak **`Reports/`** klasörüne HTML/CSV/log üretir.
- Rapordan bir **ekran görüntüsü** al ve `docs/report-screenshot.png` olarak kaydet (diğer üç projede yaptığımız gibi — repoyu inceleyen kişi testlerin koştuğunu görsün).
- CI/headless çalıştırma (Katalon Runtime Engine) lisanslıdır; portfolyo için IDE'den alınan rapor yeterlidir.

---

## 7. Öğrenilecekler / Kritik Noktalar

- **Low-code trade-off:** Hızlı başlangıç, ama Record & Playback çıktısı bakımsız kalırsa kırılgan olur — mantığı elle yaz.
- **Object Repository = yerleşik POM:** Locator'lar koddan ayrı, merkezi tutulur.
- **Soyutlamanın altı:** iframe/shadow DOM gibi durumlarda `DriverFactory.getWebDriver()` ile Selenium'a inmen gerekebilir — Katalon seni Selenium bilgisinden muaf tutmaz.
- **Git:** `.prj`, `.rs`, `.ts` dosyaları XML tabanlıdır; merge conflict'lere dikkat.
