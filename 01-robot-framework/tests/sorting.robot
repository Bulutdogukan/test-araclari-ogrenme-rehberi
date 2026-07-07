*** Settings ***
Documentation     SauceDemo ürün sıralama doğrulama testleri (🟢 Kolay Proje).
...               Login sonrası sıralama menüsü test edilir. Yeni kavram:
...               liste + FOR döngüsü + Collections ile sıralama doğrulama.
Resource          ../resources/saucedemo.resource
Test Setup        Tarayıcıyı Aç Ve Login Sayfasına Git
Test Teardown     Close Browser

*** Test Cases ***
İsme Göre A-Z Sıralama Doğru Olmalı
    [Documentation]    "Name (A to Z)" seçilince ürünler alfabetik sıralı gelmeli.
    [Tags]    sorting    smoke
    Kullanıcı Girişi Yap    standard_user    secret_sauce
    Ürünler Sayfasında Olunduğu Doğrulanmalı
    Sıralamayı Seç    az
    ${isimler}=    Ürün İsimlerini Al
    # Beklenen: aynı listenin sıralanmış hali; sayfadaki sırayla birebir eşleşmeli
    ${beklenen}=    Copy List    ${isimler}
    Sort List    ${beklenen}
    Lists Should Be Equal    ${isimler}    ${beklenen}

İsme Göre Z-A Sıralama Doğru Olmalı
    [Documentation]    "Name (Z to A)" seçilince ürünler ters alfabetik gelmeli.
    [Tags]    sorting
    Kullanıcı Girişi Yap    standard_user    secret_sauce
    Ürünler Sayfasında Olunduğu Doğrulanmalı
    Sıralamayı Seç    za
    ${isimler}=    Ürün İsimlerini Al
    ${beklenen}=    Copy List    ${isimler}
    Sort List    ${beklenen}
    Reverse List    ${beklenen}
    Lists Should Be Equal    ${isimler}    ${beklenen}

Fiyata Göre Düşükten Yükseğe Sıralama Doğru Olmalı
    [Documentation]    "Price (low to high)" seçilince fiyatlar artan sırada olmalı.
    [Tags]    sorting
    Kullanıcı Girişi Yap    standard_user    secret_sauce
    Ürünler Sayfasında Olunduğu Doğrulanmalı
    Sıralamayı Seç    lohi
    ${fiyatlar}=    Ürün Fiyatlarını Al
    ${beklenen}=    Copy List    ${fiyatlar}
    Sort List    ${beklenen}
    Lists Should Be Equal    ${fiyatlar}    ${beklenen}
