import { type Page, type Locator, type FrameLocator } from '@playwright/test';

// Page Object: demoqa.com'un test ettiğimiz widget'ları tek yerde.
// SauceDemo'da olmayan: alert/dialog, iframe, sürükle-bırak, tablo.
export class DemoqaPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // --- Alerts (/alerts) ---
  async gotoAlerts() {
    await this.page.goto('https://demoqa.com/alerts');
  }
  get confirmButton(): Locator {
    return this.page.locator('#confirmButton');
  }
  get confirmResult(): Locator {
    return this.page.locator('#confirmResult');
  }
  get promptButton(): Locator {
    return this.page.locator('#promtButton'); // demoqa'daki id yazımı böyle
  }
  get promptResult(): Locator {
    return this.page.locator('#promptResult');
  }

  // --- Frames (/frames) ---
  async gotoFrames() {
    await this.page.goto('https://demoqa.com/frames');
  }
  frame1(): FrameLocator {
    return this.page.frameLocator('#frame1');
  }

  // --- Drag & Drop (/droppable) ---
  async gotoDroppable() {
    await this.page.goto('https://demoqa.com/droppable');
  }
  // Bu sayfada sekme başına ayrı #draggable/#droppable var; görünür olanı seç
  get draggable(): Locator {
    return this.page.locator('#draggable:visible');
  }
  get droppable(): Locator {
    return this.page.locator('#droppable:visible');
  }
  // jQuery UI drag&drop tek hamleyi yok sayar; başlangıçta küçük bir "kıpırtı"
  // hareketi drag'ı başlatır, ardından ara adımlarla hedefe taşınır
  async dragToDroppable() {
    // demoqa'nın sabit reklam bandı/altbilgisi fare olaylarını çalabilir → kaldır
    await this.page.evaluate(() => {
      document.querySelector('#fixedban')?.remove();
      document.querySelector('footer')?.remove();
    });
    // Reklamlar geç yüklenip layout'u kaydırır; boundingBox bayatlamasın diye yerleşmeyi bekle
    await this.page.waitForTimeout(1500);
    await this.draggable.scrollIntoViewIfNeeded();
    const src = await this.draggable.boundingBox();
    const dst = await this.droppable.boundingBox();
    if (!src || !dst) throw new Error('Sürükle/bırak kutuları bulunamadı');
    await this.page.mouse.move(src.x + src.width / 2, src.y + src.height / 2);
    await this.page.mouse.down();
    await this.page.mouse.move(src.x + src.width / 2 + 8, src.y + src.height / 2 + 4);
    await this.page.waitForTimeout(100);
    await this.page.mouse.move(dst.x + dst.width / 2, dst.y + dst.height / 2, { steps: 25 });
    await this.page.waitForTimeout(100);
    await this.page.mouse.up();
  }

  // --- Web Tables (/webtables) ---
  async gotoWebTables() {
    await this.page.goto('https://demoqa.com/webtables');
  }
  get searchBox(): Locator {
    return this.page.locator('#searchBox');
  }
  get tableBody(): Locator {
    // demoqa artık gerçek HTML <table> kullanıyor (eski .rt-* değil)
    return this.page.locator('.web-tables-wrapper tbody');
  }
}
