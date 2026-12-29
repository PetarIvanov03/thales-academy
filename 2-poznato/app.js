// @ts-check
// One view at a time, like the settings of a phone. The address says which one, so Back and sharing work.
const views = /** @type {HTMLElement[]} */ ([...document.querySelectorAll('.view')])
const tabs = /** @type {HTMLAnchorElement[]} */ ([...document.querySelectorAll('.tabs a')])
/** @type {Record<string, number>} */
const places = {}
let current = ''

function show() {
  const wanted = location.hash.slice(1)
  const next = views.some(view => view.id === wanted) ? wanted : 'grupi'
  if (next === current) return
  if (current) places[current] = scrollY
  for (const view of views) view.classList.toggle('is-here', view.id === next)
  for (const tab of tabs) tab.hash === '#' + next ? tab.setAttribute('aria-current', 'page') : tab.removeAttribute('aria-current')
  const first = current === ''
  current = next
  if (!first) requestAnimationFrame(() => scrollTo({ top: places[next] ?? 0, behavior: 'instant' }))
}
document.documentElement.classList.add('has-views')
addEventListener('hashchange', show)
show()
