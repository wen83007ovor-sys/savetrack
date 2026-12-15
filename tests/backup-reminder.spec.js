const { test, expect } = require('@playwright/test');
const { gotoApp } = require('./helpers');

test('backup reminder banner shows only when there is meaningful data and no recent export, and snoozes on dismiss', async ({ page }) => {
  await gotoApp(page);
  await page.waitForFunction(() => typeof renderAll === 'function');

  let shown = await page.evaluate(() => {
    checkBackupReminder();
    return !!document.getElementById('backup-reminder-banner');
  });
  expect(shown).toBe(false);

  await page.evaluate(() => {
    entries.push({ id: 'e1', desc: 'test', amt: 10, date: toLocalDateStr(new Date()), cat: 'food' });
    saveEntries();
  });
  shown = await page.evaluate(() => {
    checkBackupReminder();
    return !!document.getElementById('backup-reminder-banner');
  });
  expect(shown).toBe(true);

  await page.click('#backup-reminder-banner .update-banner-btn');
  await page.waitForTimeout(100);
  let gone = await page.evaluate(() => !document.getElementById('backup-reminder-banner'));
  expect(gone).toBe(true);

  shown = await page.evaluate(() => {
    checkBackupReminder();
    return !!document.getElementById('backup-reminder-banner');
  });
  expect(shown).toBe(false);

  await page.evaluate(() => {
    localStorage.setItem('budget_backup_reminder_dismissed_at', new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString());
  });
  shown = await page.evaluate(() => {
    checkBackupReminder();
    return !!document.getElementById('backup-reminder-banner');
  });
  expect(shown).toBe(true);

  await page.evaluate(() => {
    document.getElementById('backup-reminder-banner')?.remove();
    localStorage.removeItem('budget_backup_reminder_dismissed_at');
    localStorage.setItem('budget_last_export_at', new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString());
  });
  shown = await page.evaluate(() => {
    checkBackupReminder();
    return !!document.getElementById('backup-reminder-banner');
  });
  expect(shown).toBe(false);

  await page.evaluate(() => {
    localStorage.setItem('budget_last_export_at', new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString());
    checkBackupReminder();
  });
  const beforeExport = await page.evaluate(() => !!document.getElementById('backup-reminder-banner'));
  expect(beforeExport).toBe(true);

  await page.evaluate(() => {
    const origCreateElement = document.createElement.bind(document);
    document.createElement = (tag) => {
      const el = origCreateElement(tag);
      if (tag === 'a') el.click = () => {};
      return el;
    };
    exportData();
    document.createElement = origCreateElement;
  });
  const afterExport = await page.evaluate(() => ({
    bannerGone: !document.getElementById('backup-reminder-banner'),
    lastExportRecorded: !!localStorage.getItem('budget_last_export_at'),
  }));
  expect(afterExport.bannerGone).toBe(true);
  expect(afterExport.lastExportRecorded).toBe(true);
});
