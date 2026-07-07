*** Settings ***
Documentation     SauceDemo login senaryolarının veri-güdümlü (data-driven) versiyonu.
...               Tek şablon (template) + farklı veri satırları = birden çok test.
Resource          ../resources/saucedemo.resource
Test Setup        Tarayıcıyı Aç Ve Login Sayfasına Git
Test Teardown     Close Browser
Test Template     # TODO-1: buraya resources/saucedemo.resource içinde tanımlayacağın
                  #         genel amaçlı keyword'ün adını yaz.
                  #         Bu keyword şu 3 parametreyi alacak: kullanici, sifre, beklenen
                  #         ve BEKLENEN değere göre ya "Products" sayfasını
                  #         ya da bir hata mesajını doğrulayacak.

*** Test Cases ***       KULLANICI             SIFRE             BEKLENEN
# TODO-2: Aşağıya en az 4 satır veri ekle. Her satır otomatik olarak
#         ayrı bir test case olacak (test case adı = satırın en solundaki isim).
#         Fikir için köşeli parantez içindeki ipuçlarına bak, değerleri SEN yaz.

Geçerli kullanıcı
# [standard_user / secret_sauce / başarılı girişte görünen sayfa başlığı ne?]

Kilitli kullanıcı
# [locked_out_user / secret_sauce / SauceDemo'nun gösterdiği tam hata metni ne?]

Hatalı şifre
# [standard_user / yanlış bir şifre / bu durumda SauceDemo hangi hatayı verir? saucedemo.com'da deneyip bul]

Boş kullanıcı adı
# [${EMPTY} / secret_sauce / kullanıcı adı boşken hangi hata çıkar?]
