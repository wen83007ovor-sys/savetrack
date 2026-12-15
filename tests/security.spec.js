const { test, expect } = require('@playwright/test');
const { gotoApp } = require('./helpers');

test('sanitizeImportedData coerces numeric fields and strips XSS payloads on import', async ({ page }) => {
  await gotoApp(page);
  await page.waitForFunction(() => typeof renderAll === 'function');

  const payload = '"><img src=x onerror="window.__xss_fired=true">';
  const maliciousBackup = {
    _app: 'saving-plan',
    _version: 1,
    _exportedAt: new Date().toISOString(),
    data: {
      budget_settings: JSON.stringify({
        savingsTarget: 150,
        bills: [{ id: 'b1', emoji: '📦', name: 'Test', amt: payload, freq: 'monthly' }],
        incomeSources: [{ id: 'i1', emoji: '💼', name: 'Job', amt: payload, freq: 'weekly' }],
        savingsAdjustment: payload,
      }),
      budget_goals: JSON.stringify([
        { id: 'g1', emoji: '🏠', name: 'House', targetAmt: payload, savedAmt: payload, autoAccumulate: false },
      ]),
      budget_networth: JSON.stringify({
        assets: [{ id: 'a1', emoji: '💰', name: 'Cash', amt: payload }],
        liabilities: [],
        updatedAt: new Date().toISOString(),
      }),
      budget_extra_deposits: JSON.stringify({ '2026-06-08': [{ id: 'x1', desc: 'Gov', amt: payload, spread: true, toSavings: false }] }),
      budget_var_expenses: JSON.stringify({ '2026-06-08': [{ id: 'v1', desc: 'Childcare', amt: payload, spread: false }] }),
      budget_entries: JSON.stringify([{ id: 'e1', desc: 'Test', amt: payload, date: '2026-06-08', cat: 'food' }]),
    },
  };

  await page.evaluate((backup) => {
    const sanitized = sanitizeImportedData(backup.data);
    DATA_KEYS.forEach((k) => { if (sanitized[k] !== undefined) safeSet(k, sanitized[k]); });
  }, maliciousBackup);

  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => typeof renderAll === 'function');

  for (const tab of ['bills', 'goals', 'networth', 'week']) {
    await page.evaluate((t) => switchTab(t), tab);
    await page.waitForTimeout(200);
  }

  const fired = await page.evaluate(() => window.__xss_fired === true);
  expect(fired).toBe(false);

  const check = await page.evaluate(() => ({
    billAmt: settings.bills[0].amt,
    incomeAmt: settings.incomeSources[0].amt,
    savingsAdjustment: settings.savingsAdjustment,
    goalTarget: goals[0].targetAmt,
    goalSaved: goals[0].savedAmt,
    assetAmt: assets[0].amt,
    entryAmt: entries[0].amt,
  }));
  for (const value of Object.values(check)) {
    expect(value).toBe(0);
  }
});
