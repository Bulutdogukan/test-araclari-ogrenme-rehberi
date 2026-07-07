/*
 * FormActions — Custom Keyword (🟡 Orta Proje)
 * Katalon Studio'da: Keywords/ altında paket "com.example",
 *   sınıf adı "FormActions" olarak oluştur ve bu içeriği yapıştır.
 * Kullanım (Test Case'te):
 *   CustomKeywords.'com.example.FormActions.fillPracticeForm'(firstName, lastName, email, gender, mobile)
 *
 * Amaç: tekrar eden form doldurma mantığını tek yerde topla (DRY).
 */
package com.example

import com.kms.katalon.core.annotation.Keyword
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

public class FormActions {

    @Keyword
    def fillPracticeForm(String firstName, String lastName, String email, String gender, String mobile) {
        WebUI.setText(findTestObject('Object Repository/DemoQA/PracticeForm/input_FirstName'), firstName)
        WebUI.setText(findTestObject('Object Repository/DemoQA/PracticeForm/input_LastName'), lastName)
        WebUI.setText(findTestObject('Object Repository/DemoQA/PracticeForm/input_Email'), email)

        // Cinsiyet: demoqa'da radio input gizli, tıklanabilir olan label'dır.
        // Test Object adları: label_Gender_Male / label_Gender_Female / label_Gender_Other
        WebUI.click(findTestObject('Object Repository/DemoQA/PracticeForm/label_Gender_' + gender))

        WebUI.setText(findTestObject('Object Repository/DemoQA/PracticeForm/input_Mobile'), mobile)

        // Submit reklamların altında kalabilir → görünür yap ve tıkla
        WebUI.scrollToElement(findTestObject('Object Repository/DemoQA/PracticeForm/btn_Submit'), 5)
        WebUI.click(findTestObject('Object Repository/DemoQA/PracticeForm/btn_Submit'))
    }
}
