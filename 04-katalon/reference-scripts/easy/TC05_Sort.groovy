/*
 * TC05_Sort — 🟢 Kolay Proje (SauceDemo)
 * Amaç: "Name (Z to A)" sıralaması seçilince ilk ürün alfabetik olarak
 *       en sonda gelen isim olmalı.
 *
 * Gerekli yeni Test Object'ler (Object Repository):
 *   InventoryPage/select_Sort         CSS  [data-test="product-sort-container"]
 *   InventoryPage/lbl_FirstItemName   CSS  .inventory_item_name
 *   (CSS birden çok eşleşse de Katalon ilk elemanı alır → ilk ürün)
 */
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

WebUI.openBrowser('')
WebUI.navigateToUrl('https://www.saucedemo.com')

// --- Giriş ---
WebUI.setText(findTestObject('Object Repository/Pages/LoginPage/input_Username'), 'standard_user')
WebUI.setEncryptedText(findTestObject('Object Repository/Pages/LoginPage/input_Password'), 'secret_sauce')
WebUI.click(findTestObject('Object Repository/Pages/LoginPage/btn_Login'))
WebUI.verifyElementText(findTestObject('Object Repository/Pages/InventoryPage/lbl_Title'), 'Products')

// --- Sıralama: Name (Z to A) → değer "za" ---
WebUI.selectOptionByValue(findTestObject('Object Repository/Pages/InventoryPage/select_Sort'), 'za', false)

// --- Z-A'da ilk ürün en son alfabetik isim olmalı ---
WebUI.verifyElementText(findTestObject('Object Repository/Pages/InventoryPage/lbl_FirstItemName'),
    'Test.allTheThings() T-Shirt (Red)')

WebUI.closeBrowser()
