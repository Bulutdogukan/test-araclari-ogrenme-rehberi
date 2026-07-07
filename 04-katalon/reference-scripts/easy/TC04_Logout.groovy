/*
 * TC04_Logout — 🟢 Kolay Proje (SauceDemo)
 * Katalon Studio'da: Test Cases/Login/TC04_Logout → Script sekmesine yapıştır.
 * Amaç: menüden çıkış yapınca login sayfasına dönüş doğrulanır.
 *
 * Gerekli yeni Test Object'ler (Object Repository):
 *   InventoryPage/btn_Menu       CSS  #react-burger-menu-btn
 *   InventoryPage/link_Logout    CSS  #logout_sidebar_link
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

// --- Menüyü aç ve çıkış yap ---
WebUI.click(findTestObject('Object Repository/Pages/InventoryPage/btn_Menu'))
WebUI.waitForElementVisible(findTestObject('Object Repository/Pages/InventoryPage/link_Logout'), 10)
WebUI.click(findTestObject('Object Repository/Pages/InventoryPage/link_Logout'))

// --- Login sayfasına dönüldüğünü doğrula ---
WebUI.verifyElementVisible(findTestObject('Object Repository/Pages/LoginPage/btn_Login'))

WebUI.closeBrowser()
