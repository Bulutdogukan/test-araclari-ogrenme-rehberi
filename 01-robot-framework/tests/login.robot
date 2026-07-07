*** Settings ***
Documentation     SauceDemo login akışı testleri.
...               Her test bağımsızdır: kendi tarayıcısını açar ve kapatır.
Resource          ../resources/saucedemo.resource
Test Setup        Tarayıcıyı Aç Ve Login Sayfasına Git
Test Teardown     Close Browser

*** Test Cases ***
Geçerli Kullanıcı Giriş Yapabilmeli
    [Documentation]    Doğru bilgilerle giriş yapan kullanıcı Products sayfasına yönlenir.
    [Tags]    smoke    login
    Kullanıcı Girişi Yap    standard_user    secret_sauce
    Ürünler Sayfasında Olunduğu Doğrulanmalı

Kilitli Kullanıcı Giriş Yapamamalı
    [Documentation]    locked_out_user için hata mesajı görüntülenmelidir.
    [Tags]    login    negative
    Kullanıcı Girişi Yap    locked_out_user    secret_sauce
    Hata Mesajı Görünmeli    Sorry, this user has been locked out.

Ürün Listesi Dolu Gelmeli
    [Documentation]    Giriş sonrası ürün listesinde 6 ürün bulunmalıdır.
    [Tags]    inventory
    Kullanıcı Girişi Yap    standard_user    secret_sauce
    Ürünler Sayfasında Olunduğu Doğrulanmalı
    ${adet}=    Get Element Count    ${PRODUCT_CARD}
    Should Be Equal As Integers    ${adet}    6

Kullanıcı Çıkış Yapabilmeli
    [Documentation]    Menüden çıkış yapan kullanıcı login sayfasına döner.
    [Tags]    smoke    logout
    Kullanıcı Girişi Yap    standard_user    secret_sauce
    Ürünler Sayfasında Olunduğu Doğrulanmalı
    Çıkış Yap
    Login Sayfasına Dönüldüğü Doğrulanmalı
