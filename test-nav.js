const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`[console] ${msg.text()}`);
  });
  await page.goto('http://127.0.0.1:8000/', { waitUntil: 'networkidle' });
  const start = page.locator('#start-btn');
  await start.click();
  await page.waitForTimeout(300);
  const continentVisible = await page.locator('#continent-screen').evaluate((el) => !el.classList.contains('hidden'));
  const statsButton = page.locator('#stats-btn');
  await statsButton.click();
  await page.waitForTimeout(300);
  const statsVisible = await page.locator('#stats-screen').evaluate((el) => !el.classList.contains('hidden'));
  const settingsButton = page.locator('#settings-btn');
  await settingsButton.click();
  await page.waitForTimeout(300);
  const settingsVisible = await page.locator('#settings-overlay').evaluate((el) => !el.classList.contains('hidden'));
  console.log(JSON.stringify({ continentVisible, statsVisible, settingsVisible, errors }, null, 2));
  await browser.close();
})();
