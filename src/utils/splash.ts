/** How long the name stays on screen when the app is first opened. */
const SPLASH_MS = 2000

/**
 * Fades out the splash that index.html paints before any JavaScript runs.
 * Call once the app has mounted; the splash still holds for its full time.
 */
export function dismissSplash() {
  const splash = document.getElementById('splash')
  if (!splash) return
  const wait = Math.max(0, SPLASH_MS - performance.now())
  window.setTimeout(() => {
    splash.classList.add('splash-out')
    window.setTimeout(() => splash.remove(), 450)
  }, wait)
}
