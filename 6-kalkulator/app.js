// @ts-check
// The calculator: a number is the class of the last child, "+ дете" adds a child, C starts again.
import { choose, chosenClass, morph, onClass, openCourse, setFamily, when } from '../shared/core.js'
import { euro, familyMonth, groupsFor, LESSONS_A_MONTH, monthCents } from '../shared/data.js'

const MOST = 4
const screen = /** @type {HTMLElement} */ (document.getElementById('screen'))
const keys = /** @type {HTMLElement} */ (document.getElementById('keys'))
/** The class of every child, 0 when it is not chosen yet. */
let children = [chosenClass()]

keys.innerHTML = Array.from({ length: 12 }, (_, i) => `<button type="button" data-key="${i + 1}" aria-label="${i + 1}. клас">${i + 1}</button>`).join('') +
  `<button type="button" class="key-c" data-key="c" aria-label="Изчисти">C</button><button type="button" class="key-add" data-key="add">+ дете</button><a class="key-go" href="#zapis">Заяви</a>`

const long = groupsFor(7).find(group => group.lessons > 1)
const note = long ? `Разширената група за 7. клас е в ${when(long).replace('Събота', 'събота').replace('Неделя', 'неделя')}, и е ${euro(monthCents(long))}.` : ''

/** @param {number} klass */
function line(klass) {
  if (!klass) return 'кой клас?'
  const groups = groupsFor(klass)
  if (!groups.length) return 'група при поне двама ученици'
  const standard = groups.filter(group => group.lessons === 1)
  return standard.map(when).join(' или ')
}

function draw() {
  const { rows, total } = familyMonth(children.length)
  const known = children.every(Boolean)
  screen.innerHTML = `<ol>${children.map((klass, i) => `<li><b>${klass ? `${klass}. клас` : `${i + 1}. дете`}</b><span>${line(klass)}</span><em>${klass ? euro(rows[i].cents) : ''}${klass && rows[i].off ? `<small>−${rows[i].off}%</small>` : ''}</em></li>`).join('')}</ol>
    <p class="total"><span>на месец</span><output>${known ? euro(total) : '–'}</output></p>
    <p class="more">${children.includes(7) && note || `Месецът е ${LESSONS_A_MONTH} занятия по 90 минути.`}</p>`
  const last = children.at(-1)
  for (const key of keys.querySelectorAll('[data-key]')) key.toggleAttribute('data-on', /** @type {HTMLElement} */ (key).dataset.key === String(last))
}

/** @param {string} key */
function press(key) {
  if (key === 'add') { if (children.at(-1) && children.length < MOST) children.push(0) }
  else if (key === 'c') children = [0]
  else children[children.length - 1] = Number(key)
  update()
  if (key !== 'add') choose(children[children.length - 1])
}
function update() {
  setFamily(children.filter(Boolean))
  morph(screen, draw)
}
// The class can be changed lower on the page too, in the hours or in the form. Then it is for the last child.
onClass(klass => {
  if (!klass || klass === children.at(-1)) return
  children[children.length - 1] = klass
  update()
})
keys.addEventListener('click', event => {
  const key = /** @type {HTMLElement} */ (event.target).closest('[data-key]')
  if (key instanceof HTMLElement && key.dataset.key) press(key.dataset.key)
})
screen.addEventListener('click', () => { const last = children.at(-1); if (last) openCourse(last) })
draw()
