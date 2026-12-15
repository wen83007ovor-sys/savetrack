// The sandbox's pre-installed Chromium binary predates the @playwright/test driver it's
// paired with here, and their browser-context storage partitioning doesn't fully isolate
// service worker registrations between tests as a result: a worker registered by an earlier
// test in the same run can end up "controlling" a later test's page and reloading it out from
// under the test. Routing sw.js to abort() stops a *new* registration from this page, but a
// stale one from another test can still claim control later, so also neutralize the
// `navigator.serviceWorker` object itself before the app's own script runs.
async function disableServiceWorker(page) {
  await page.addInitScript(() => {
    if (!('serviceWorker' in navigator)) return;
    Object.defineProperty(navigator, 'serviceWorker', {
      configurable: true,
      value: {
        register: () => Promise.reject(new Error('disabled in tests')),
        getRegistrations: () => Promise.resolve([]),
        addEventListener: () => {},
        removeEventListener: () => {},
      },
    });
  });
  await page.route('**/sw.js', (route) => route.abort());
}

async function gotoApp(page) {
  await disableServiceWorker(page);
  await page.goto('/');
}

module.exports = { gotoApp, disableServiceWorker };
