const { test, expect } = require('@playwright/test');
const { gotoApp } = require('./helpers');

test('storage-failure warning banner appears on write failure, dismisses, and reappears on the next failure', async ({ page }) => {
  await gotoApp(page);
  await page.waitForFunction(() => typeof renderAll === 'function');
  await page.waitForTimeout(300);

  const before = await page.evaluate(() => !!document.getElementById('storage-warning-banner'));
  expect(before).toBe(false);

  await page.evaluate(() => {
    Storage.prototype.setItem = function () { throw new DOMException('QuotaExceededError'); };
  });

  await page.evaluate(() => {
    document.getElementById('inp-desc').value = 'test';
    document.getElementById('inp-amt').value = '12';
  });
  await page.click('.btn-add');
  await page.waitForTimeout(300);

  const after = await page.evaluate(() => !!document.getElementById('storage-warning-banner'));
  expect(after).toBe(true);

  await page.click('#storage-warning-banner .update-banner-btn');
  await page.waitForTimeout(100);
  const afterDismiss = await page.evaluate(() => !!document.getElementById('storage-warning-banner'));
  expect(afterDismiss).toBe(false);

  await page.evaluate(() => {
    document.getElementById('inp-desc').value = 'test2';
    document.getElementById('inp-amt').value = '5';
  });
  await page.click('.btn-add');
  await page.waitForTimeout(300);
  const reappear = await page.evaluate(() => !!document.getElementById('storage-warning-banner'));
  expect(reappear).toBe(true);
});
