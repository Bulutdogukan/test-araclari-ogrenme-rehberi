# 01 — Robot Framework ile Web Test Otomasyonu

**Robot Framework + SeleniumLibrary** ile yazılmış, keyword-driven UI testleri. Öğrenme merdiveninin **ilk basamağı**: en okunur araç olduğu için temelleri (locator, keyword, assertion, Page Object) burada attım.

## 🧭 İzlediğim 3 adım

| Adım | Ne yaptım | Nerede | Ne öğrendim |
|------|-----------|--------|-------------|
| **1. Temel** | Login akışı: geçerli/kilitli kullanıcı, ürün listesi, çıkış | SauceDemo · `tests/login.robot` | Settings/Variables/Keywords/Test Cases yapısı, Setup/Teardown, koşullu bekleme |
| **2. 🟢 Kolay proje** | Ürün sıralama doğrulama (A-Z, Z-A, fiyat) | SauceDemo · `tests/sorting.robot` | `Get WebElements` + `FOR` döngüsü + `Collections` ile liste doğrulama |
| **3. 🟡 Orta proje** | Selenium klasikleri | the-internet · `tests/theinternet.robot` | Dosya yükleme, dinamik bekleme, **iframe** geçişi, pozitif+negatif |

> **Ayrıca:** `tests/data_driven_login.robot` — `Test Template` ile veri-güdümlü login alıştırması. İçindeki TODO'lar bilerek bırakıldı (öğrenme egzersizi).

## Test Kapsamı (12 test, hepsi geçiyor ✅)

**Temel — `login.robot`**
| Test | Etiket |
|------|--------|
| Geçerli kullanıcı giriş yapabilmeli | `smoke` `login` |
| Kilitli kullanıcı giriş yapamamalı | `login` `negative` |
| Ürün listesi 6 ürün gelmeli | `inventory` |
| Kullanıcı çıkış yapabilmeli | `smoke` `logout` |

**🟢 Kolay — `sorting.robot`**
| Test |
|------|
| İsme göre A-Z sıralama doğru olmalı |
| İsme göre Z-A sıralama doğru olmalı |
| Fiyata göre düşükten yükseğe sıralama doğru olmalı |

**🟡 Orta — `theinternet.robot`** ([the-internet.herokuapp.com](https://the-internet.herokuapp.com))
| Test | Kavram |
|------|--------|
| Geçerli kullanıcı güvenli alana girebilmeli | form auth (pozitif) |
| Yanlış şifre hata vermeli | form auth (negatif) |
| Dosya yüklenebilmeli | `Choose File` |
| Dinamik içerik görünene kadar beklenmeli | koşullu bekleme |
| iframe içindeki editör okunabilmeli | `Select Frame` / `Unselect Frame` |

## Mimari

```
01-robot-framework/
├── resources/
│   ├── saucedemo.resource     # SauceDemo locator + keyword'leri (login, sıralama)
│   └── theinternet.resource   # the-internet locator + keyword'leri
├── tests/
│   ├── login.robot            # Adım 1: temel
│   ├── sorting.robot          # Adım 2: kolay proje
│   ├── theinternet.robot      # Adım 3: orta proje
│   └── data_driven_login.robot# alıştırma (TODO'lu)
├── fixtures/
│   └── ornek-yukleme.txt      # dosya yükleme testi için
├── results/                   # log.html / report.html (gitignore)
└── requirements.txt
```

Locator'lar `resources/` altında tek yerde tutulur (Page Object Model'in Robot karşılığı); test dosyaları sade iş diliyle okunur.

## Kurulum ve Çalıştırma

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Kolay + orta projeyi headless koş
robot --outputdir results --variable BROWSER:headlesschrome tests/sorting.robot tests/theinternet.robot

# Görerek çalıştır (Chrome açılır)
robot --outputdir results tests/login.robot

# Yalnızca smoke testleri
robot --outputdir results --include smoke tests/
```

Rapor: koşum sonrası `results/report.html` (özet) ve `results/log.html` (adım adım detay).

## Öğrendiklerim / Notlar

- **Keyword-driven yaklaşım:** Teknik detay resource dosyasında gizlenir; testi kod bilmeyen biri de okuyabilir.
- **Test bağımsızlığı:** `Test Setup`/`Test Teardown` ile her test kendi tarayıcısını açar-kapatır.
- **Bekleme stratejisi:** `Sleep` yok; `Wait Until Element Is Visible` gibi koşul bazlı beklemeler.
- **Liste doğrulama (kolay proje):** Sıralamayı `Get WebElements` + `FOR` ile listeye toplayıp `Sort List`/`Lists Should Be Equal` ile kanıtladım.
- **iframe (orta proje):** SauceDemo'da hiç yoktu; the-internet'te `Select Frame` ile içine girip `Unselect Frame` ile çıkmayı öğrendim.
- **Gerçek hayat dersi:** SauceDemo'nun animasyonlu menüsündeki Logout linki headless Chrome'da native tıklamayı işlemiyordu; teşhis edip `Execute Javascript` ile tetikledim.
