// @ts-check
// Thales and the pyramid: the sun falls at one angle on the stick and on the pyramid, so both triangles have the same shape.
// 146 m is the height of the pyramid of Cheops when it was built, the stick is 2 m.
const PYRAMID = 146, STICK = 2, HALF_BASE = 115
// Above 51 degrees the shadow stays under the pyramid itself and there is nothing to measure.
const LOW = 38, HIGH = 50
const svg = /** @type {SVGSVGElement} */ (/** @type {unknown} */ (document.getElementById('picture')))
const title = /** @type {HTMLElement} */ (document.querySelector('h1'))
const slider = /** @type {HTMLInputElement} */ (document.getElementById('sun'))
slider.min = String(LOW)
slider.max = String(HIGH)
const numbers = /** @type {HTMLElement} */ (document.getElementById('numbers'))
const isWide = matchMedia('(min-width: 1024px)') // the same question as in the CSS, clientWidth is without the scrollbar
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
  const x = small ? half + 14 : width * (isWide.matches ? 0.55 : 0.4)
  const top = ground - tall
  const tip = x + tall * flat
  const stick = small ? 30 : 48
  const at = small ? width - stick * 1.280 - 24 : width * 0.86
  const stickTip = at + stick * flat
  const halo = small ? 34 : 54
  // The sun stands on the ray through the top of the pyramid, and on a wide screen never behind the title.
  const words = document.createRange()
  words.selectNodeContents(title)
  const left = !isWide.matches ? 26 : words.getBoundingClientRect().right + halo + 12
  const far = Math.max(0, Math.min((x - left) / Math.cos(angle), (top - halo - 6) / Math.sin(angle), small ? 150 : 300))
  const sunX = x - Math.cos(angle) * far, sunY = top - Math.sin(angle) * far
  const y = ground + 26
  const cos = Math.cos(angle), sin = Math.sin(angle)
  // The light comes from far away, so the ray over the stick has no beginning: it fades in.
  const long = stick * (small ? 2 : 3)
  const fromX = at - cos * long, fromY = ground - stick - sin * long
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
  svg.innerHTML = `
    <defs>
      <radialGradient id="glow"><stop class="glow-stop" offset="0.45"/><stop class="glow-stop" offset="1" stop-opacity="0"/></radialGradient>
      <linearGradient id="light" gradientUnits="userSpaceOnUse" x1="${r(fromX)}" y1="${r(fromY)}" x2="${r(at)}" y2="${r(ground - stick)}"><stop class="ray-stop" offset="0" stop-opacity="0"/><stop class="ray-stop" offset="0.8"/></linearGradient>
      <linearGradient id="sunlight" gradientUnits="userSpaceOnUse" x1="${r(sunX)}" y1="${r(sunY)}" x2="${r(x)}" y2="${r(top)}"><stop class="ray-stop" offset="0" stop-opacity="0"/><stop class="ray-stop" offset="0.6"/></linearGradient>
    </defs>
    <path class="sand" d="M0 ${r(ground)}H${width}V${height}H0Z"/>
    <path class="shadow" d="M${r(x + half * 0.35)} ${r(ground)}H${r(tip)}L${r(tip - 12)} ${r(ground + 7)}H${r(x + half * 0.35 + 12)}Z"/>
    <path class="shadow" d="M${r(at - 2)} ${r(ground)}H${r(stickTip)}L${r(stickTip - 7)} ${r(ground + 4)}H${r(at - 2)}Z"/>
    <path class="ray" stroke="url(#sunlight)" d="M${r(sunX)} ${r(sunY)}L${r(tip)} ${r(ground)}"/>
    <path class="ray" stroke="url(#light)" d="M${r(fromX)} ${r(fromY)}L${r(stickTip)} ${r(ground)}"/>
    <circle class="halo" cx="${r(sunX)}" cy="${r(sunY)}" r="${halo}"/><circle class="sun" cx="${r(sunX)}" cy="${r(sunY)}" r="${small ? 17 : 27}"/>
    <path class="lit" d="M${r(x)} ${r(top)}L${r(x - half)} ${r(ground)}H${r(x + half * 0.35)}Z"/><path class="dim" d="M${r(x)} ${r(top)}L${r(x + half * 0.35)} ${r(ground)}H${r(x + half)}Z"/>
    <path class="stick" d="M${r(at)} ${r(ground)}V${r(ground - stick)}"/>
    <path class="rule" d="M${r(x)} ${r(y - 5)}v10M${r(x)} ${r(y)}H${r(tip)}M${r(tip)} ${r(y - 5)}v10M${r(at)} ${r(y - 5)}v10M${r(at)} ${r(y)}H${r(stickTip)}M${r(stickTip)} ${r(y - 5)}v10"/>
    <text x="${r((x + tip) / 2)}" y="${r(y + 20)}">${whole.format(PYRAMID * flat)} м</text><text x="${r((at + stickTip) / 2)}" y="${r(y + 20)}">${meters.format(STICK * flat)} м</text>
    <text x="${r(at - 8)}" y="${r(ground - stick / 2 + 5)}" class="end">${STICK} м</text>`
  numbers.innerHTML = `Сянката на пирамидата е <b>${whole.format(PYRAMID / STICK)}</b> пъти по-дълга от тази на пръчката. Значи пирамидата е <b>${PYRAMID / STICK} × ${STICK} м = ${PYRAMID} м</b>.`
  document.documentElement.style.setProperty('--high', String((Number(slider.value) - LOW) / (HIGH - LOW)))
}
slider.addEventListener('input', draw)
new ResizeObserver(draw).observe(svg)
document.fonts.ready.then(draw)
