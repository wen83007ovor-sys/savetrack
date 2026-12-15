const { test, expect } = require('@playwright/test');
const { gotoApp } = require('./helpers');

test('only one goal can have autoAccumulate enabled at a time, including after loading corrupted data', async ({ page }) => {
  await gotoApp(page);
  await page.waitForFunction(() => typeof renderAll === 'function');

  await page.evaluate(() => { switchTab('goals'); addGoal(); addGoal(); });
  await page.waitForTimeout(200);

  const ids = await page.evaluate(() => goals.map((g) => g.id));
  expect(ids.length).toBe(2);

  await page.evaluate((id) => updateGoal(id, 'autoAccumulate', true), ids[0]);
  await page.waitForTimeout(100);
  let state = await page.evaluate(() => goals.map((g) => g.autoAccumulate));
  expect(state).toEqual([true, false]);

  await page.evaluate((id) => updateGoal(id, 'autoAccumulate', true), ids[1]);
  await page.waitForTimeout(100);
  state = await page.evaluate(() => goals.map((g) => g.autoAccumulate));
  expect(state).toEqual([false, true]);

  const checkboxStates = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.goal-auto-row input[type=checkbox]')).map((c) => c.checked)
  );
  expect(checkboxStates).toEqual([false, true]);

  await page.evaluate(() => {
    const g = JSON.parse(localStorage.getItem('budget_goals'));
    g.forEach((x) => { x.autoAccumulate = true; });
    localStorage.setItem('budget_goals', JSON.stringify(g));
  });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => typeof renderAll === 'function');
  const normalized = await page.evaluate(() => goals.map((g) => g.autoAccumulate));
  expect(normalized).toEqual([true, false]);
});
