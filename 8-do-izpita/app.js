// @ts-check
// Days to the exam as one number, and every weekend until then as a dot in its month.
import { choose, countdown, morph, onClass } from '../shared/core.js'
import { EXAMS, groupsFor, longDate, plural, sofiaDay } from '../shared/data.js'

const which = /** @type {HTMLElement} */ (document.getElementById('which'))
const count = /** @type {HTMLElement} */ (document.getElementById('count'))
const weeks = /** @type {HTMLElement} */ (document.getElementById('weeks'))
const monthName = new Intl.DateTimeFormat('bg-BG', { month: 'long', timeZone: 'UTC' })
const today = sofiaDay(new Date())

which.innerHTML = `<fieldset><legend>Кой изпит чакаш?</legend><div>${EXAMS.map(exam => `<label><input type="radio" name="exam" value="${exam.klass}"><span>${exam.klass}.\u00a0клас</span></label>`).join('')}</div></fieldset>`
which.addEventListener('change', event => choose(Number(/** @type {HTMLInputElement} */ (event.target).value)))

/** @param {number} klass */
function draw(klass) {
  const shown = EXAMS.some(exam => exam.klass === klass) ? klass : 7
  for (const input of which.querySelectorAll('input')) input.checked = Number(input.value) === shown
  const left = countdown(shown)
  if (!left) { count.textContent = 'Изпитът мина. Почивай си.'; weeks.textContent = ''; return }
  count.innerHTML = `<b>${left.days}</b> <span>${left.days === 1 ? 'ден' : 'дни'} до ${left.short}, ${longDate(left.date)}</span>`

  const day = groupsFor(shown)[0]?.day === 'sat' ? 6 : 0
  /** @type {Map<string, number>} */
  const months = new Map()
  for (let t = Date.parse(today) + 86_400_000; t < Date.parse(left.date); t += 86_400_000) {
    const date = new Date(t)
    const month = monthName.format(date)
    months.set(month, (months.get(month) ?? 0) + (date.getUTCDay() === day ? 1 : 0))
  }
  const total = [...months.values()].reduce((a, b) => a + b, 0)
  weeks.innerHTML = `<p>Дотогава има <b>${plural(total, 'уикенд', 'уикенда')}</b>, без да вадим ваканциите. Всяка точка е едно занятие.</p>
    <ul class="months">${[...months].filter(([, n]) => n).map(([month, n]) => `<li><span>${month}</span><i role="img" aria-label="${plural(n, 'занятие', 'занятия')}">${'<b></b>'.repeat(n)}</i></li>`).join('')}</ul>`
}
let last = 0
onClass(klass => {
  const shown = EXAMS.some(exam => exam.klass === klass) ? klass : 7
  if (shown === last) return
  last = shown
  morph(count, () => morph(weeks, () => draw(klass)))
})
