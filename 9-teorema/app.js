// @ts-check
// The theorem of Thales, drawn in the way of Oliver Byrne (1847): colours instead of letters.
const svg = /** @type {SVGSVGElement} */ (/** @type {unknown} */ (document.getElementById('circle')))
const slider = /** @type {HTMLInputElement} */ (document.getElementById('turn'))
const eq = /** @type {HTMLElement} */ (document.getElementById('eq'))
const eq2 = /** @type {HTMLElement} */ (document.getElementById('eq2'))
const O = { x: 200, y: 222 }, R = 180, WEDGE = 46

/** @param {number} deg @param {{x: number, y: number}} from @param {number} length */
const at = (deg, from, length) => ({ x: from.x + length * Math.cos(deg * Math.PI / 180), y: from.y - length * Math.sin(deg * Math.PI / 180) })
/** @param {{x: number, y: number}} p */
const p2 = p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`
/** A wedge between two directions. @param {{x: number, y: number}} c @param {number} a @param {number} b @param {string} colour */
const wedge = (c, a, b, colour) => `<path class="${colour}" d="M${p2(c)}L${p2(at(a, c, WEDGE))}A${WEDGE} ${WEDGE} 0 0 0 ${p2(at(b, c, WEDGE))}Z"/>`

function draw() {
  const turn = Number(slider.value)
  const A = { x: O.x - R, y: O.y }, B = { x: O.x + R, y: O.y }, C = at(turn, O, R)
  const alpha = turn / 2, beta = 90 - alpha
  svg.innerHTML = `
    <path class="arc" d="M${p2(A)}A${R} ${R} 0 0 1 ${p2(B)}"/>
    ${wedge(A, 0, alpha, 'blue')}${wedge(B, 180 - beta, 180, 'yellow')}
    ${wedge(C, 180 + alpha, 180 + turn, 'blue')}${wedge(C, 180 + turn, 270 + alpha, 'yellow')}
    <path class="line" d="M${p2(A)}L${p2(B)}L${p2(C)}Z"/><path class="line thin" d="M${p2(O)}L${p2(C)}"/>
    <circle class="hit" cx="${C.x}" cy="${C.y}" r="34"/><circle class="red dot" cx="${C.x}" cy="${C.y}" r="11"/>`
  const blue = '<svg class="w" aria-hidden="true"><use href="#w-blue"/></svg>', yellow = '<svg class="w" aria-hidden="true"><use href="#w-yellow"/></svg>'
  const a = Math.round(alpha), b = 90 - a
  eq.innerHTML = `${blue} ${a}° + ${yellow} ${b}° + ${blue} ${a}° + ${yellow} ${b}° = 180°`
  eq2.innerHTML = `Половината е при точката: ${blue} + ${yellow} = <b>90°</b>`
}

/** @param {PointerEvent} event */
function follow(event) {
  const box = svg.getBoundingClientRect()
  const scale = 400 / box.width
  const deg = Math.atan2(O.y - (event.clientY - box.top) * scale, (event.clientX - box.left) * scale - O.x) * 180 / Math.PI
  slider.value = String(deg < -90 ? 164 : Math.max(16, Math.min(164, deg)))
  draw()
}
svg.addEventListener('pointerdown', event => {
  if (!(event.target instanceof Element) || !event.target.matches('.hit, .dot')) return
  svg.setPointerCapture(event.pointerId)
  svg.addEventListener('pointermove', follow)
})
for (const end of ['pointerup', 'pointercancel']) svg.addEventListener(end, () => svg.removeEventListener('pointermove', follow))
slider.addEventListener('input', draw)
draw()
