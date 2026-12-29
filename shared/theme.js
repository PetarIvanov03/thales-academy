// Runs before the first picture, so that the wrong theme is never seen. A plain script, not a module.
(() => {
  let t = null
  try { t = localStorage.getItem('thales.theme') } catch {}
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t
})()
