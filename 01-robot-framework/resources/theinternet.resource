*** Settings ***
Documentation     the-internet.herokuapp.com sayfa keyword'leri ve locator'ları.
...               SauceDemo'da olmayan senaryolar: form auth, dosya yükleme,
...               dinamik bekleme, iframe. Locator'lar tek yerde toplanır.
Library           SeleniumLibrary
Library           OperatingSystem

*** Variables ***
${TI_URL}             https://the-internet.herokuapp.com
${TI_BROWSER}         headlesschrome
# --- Form Authentication (/login) ---
${TI_USERNAME}        id:username
${TI_PASSWORD}        id:password
${TI_SUBMIT}          css:button[type="submit"]
${TI_FLASH}           id:flash
# --- File Upload (/upload) ---
${TI_FILE_INPUT}      id:file-upload
${TI_UPLOAD_BTN}      id:file-submit
${TI_UPLOADED}        id:uploaded-files
# --- Dynamic Loading (/dynamic_loading/2) ---
${TI_START_BTN}       css:#start button
${TI_FINISH}          id:finish
# --- iframe (/iframe — TinyMCE editörü) ---
${TI_IFRAME}          id:mce_0_ifr
${TI_TINYMCE_BODY}    id:tinymce

*** Keywords ***
the-internet Sayfasını Aç
    [Arguments]    ${yol}
    # Her test kendi hedef sayfasını açar; ${yol} ör: /login, /upload
    Open Browser    ${TI_URL}${yol}    ${TI_BROWSER}
    Maximize Browser Window

Giriş Yap
    [Arguments]    ${kullanici}    ${sifre}
    Input Text        ${TI_USERNAME}    ${kullanici}
    Input Password    ${TI_PASSWORD}    ${sifre}
    Click Button      ${TI_SUBMIT}

Flash Mesajı İçermeli
    [Arguments]    ${beklenen}
    Wait Until Element Is Visible    ${TI_FLASH}
    Element Should Contain    ${TI_FLASH}    ${beklenen}

Dosya Yükle
    [Arguments]    ${dosya_yolu}
    # Choose File mutlak yol ister; Normalize Path ile "../" düzeltilir
    ${tam_yol}=    Normalize Path    ${dosya_yolu}
    Choose File    ${TI_FILE_INPUT}    ${tam_yol}
    Click Element    ${TI_UPLOAD_BTN}
