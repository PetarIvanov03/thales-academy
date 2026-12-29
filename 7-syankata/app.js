// @ts-check
// Thales and the pyramid: the sun falls at one angle on the stick and on the pyramid, so both triangles have the same shape.
// 146 m is the height of the pyramid of Cheops when it was built, the stick is 2 m.
const PYRAMID = 146, STICK = 2, HALF_BASE = 115
const svg = /** @type {SVGSVGElement} */ (/** @type {unknown} */ (document.getElementById('picture')))
const title = /** @type {HTMLElement} */ (document.querySelector('h1'))
const slider = /** @type {HTMLInputElement} */ (document.getElementById('sun'))
const numbers = /** @type {HTMLElement} */ (document.getElementById('numbers'))
const meters = new Intl.NumberFormat('bg-BG', { maximumFractionDigits: 1, minimumFractionDigits: 1 })
const whole = new Intl.NumberFormat('bg-BG', { maximumFractionDigits: 0 })

/** @param {number} n */
const r = n => n.toFixed(1)

function draw() {
  const width = svg.clientWidth, height = svg.clientHeight
  if (!width) return
  const angle = Number(slider.value) * Math.PI / 180
  const flat = 1 / Math.tan(angle)
  const small = width < 700
  const tall = small ? 104 : Math.min(200, height * 0.46)
  const ground = height - (small ? 52 : 64)
  const half = tall * HALF_BASE / PYRAMID
  const x = small ? half + 14 : width * 0.58
  const top = ground - tall
  const tip = x + tall * flat
  const stick = small ? 30 : 48
  const at = small ? width - stick * 1.250 - 34 : width * 0.86
  const stickTip = at + stick * flat
  const halo = small ? 34 : 54
  // The sun stands on the ray through the top of the pyramid, and on a wide screen never behind the title.
  const words = document.createRange()
  words.selectNodeContents(title)
  const left = width < 1024 ? 26 : words.getBoundingClientRect().right + halo + 12
  const far = Math.max(0, Math.min((x - left) / Math.cos(angle), (top - halo - 6) / Math.sin(angle), small ? 150 : 300))
  const sunX = x - Math.cos(angle) * far, sunY = top - Math.sin(angle) * far
  const y = ground + 24
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
  svg.innerHTML = `
    <path class="sand" d="M0 ${r(ground)}H${width}V${height}H0Z"/>
    <path class="shadow" d="M${r(x - half)} ${r(ground)}H${r(x + half)}L${r(tip)} ${r(ground + 14)}Z"/>
    <path class="shadow" d="M${r(at - 2)} ${r(ground)}H${r(at + 2)}L${r(stickTip)} ${r(ground + 7)}Z"/>
    <path class="ray" d="M${r(sunX)} ${r(sunY)}L${r(tip)} ${r(ground)}M${r(at - Math.cos(angle) * stick * 1.400)} ${r(ground - stick - Math.sin(angle) * stick * 1.400)}L${r(stickTip)} ${r(ground)}"/>
    <circle class="halo" cx="${r(sunX)}" cy="${r(sunY)}" r="${halo}"/><circle class="sun" cx="${r(sunX)}" cy="${r(sunY)}" r="${small ? 17 : 27}"/>
    <path class="lit" d="M${r(x)} ${r(top)}L${r(x - half)} ${r(ground)}H${r(x + half * 0.35)}Z"/><path class="dim" d="M${r(x)} ${r(top)}L${r(x + half * 0.35)} ${r(ground)}H${r(x + half)}Z"/>
    <path class="stick" d="M${r(at)} ${r(ground)}V${r(ground - stick)}"/>
    <path class="rule" d="M${r(x)} ${r(y - 5)}v10M${r(x)} ${r(y)}H${r(tip)}M${r(tip)} ${r(y - 5)}v10M${r(at)} ${r(y - 5)}v10M${r(at)} ${r(y)}H${r(stickTip)}M${r(stickTip)} ${r(y - 5)}v10"/>
    <text x="${r((x + tip) / 2)}" y="${r(y + 20)}">${whole.format(PYRAMID * flat)} м</text><text x="${r((at + stickTip) / 2)}" y="${r(y + 20)}">${meters.format(STICK * flat)} м</text>
    <text x="${r(at - 8)}" y="${r(ground - stick / 2 + 5)}" class="end">${STICK} м</text>`
  numbers.innerHTML = `Сянката на пирамидата е <b>${whole.format(PYRAMID / STICK)}</b> пъти по-дълга от тази на пръчката. Значи пирамидата е <b>${PYRAMID / STICK} × ${STICK} м = ${PYRAMID} м</b>.`
  document.documentElement.style.setProperty('--high', String((Number(slider.value) - 40) / 28))
}
slider.addEventListener('input', draw)
new ResizeObserver(draw).observe(svg)
document.fonts.ready.then(draw)
