// Renders tools/share-card.html to assets/img/share-card.jpg (1200x630).
// Usage: npm run share-card
const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto("file://" + path.join(__dirname, "share-card.html"));
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".card").screenshot({ path: path.join(__dirname, "..", "assets", "img", "share-card.jpg"), type: "jpeg", quality: 86 });
  await browser.close();
  console.log("assets/img/share-card.jpg written");
})();
