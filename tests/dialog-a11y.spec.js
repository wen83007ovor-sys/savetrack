const { test, expect } = require('@playwright/test');
const { gotoApp } = require('./helpers');

test('custom dialogs trap focus, expose dialog roles, support Escape, and restore focus on close', async ({ page }) => {
  await gotoApp(page);
  await page.waitForFunction(() => typeof renderAll === 'function');

  await page.focus('#data-menu-btn');
  const resultPromise = page.evaluate(() => confirmDialog('Test message'));
  await page.waitForTimeout(100);

  const state = await page.evaluate(() => {
    const box = document.querySelector('.confirm-box');
    return {
      role: box.getAttribute('role'),
      ariaModal: box.getAttribute('aria-modal'),
      labelledElementText: document.getElementById(box.getAttribute('aria-labelledby'))?.textContent,
      activeTag: document.activeElement.tagName,
      activeIsInsideBox: box.contains(document.activeElement),
    };
  });
  expect(state.role).toBe('dialog');
  expect(state.ariaModal).toBe('true');
  expect(state.labelledElementText).toContain('Test message');
  expect(state.activeTag).toBe('BUTTON');
  expect(state.activeIsInsideBox).toBe(true);

  await page.keyboard.press('Escape');
  const result = await resultPromise;
  expect(result).toBe(false);

  const afterClose = await page.evaluate(() => ({
    overlayGone: !document.querySelector('.confirm-overlay'),
    focusRestored: document.activeElement.id,
  }));
  expect(afterClose.overlayGone).toBe(true);
  expect(afterClose.focusRestored).toBe('data-menu-btn');

  const resultPromise2 = page.evaluate(() => confirmDialog('Trap test'));
  await page.waitForTimeout(100);
  const firstFocused = await page.evaluate(() => document.activeElement.textContent);
  await page.keyboard.press('Tab');
  const secondFocused = await page.evaluate(() => document.activeElement.textContent);
  await page.keyboard.press('Tab');
  const wrapped = await page.evaluate(() => document.activeElement.textContent);
  expect(wrapped).toBe(firstFocused);
  expect(secondFocused).not.toBe(firstFocused);
  await page.keyboard.press('Escape');
  await resultPromise2;

  const alertPromise = page.evaluate(() => alertDialog('Alert test'));
  await page.waitForTimeout(100);
  const alertRole = await page.evaluate(() => document.querySelector('.confirm-box').getAttribute('role'));
  expect(alertRole).toBe('alertdialog');
  await page.keyboard.press('Escape');
  await alertPromise;
  const alertClosed = await page.evaluate(() => !document.querySelector('.confirm-overlay'));
  expect(alertClosed).toBe(true);
});
