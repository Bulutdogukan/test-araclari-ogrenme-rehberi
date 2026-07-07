import { test, expect } from '@playwright/test';
import { DemoqaPage } from '../pages/DemoqaPage';

// 🟡 Orta Proje: demoqa zengin UI — dialog, iframe, sürükle-bırak, tablo.
// Reklamlı site; olası anlık takılmaları yutmak için 1 retry veriyoruz.
test.describe('demoqa Zengin UI', () => {
  test.describe.configure({ retries: 1 });

  test('confirm dialog kabul edilince sonuç güncellenir', async ({ page }) => {
    const demoqa = new DemoqaPage(page);
    await demoqa.gotoAlerts();
    // Dialog tıklamadan ÖNCE dinlenmeli; Playwright dialog'u otomatik yönetir
    page.once('dialog', (dialog) => dialog.accept());
    await demoqa.confirmButton.click();
    await expect(demoqa.confirmResult).toHaveText('You selected Ok');
  });

  test('prompt dialog metin girilince sonuç güncellenir', async ({ page }) => {
    const demoqa = new DemoqaPage(page);
    await demoqa.gotoAlerts();
    page.once('dialog', (dialog) => dialog.accept('Dogukan'));
    await demoqa.promptButton.click();
    await expect(demoqa.promptResult).toHaveText('You entered Dogukan');
  });

  test('iframe içeriği frameLocator ile okunur', async ({ page }) => {
    const demoqa = new DemoqaPage(page);
    await demoqa.gotoFrames();
    await expect(demoqa.frame1().locator('#sampleHeading')).toHaveText('This is a sample page');
  });

  test('sürükle-bırak çalışır', async ({ page }) => {
    const demoqa = new DemoqaPage(page);
    await demoqa.gotoDroppable();
    await demoqa.dragToDroppable();
    await expect(demoqa.droppable).toContainText('Dropped!');
  });

  test('web tablosunda arama filtresi çalışır', async ({ page }) => {
    const demoqa = new DemoqaPage(page);
    await demoqa.gotoWebTables();
    await demoqa.searchBox.fill('Cierra');
    await expect(demoqa.tableBody).toContainText('Cierra');
    await expect(demoqa.tableBody).not.toContainText('Alden');
  });
});
