const { test, expect } = require('@playwright/test');
const { gotoApp } = require('./helpers');

test.use({ timezoneId: 'Australia/Perth' });

test('editing a logged entry updates it in place, cancel discards, and tab switch resets edit mode', async ({ page }) => {
  await gotoApp(page);
  await page.waitForFunction(() => typeof renderAll === 'function');

  await page.fill('#inp-desc', 'Original desc');
  await page.fill('#inp-amt', '50');
  await page.click('.btn-add');
  await page.waitForTimeout(200);

  const afterAdd = await page.evaluate(() => entries.map((e) => ({ desc: e.desc, amt: e.amt })));
  expect(afterAdd).toEqual([{ desc: 'Original desc', amt: 50 }]);

  await page.click('.e-edit');
  await page.waitForTimeout(200);

  const editState = await page.evaluate(() => ({
    descVal: document.getElementById('inp-desc').value,
    amtVal: document.getElementById('inp-amt').value,
    cancelVisible: document.getElementById('cancel-edit-btn').style.display !== 'none',
    boxClass: document.getElementById('add-box').className,
  }));
  expect(editState.descVal).toBe('Original desc');
  expect(editState.amtVal).toBe('50');
  expect(editState.cancelVisible).toBe(true);
  expect(editState.boxClass).toContain('editing');

  await page.fill('#inp-desc', 'Edited desc');
  await page.fill('#inp-amt', '75');
  await page.click('#add-entry-btn');
  await page.waitForTimeout(200);

  const afterEdit = await page.evaluate(() => ({
    count: entries.length,
    entry: entries[0],
    cancelVisible: document.getElementById('cancel-edit-btn').style.display !== 'none',
  }));
  expect(afterEdit.count).toBe(1);
  expect(afterEdit.entry.desc).toBe('Edited desc');
  expect(afterEdit.entry.amt).toBe(75);
  expect(afterEdit.cancelVisible).toBe(false);

  await page.click('.e-edit');
  await page.waitForTimeout(100);
  await page.fill('#inp-desc', 'Should be discarded');
  await page.click('#cancel-edit-btn');
  await page.waitForTimeout(100);
  const afterCancel = await page.evaluate(() => ({
    entryDesc: entries[0].desc,
    descInpVal: document.getElementById('inp-desc').value,
    cancelVisible: document.getElementById('cancel-edit-btn').style.display !== 'none',
  }));
  expect(afterCancel.entryDesc).toBe('Edited desc');
  expect(afterCancel.cancelVisible).toBe(false);

  await page.click('.e-edit');
  await page.waitForTimeout(100);
  await page.evaluate(() => switchTab('goals'));
  await page.waitForTimeout(100);
  await page.evaluate(() => switchTab('week'));
  await page.waitForTimeout(100);
  const afterTabSwitch = await page.evaluate(() => ({
    editingEntryId: typeof editingEntryId !== 'undefined' ? editingEntryId : 'undefined',
  }));
  expect(afterTabSwitch.editingEntryId).toBeNull();
});
