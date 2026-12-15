const { test, expect } = require('@playwright/test');
const { gotoApp } = require('./helpers');

test.use({ timezoneId: 'Australia/Perth' });

test('Month tab pagination navigates back to the earliest week and returns to the present', async ({ page }) => {
  await gotoApp(page);
  await page.waitForFunction(() => typeof renderAll === 'function');

  await page.evaluate(() => {
    for (let w = 0; w >= -14; w--) {
      const { monday } = getWeekDates(w);
      entries.push({ id: 'synt' + w, desc: 'test', amt: 50, date: toLocalDateStr(monday), cat: 'food' });
    }
    saveEntries();
  });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => typeof renderAll === 'function');
  await page.evaluate(() => switchTab('month'));
  await page.waitForTimeout(200);

  const earliest = await page.evaluate(() => getEarliestEntryOffset());

  const page0 = await page.evaluate(() => ({
    offset: monthPageOffset,
    prevDisabled: document.getElementById('month-prev-btn').disabled,
    nextDisabled: document.getElementById('month-next-btn').disabled,
    weekCount: document.querySelectorAll('.month-week').length,
  }));
  expect(page0.offset).toBe(0);
  expect(page0.nextDisabled).toBe(true);
  expect(page0.weekCount).toBe(5);

  await page.click('#month-prev-btn');
  await page.waitForTimeout(100);
  const page1 = await page.evaluate(() => monthPageOffset);
  expect(page1).toBe(-5);

  let clicks = 0;
  while (!(await page.evaluate(() => document.getElementById('month-prev-btn').disabled)) && clicks < 20) {
    await page.click('#month-prev-btn');
    await page.waitForTimeout(50);
    clicks++;
  }
  const finalPage = await page.evaluate(() => monthPageOffset);
  expect(finalPage).toBeLessThanOrEqual(earliest);

  let nextClicks = 0;
  while (!(await page.evaluate(() => document.getElementById('month-next-btn').disabled)) && nextClicks < 20) {
    await page.click('#month-next-btn');
    await page.waitForTimeout(50);
    nextClicks++;
  }
  const backToZero = await page.evaluate(() => monthPageOffset);
  expect(backToZero).toBe(0);
});
