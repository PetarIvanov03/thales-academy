// @ts-check
// One card for two people: the parent finds a group, the child solves a problem. The figures take part.
import { morph, onClass } from '../shared/core.js'

const who = /** @type {HTMLElement} */ (document.getElementById('who'))
const answer = /** @type {HTMLElement} */ (document.getElementById('answer'))
const group = /** @type {HTMLElement} */ (document.getElementById('group'))
const problem = /** @type {HTMLElement} */ (document.getElementById('problem'))
const friends = /** @type {SVGElement} */ (document.querySelector('.friends'))
const still = matchMedia('(prefers-reduced-motion: reduce)')

/** The figures go up one after the other. @param {number} height @param {number} time */
function hop(height, time) {
  if (still.matches) return
  friends.querySelectorAll('.f').forEach((figure, i) => figure.animate([
    { transform: 'none' }, { transform: 'scale(1.04, 0.94)', offset: 0.25 },
    { transform: `translateY(${-height}px) scale(0.98, 1.03)`, offset: 0.6 }, { transform: 'none' }
  ], { duration: time, delay: i * 80, easing: 'cubic-bezier(0.3, 0, 0.3, 1)' }))
}

who.addEventListener('change', event => {
  const child = /** @type {HTMLInputElement} */ (event.target).value === 'problem'
  morph(answer, () => { group.hidden = child; problem.hidden = !child })
  if (!child) friends.classList.remove('is-thinking')
})
let first = true
onClass(() => { if (!first) hop(9, 420); first = false })
problem.addEventListener('answer', event => {
  const right = /** @type {CustomEvent} */ (event).detail
  friends.classList.toggle('is-thinking', right === false)
  if (right) hop(26, 560)
})
