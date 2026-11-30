/**
 * Keeps an already-open copy of the site up to date.
 *
 * A phone can keep the installed app or a browser tab alive for days. When it
 * comes back to the foreground we ask the server for the current page and, if
 * it points at a newer build than the one running, reload into it.
 */
const CHECK_EVERY_MS = 5 * 60 * 1000
const ENTRY = /\/assets\/index-[\w-]+\.js/

export function keepFresh() {
  if (!import.meta.env.PROD) return
  const running = document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src.match(ENTRY)?.[0]
  if (!running) return

  let lastCheck = Date.now()
  const check = async () => {
    if (document.visibilityState !== 'visible' || Date.now() - lastCheck < CHECK_EVERY_MS) return
    lastCheck = Date.now()
    try {
      const response = await fetch('/', { cache: 'no-store' })
      if (!response.ok) return
      const latest = (await response.text()).match(ENTRY)?.[0]
      if (latest && latest !== running) window.location.reload()
    } catch {
      // Offline or a flaky connection: keep running the build we have.
    }
  }
  document.addEventListener('visibilitychange', check)
  window.addEventListener('focus', check)
}
