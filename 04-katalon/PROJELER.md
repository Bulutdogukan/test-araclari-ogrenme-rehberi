# Katalon — Kolay + Orta Proje Rehberi

> **Not:** Katalon Studio bir masaüstü uygulamasıdır; testler komut satırından
> (lisanssız) koşturulamaz. Diğer 3 araçtan farklı olarak burada testleri
> **Katalon Studio IDE'sinde sen çalıştıracaksın.** Tüm kod, locator ve veri
> hazır — `reference-scripts/` altındaki dosyaları IDE'ye taşıman yeterli.
> Ana kurulum ve temel 3 test için bkz. [README.md](README.md).

---

## 🟢 Kolay Proje — Logout + Sıralama (SauceDemo)

README'deki temel 3 test case'e (TC01–TC03) **iki yeni** test ekler.

### 1. Yeni Test Object'ler (Object Repository → New → Test Object)
| Test Object | Selector tipi | Değer |
|-------------|---------------|-------|
| `Pages/InventoryPage/btn_Menu` | CSS | `#react-burger-menu-btn` |
| `Pages/InventoryPage/link_Logout` | CSS | `#logout_sidebar_link` |
| `Pages/InventoryPage/select_Sort` | CSS | `[data-test="product-sort-container"]` |
| `Pages/InventoryPage/lbl_FirstItemName` | CSS | `.inventory_item_name` |

### 2. Test Case'ler
- **TC04_Logout** → kodu: [`reference-scripts/easy/TC04_Logout.groovy`](reference-scripts/easy/TC04_Logout.groovy)
- **TC05_Sort** → kodu: [`reference-scripts/easy/TC05_Sort.groovy`](reference-scripts/easy/TC05_Sort.groovy)

Her Test Case'i **New → Test Case** ile oluştur, **Script** sekmesine ilgili
`.groovy` dosyasının içeriğini yapıştır.

### 3. Çalıştırma
İkisini `RegressionSuite`'e ekle → araç çubuğundan Chrome seç → **Run**.

### Öğreteceği
Object Repository büyütme, `selectOptionByValue`, menü/dropdown etkileşimi,
Test Suite yönetimi.

---

## 🟡 Orta Proje — Büyük Form + Custom Keyword + Data-Driven (demoqa)

Hedef: [demoqa.com/automation-practice-form](https://demoqa.com/automation-practice-form)
büyük formunu **Custom Keyword** ile modüler doldur, **CSV verisiyle** birden
çok kişi için koştur.

### 1. Yeni Test Object'ler (`Object Repository/DemoQA/PracticeForm/`)
| Test Object | Tip | Değer |
|-------------|-----|-------|
| `input_FirstName` | CSS | `#firstName` |
| `input_LastName` | CSS | `#lastName` |
| `input_Email` | CSS | `#userEmail` |
| `label_Gender_Male` | XPath | `//label[text()='Male']` |
| `label_Gender_Female` | XPath | `//label[text()='Female']` |
| `label_Gender_Other` | XPath | `//label[text()='Other']` |
| `input_Mobile` | CSS | `#userNumber` |
| `btn_Submit` | CSS | `#submit` |
| `lbl_ModalTitle` | CSS | `#example-modal-sizes-title-lg` |
| `lbl_SubmittedName` | XPath | `//td[text()='Student Name']/following-sibling::td` |

### 2. Custom Keyword
**Keywords → New → Keyword**, paket `com.example`, sınıf `FormActions`.
İçeriği: [`reference-scripts/intermediate/FormActions.groovy`](reference-scripts/intermediate/FormActions.groovy)

### 3. Test Case
**TC_PracticeForm** oluştur, script:
[`reference-scripts/intermediate/TC_PracticeForm.groovy`](reference-scripts/intermediate/TC_PracticeForm.groovy)

> Test Case'in **Variables** sekmesinde şu değişkenleri tanımla (hepsi String):
> `firstName, lastName, email, gender, mobile`.

### 4. Test Data + Data-Driven Test Suite
1. **Data Files → New → Test Data** → CSV seç →
   [`reference-scripts/intermediate/FormData.csv`](reference-scripts/intermediate/FormData.csv) dosyasını göster.
2. **New → Test Suite** → `PracticeFormSuite`, içine `TC_PracticeForm` ekle.
3. Test Suite'te Test Case satırını seç → **Data Binding**:
   - Test Data = FormData
   - Her değişkeni (firstName…) CSV'deki aynı adlı sütuna bağla.
4. **Run** → CSV'deki her satır için form bir kez doldurulur (3 kişi = 3 koşum).

### Öğreteceği
Custom Keyword mimarisi (DRY), CSV data-driven suite, büyük form otomasyonu,
reklam/overlay'i JavaScript ile kaldırma (low-code aracın altındaki Selenium).

---

## Raporlama
Her Test Suite koşumundan sonra Katalon `Reports/` altına HTML/CSV üretir.
Bir ekran görüntüsü alıp `docs/report-screenshot.png` olarak kaydet
(diğer 3 projede yaptığın gibi — repoyu inceleyen testlerin koştuğunu görsün).
