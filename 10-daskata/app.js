// @ts-check
// One question at a time. The answers are written on the board like a solved problem: given, wanted, solution, answer.
import { choose, chosenClass, kind, morph, onClass, openCourse, when } from '../shared/core.js'
import { euro, groupsFor, INDIVIDUAL, monthCents } from '../shared/data.js'

const solution = /** @type {HTMLElement} */ (document.getElementById('solution'))
const ask = /** @type {HTMLElement} */ (document.getElementById('ask'))

/** @typedef {{ klass?: number, goal?: string, how?: string }} Given */
/** @type {Given} */
let given = chosenClass() ? { klass: chosenClass() } : {}

/** @param {number} klass @returns {[string, string][]} */
const goals = klass => [
  ['gaps', 'да навакса пропуски'],
  ['school', 'да върви с материала'],
  ...(/** @type {[string, string][]} */ (klass === 12 ? [['exam', 'матура или прием']] : [4, 7, 10].includes(klass) ? [['exam', 'да се готви за НВО']] : []))
]
/** @type {[string, string][]} */
const HOW = [['group', 'в малка група'], ['alone', 'сам с учител'], ['online', 'онлайн']]

/** The group that fits the goal: more time for gaps in 7th class, the advanced one for an exam in 12th. @param {number} klass @param {string} goal */
function pick(klass, goal) {
  const groups = groupsFor(klass)
  if (klass === 7) return groups.find(group => group.lessons === (goal === 'gaps' ? 2 : 1))
  if (klass === 12) return groups.find(group => group.id === (goal === 'exam' ? '12b' : '12a'))
  return groups[0]
}

/** @param {Required<Given>} g @returns {{ why: string, answer: string }} */
function solve({ klass, goal, how }) {
  if (how !== 'group') {
    const item = INDIVIDUAL[how === 'alone' ? 0 : 1]
    return { why: 'един ученик, 90 минути, по негово темпо', answer: `${euro(item.cents)} на урок, в удобен за теб час` }
  }
  const group = pick(klass, goal)
  if (!group) return { why: 'още няма група, тръгва при двама ученици', answer: 'заяви интерес, ще те потърсим' }
  const why = group.lessons === 2 ? 'за пропуски трябва време, значи 3 часа' : group.name.includes(',') ? `подходящата група е ${kind(group)}` : 'има точно една група за този клас'
  return { why, answer: `${when(group)}, ${euro(monthCents(group))} на месец` }
}

function draw() {
  const { klass, goal, how } = given
  const list = klass ? goals(klass) : []
  const facts = [klass && `${klass}.\u00a0клас`, goal && list.find(([id]) => id === goal)?.[1], how && HOW.find(([id]) => id === how)?.[1]].filter(Boolean)
  const done = klass && goal && how ? solve({ klass, goal, how }) : null
  solution.innerHTML = `<p><b>Дадено:</b> ${facts.length ? facts.join(', ') : '…'}</p><p><b>Търси се:</b> ден, час и цена</p>${done ? `<p><b>Решение:</b> ${done.why}</p><p><b>Отговор:</b> <mark>${done.answer}</mark></p>` : ''}`
  const again = klass ? '<button type="button" class="again" data-back>Назад</button>' : ''
  const step = !klass ? 1 : !goal ? 2 : 3
  if (done) {
    ask.innerHTML = `<div class="act"><a class="btn" href="#zapis">Заяви</a><button type="button" class="btn-quiet" data-more>Какво включва</button>${again}</div>`
    return
  }
  /** @type {[string, [string, string][]]} */
  const [question, options] = !klass ? ['В кой клас е детето?', Array.from({ length: 12 }, (_, i) => /** @type {[string, string]} */ ([String(i + 1), String(i + 1)]))] : !goal ? ['Какво иска?', list] : ['Как предпочита?', HOW]
  ask.innerHTML = `<p class="step">Въпрос ${step} от 3</p><h2 tabindex="-1">${question}</h2><div class="${klass ? 'words' : 'numbers'}">${options.map(([id, word]) => `<button type="button" data-value="${id}"${klass ? '' : ` aria-label="${word}. клас"`}>${word}</button>`).join('')}</div>${again}`
}

ask.addEventListener('click', event => {
  const target = /** @type {HTMLElement} */ (event.target)
  const value = target.closest('[data-value]')?.getAttribute('data-value')
  if (target.closest('[data-more]')) return openCourse(given.klass ?? 7)
  if (target.closest('[data-back]')) {
    if (given.how) delete given.how; else if (given.goal) delete given.goal; else { given = {}; choose(0) }
  } else if (value) {
    if (!given.klass) { given.klass = Number(value); choose(given.klass) } else if (!given.goal) given.goal = value; else given.how = value
  } else return
  morph(solution, () => morph(ask, draw))
  const next = /** @type {HTMLElement | null} */ (ask.querySelector('h2, .btn'))
  next?.focus({ preventScroll: true })
})
// The class can be changed lower on the page too, in the hours or in the form. Then the questions go on from there.
onClass(klass => {
  if (klass === (given.klass ?? 0)) return
  given = klass ? { klass } : {}
  morph(solution, () => morph(ask, draw))
})
draw()
