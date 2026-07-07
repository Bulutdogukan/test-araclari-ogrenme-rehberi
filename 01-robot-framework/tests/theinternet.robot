*** Settings ***
Documentation     the-internet.herokuapp.com üzerinde Selenium klasikleri (🟡 Orta Proje).
...               SauceDemo'nun öğretemediği senaryolar: form auth (pozitif+negatif),
...               dosya yükleme, dinamik/koşullu bekleme ve iframe içine geçiş.
Resource          ../resources/theinternet.resource
Test Teardown     Close Browser

*** Test Cases ***
Geçerli Kullanıcı Güvenli Alana Girebilmeli
    [Documentation]    Doğru bilgilerle giriş → "You logged into a secure area!"
    [Tags]    theinternet    login    smoke
    the-internet Sayfasını Aç    /login
    Giriş Yap    tomsmith    SuperSecretPassword!
    Flash Mesajı İçermeli    You logged into a secure area!

Yanlış Şifre Hata Vermeli
    [Documentation]    Negatif senaryo: geçersiz şifre → "Your password is invalid!"
    [Tags]    theinternet    login    negative
    the-internet Sayfasını Aç    /login
    Giriş Yap    tomsmith    yanlis_sifre
    Flash Mesajı İçermeli    Your password is invalid!

Dosya Yüklenebilmeli
    [Documentation]    Dosya seç → yükle → "File Uploaded!" ve dosya adı görünmeli.
    [Tags]    theinternet    upload
    the-internet Sayfasını Aç    /upload
    Dosya Yükle    ${CURDIR}/../fixtures/ornek-yukleme.txt
    Wait Until Page Contains    File Uploaded!
    Element Should Contain    ${TI_UPLOADED}    ornek-yukleme.txt

Dinamik İçerik Görünene Kadar Beklenmeli
    [Documentation]    "Start" tıkla → gizli "Hello World!" görünene kadar koşullu bekle.
    ...                Sleep YOK; Wait Until Element Is Visible kullanılır.
    [Tags]    theinternet    dynamic
    the-internet Sayfasını Aç    /dynamic_loading/2
    Click Element    ${TI_START_BTN}
    Wait Until Element Is Visible    ${TI_FINISH}    timeout=15s
    Element Should Contain    ${TI_FINISH}    Hello World!

iframe İçindeki Editör Okunabilmeli
    [Documentation]    iframe'e Select Frame ile gir, içeriği doğrula, Unselect Frame ile çık.
    [Tags]    theinternet    iframe
    the-internet Sayfasını Aç    /iframe
    Select Frame    ${TI_IFRAME}
    Wait Until Element Is Visible    ${TI_TINYMCE_BODY}
    Element Should Contain    ${TI_TINYMCE_BODY}    Your content goes here.
    Unselect Frame
