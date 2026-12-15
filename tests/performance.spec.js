const { test, expect } = require('@playwright/test');
const { gotoApp } = require('./helpers');

test.use({ timezoneId: 'Australia/Perth' });

test('week-index lookups stay correct and fast with 3 years of entries', async ({ page }) => {
  await gotoApp(page);
  await page.waitForFunction(() => typeof renderAll === 'function');

  const total = await page.evaluate(() => {
    for (let w = 0; w >= -156; w--) {
      const { monday } = getWeekDates(w);
      for (let d = 0; d < 4; d++) {
        const date = new Date(monday);
        date.setDate(date.getDate() + d);
        entries.push({ id: 'g' + w + '_' + d, desc: 'test', amt: 10 + d, date: toLocalDateStr(date), cat: 'food' });
      }
    }
    saveEntries();
    return entries.length;
  });
  expect(total).toBe(157 * 4);

  const mismatches = await page.evaluate(() => {
    let count = 0;
    for (let w = 0; w >= -156; w--) {
      const { monday, sunday } = getWeekDates(w);
      const manual = entries.filter((e) => {
        const d = new Date(e.date + 'T00:00:00');
        return d >= monday && d <= sunday;
      });
      const indexed = getWeekEntries(w);
      if (manual.length !== indexed.length) { count++; continue; }
      const manualIds = manual.map((e) => e.id).sort().join(',');
      const indexedIds = indexed.map((e) => e.id).sort().join(',');
      if (manualIds !== indexedIds) count++;
    }
    return count;
  });
  expect(mismatches).toBe(0);

  const perf = await page.evaluate(() => {
    const t0 = performance.now();
    getAutoAccumulatedSavings();
    const t1 = performance.now();
    getCarryoverBalance(0);
    const t2 = performance.now();
    renderAll();
    const t3 = performance.now();
    return {
      autoAccumulatedMs: t1 - t0,
      carryoverMs: t2 - t1,
      fullRenderMs: t3 - t2,
    };
  });
  expect(perf.autoAccumulatedMs).toBeLessThan(200);
  expect(perf.carryoverMs).toBeLessThan(200);
  expect(perf.fullRenderMs).toBeLessThan(500);
});
