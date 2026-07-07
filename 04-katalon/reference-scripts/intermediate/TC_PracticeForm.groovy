/*
 * TC_PracticeForm — 🟡 Orta Proje (demoqa.com/automation-practice-form)
 * Custom Keyword + Data-Driven Test Suite ile büyük form otomasyonu.
 *
 * ÖNEMLİ: Bu Test Case veri-güdümlüdür. Değişkenleri Test Case'in
 *   "Variables" sekmesinde tanımla (hepsi String):
 *     firstName, lastName, email, gender, mobile
 *   Değerler Data-Driven Test Suite'te FormData.csv'den bağlanır (bind).
 *
 * Gerekli Test Object'ler (Object Repository/DemoQA/PracticeForm/):
 *   input_FirstName    CSS    #firstName
 *   input_LastName     CSS    #lastName
 *   input_Email        CSS    #userEmail
 *   label_Gender_Male   XPath  //label[text()='Male']
 *   label_Gender_Female XPath  //label[text()='Female']
 *   label_Gender_Other  XPath  //label[text()='Other']
 *   input_Mobile       CSS    #userNumber
 *   btn_Submit         CSS    #submit
 *   lbl_ModalTitle     CSS    #example-modal-sizes-title-lg
 *   lbl_SubmittedName  XPath  //td[text()='Student Name']/following-sibling::td
 */
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI

WebUI.openBrowser('https://demoqa.com/automation-practice-form')
WebUI.maximizeWindow()

// Sabit reklam bandı / altbilgi submit'i örtebilir → kaldır (demoqa dersi:
// low-code araç bile bazen JavaScript ile Selenium seviyesine inmeni gerektirir)
WebUI.executeJavaScript("document.getElementById('fixedban')?.remove(); document.querySelector('footer')?.remove();", null)

// Custom Keyword ile formu doldur (değerler Test Data'dan gelir)
CustomKeywords.'com.example.FormActions.fillPracticeForm'(firstName, lastName, email, gender, mobile)

// Gönderim sonrası özet modalını doğrula
WebUI.verifyElementText(findTestObject('Object Repository/DemoQA/PracticeForm/lbl_ModalTitle'),
    'Thanks for submitting the form')
WebUI.verifyElementText(findTestObject('Object Repository/DemoQA/PracticeForm/lbl_SubmittedName'),
    firstName + ' ' + lastName)

WebUI.closeBrowser()
