*** Settings ***
Documentation     SauceDemo sayfa keyword'leri ve locator'ları.
...               Tüm locator'lar tek yerde tutulur; site değişirse yalnızca bu dosya güncellenir.
Library           SeleniumLibrary
Library           Collections

*** Variables ***
${URL}                https://www.saucedemo.com
${BROWSER}            chrome
${USERNAME_INPUT}     id:user-name
${PASSWORD_INPUT}     id:password
${LOGIN_BUTTON}       id:login-button
${ERROR_MESSAGE}      css:h3[data-test="error"]
${PAGE_TITLE}         css:.title
${MENU_BUTTON}        id:react-burger-menu-btn
${LOGOUT_LINK}        id:logout_sidebar_link
${PRODUCT_CARD}       css:.inventory_item
${SORT_DROPDOWN}      css:[data-test="product-sort-container"]
${PRODUCT_NAME}       css:.inventory_item_name
${PRODUCT_PRICE}      css:.inventory_item_price

*** Keywords ***
Tarayıcıyı Aç Ve Login Sayfasına Git
    Open Browser    ${URL}    ${BROWSER}
    Maximize Browser Window
    Wait Until Element Is Visible    ${LOGIN_BUTTON}

Kullanıcı Girişi Yap
    [Arguments]    ${kullanici}    ${sifre}
    Input Text        ${USERNAME_INPUT}    ${kullanici}
    Input Password    ${PASSWORD_INPUT}    ${sifre}
    Click Button      ${LOGIN_BUTTON}

Ürünler Sayfasında Olunduğu Doğrulanmalı
    Wait Until Element Is Visible    ${PAGE_TITLE}
    Element Text Should Be    ${PAGE_TITLE}    Products
    Location Should Contain    /inventory.html

Hata Mesajı Görünmeli
    [Arguments]    ${beklenen_mesaj}
    Wait Until Element Is Visible    ${ERROR_MESSAGE}
    Element Should Contain    ${ERROR_MESSAGE}    ${beklenen_mesaj}

Çıkış Yap
    Click Button    ${MENU_BUTTON}
    Wait Until Element Is Visible    ${LOGOUT_LINK}
    # SauceDemo'nun menü linki headless Chrome'da native tıklamayı işlemiyor
    # (react-burger-menu davranışı); tıklama JavaScript ile tetikleniyor
    Execute Javascript    document.getElementById('logout_sidebar_link').click()

Login Sayfasına Dönüldüğü Doğrulanmalı
    Wait Until Element Is Visible    ${LOGIN_BUTTON}

Sıralamayı Seç
    [Arguments]    ${deger}
    # Sıralama menüsü bir <select>; değere göre seçenek seçilir (az/za/lohi/hilo)
    Wait Until Element Is Visible    ${SORT_DROPDOWN}
    Select From List By Value    ${SORT_DROPDOWN}    ${deger}

Ürün İsimlerini Al
    # Sayfadaki tüm ürün adı elementlerini gezip metinlerini bir listeye toplar
    ${elementler}=    Get WebElements    ${PRODUCT_NAME}
    ${isimler}=    Create List
    FOR    ${el}    IN    @{elementler}
        ${metin}=    Get Text    ${el}
        Append To List    ${isimler}    ${metin}
    END
    RETURN    ${isimler}

Ürün Fiyatlarını Al
    # Fiyatları "$29.99" metninden sayıya çevirip listeye toplar
    ${elementler}=    Get WebElements    ${PRODUCT_PRICE}
    ${fiyatlar}=    Create List
    FOR    ${el}    IN    @{elementler}
        ${metin}=    Get Text    ${el}
        ${sayi}=    Convert To Number    ${metin.replace('$', '')}
        Append To List    ${fiyatlar}    ${sayi}
    END
    RETURN    ${fiyatlar}
