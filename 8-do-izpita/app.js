// @ts-check
// Days to the exam as one number, and every weekend until then as a dot in its month.
import { choose, morph, onClass } from '../shared/core.js'
import { daysToExam, examClass, examFor, EXAMS, groupsFor, longDate, plural, sofiaDay, weekendMonths } from '../shared/data.js'

const which = /** @type {HTMLElement} */ (document.getElementById('which'))
const count = /** @type {HTMLElement} */ (document.getElementById('count'))
const weeks = /** @type {HTMLElement} */ (document.getElementById('weeks'))
const monthName = new Intl.DateTimeFormat('bg-BG', { month: 'long', timeZone: 'UTC' })
const today = sofiaDay(new Date())

which.innerHTML = `<fieldset><legend>Кой изпит чакаш?</legend><div>${EXAMS.map(exam => `<label><input type="radio" name="exam" value="${exam.klass}"><span>${exam.klass}. клас</span></label>`).join('')}</div></fieldset>`
// A click too, not only a change: 7th class is marked before anybody has chosen, and a tap on it is a choice.
for (const type of ['click', 'change']) which.addEventListener(type, event => { if (event.target instanceof HTMLInputElement) choose(Number(event.target.value)) })

/** @param {number} klass a class with an exam */
function draw(klass) {
  for (const input of which.querySelectorAll('input')) input.checked = Number(input.value) === klass
  const exam = examFor(klass), days = daysToExam(klass, today)
  if (!exam || days === null) return
  if (days <= 0) {
    count.innerHTML = `<span>${days ? 'Изпитът мина. Новите дати излизат наесен.' : `${exam.short} е днес. Успех!`}</span>`
    weeks.textContent = ''
    return
  }
  count.innerHTML = `<b>${days}</b> <span>${days === 1 ? 'ден' : 'дни'} до ${exam.short}, ${longDate(exam.date)}</span>`
  const group = groupsFor(klass)[0]
  const months = weekendMonths(today, exam.date, group?.day ?? 'sat')
  const total = months.reduce((sum, [, n]) => sum + n, 0)
  /** @param {number} n */
  const dots = n => group ? plural(n, 'занятие', 'занятия') : plural(n, 'уикенд', 'уикенда')
  weeks.innerHTML = `<p>Дотогава има <b>${plural(total, 'уикенд', 'уикенда')}</b>, без да вадим ваканциите. ${group ? 'Всяка точка е едно занятие. ' : ''}Датата е ориентировъчна.</p>
    <ul class="months">${months.map(([month, n]) => `<li><span>${monthName.format(new Date(month + '-01'))}</span><i role="img" aria-label="${dots(n)}">${'<b></b>'.repeat(n)}</i></li>`).join('')}</ul>`
}
let last = 0
onClass(klass => {
  const shown = examClass(klass)
  if (shown === last) return
  last = shown
  morph(count, () => morph(weeks, () => draw(shown)))
})
