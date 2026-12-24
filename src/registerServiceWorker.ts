/* eslint-disable import/no-unresolved */
import { registerSW } from 'virtual:pwa-register';

const UPDATE_INTERVAL_MS = 60 * 60 * 1000 * 24; // 24 h

async function checkForUpdate(
  swUrl: string,
  registration: ServiceWorkerRegistration,
) {
  if (registration.installing || !navigator.onLine) return;

  try {
    const resp = await fetch(swUrl, {
      cache: 'no-store',
      headers: { cache: 'no-store', 'cache-control': 'no-cache' },
    });
    if (resp.status === 200) await registration.update();
  } catch {
    // Ignore network errors, the SW will be updated later
  }
}

const updateSW = registerSW({
  immediate: true,

  // Update registered service worker every 24h and when the page is visible again
  onRegisteredSW(swUrl, registration) {
    if (!registration) return;

    setInterval(
      () => void checkForUpdate(swUrl, registration),
      UPDATE_INTERVAL_MS,
    );

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        void checkForUpdate(swUrl, registration);
      }
    });
  },

  onOfflineReady() {
    console.log('Service worker is ready to work offline.');
  },
});

export default updateSW;

export async function unregisterAllServiceWorkers() {
  if ('serviceWorker' in navigator) {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
      console.log('All service workers have been unregistered.');
    } catch (err) {
      console.warn('Error occurred while unregistering service workers', err);
    }
  }
}

if (import.meta.env.DEV) {
  void unregisterAllServiceWorkers();
}
