const { test, expect } = require('@playwright/test');
const { disableServiceWorker } = require('./helpers');

test('cross-tab sync reloads immediately when idle, and defers until focus is lost while editing', async ({ context }) => {
  const page1 = await context.newPage();
  const page2 = await context.newPage();
  await disableServiceWorker(page1);
  await disableServiceWorker(page2);
  await page1.goto('/', { waitUntil: 'networkidle' });
  await page2.goto('/', { waitUntil: 'networkidle' });
  await page1.waitForFunction(() => typeof renderAll === 'function');
  await page2.waitForFunction(() => typeof renderAll === 'function');

  const reloadedPromise = page2.waitForEvent('load', { timeout: 5000 }).then(() => true).catch(() => false);
  await page1.fill('#inp-desc', 'Sync test');
  await page1.fill('#inp-amt', '20');
  await page1.click('.btn-add');
  const reloaded = await reloadedPromise;
  expect(reloaded).toBe(true);
  await page2.waitForFunction(() => typeof renderAll === 'function');
  const tab2Entries = await page2.evaluate(() => entries.length);
  expect(tab2Entries).toBe(1);

  await page2.focus('#inp-desc');
  await page2.fill('#inp-desc', 'in progress typing');
  await page1.fill('#inp-desc', 'Second entry');
  await page1.fill('#inp-amt', '5');
  await page1.click('.btn-add');
  await page2.waitForTimeout(500);
  const stillTyping = await page2.evaluate(() => document.getElementById('inp-desc').value);
  expect(stillTyping).toBe('in progress typing');
  const pending = await page2.evaluate(() => pendingCrossTabSync);
  expect(pending).toBe(true);

  const reloadedPromise2 = page2.waitForEvent('load', { timeout: 5000 }).then(() => true).catch(() => false);
  await page2.evaluate(() => document.getElementById('inp-desc').blur());
  const reloaded2 = await reloadedPromise2;
  expect(reloaded2).toBe(true);
  await page2.waitForFunction(() => typeof renderAll === 'function');
  const tab2EntriesAfter = await page2.evaluate(() => entries.length);
  expect(tab2EntriesAfter).toBe(2);
});
