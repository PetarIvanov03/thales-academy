// @ts-check
// What all designs do in the same way. A page says where a part goes with data-block="name";
// how it looks is up to the CSS of the page. Everything under the first screen is the block "info", the same in all of them.
import * as data from './data.js'
import { DESIGNS } from './designs.js'

const { GROUPS, DAY, euro, plural } = data
const CLASSES = Array.from({ length: 12 }, (_, i) => i + 1)
const today = data.sofiaDay(new Date())

/** @param {unknown} text */
const esc = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c)
const store = {
  /** @param {string} key */
  get(key) { try { return localStorage.getItem('thales.' + key) } catch { return null } },
  /** @param {string} key @param {string | null} value */
  set(key, value) { try { value === null ? localStorage.removeItem('thales.' + key) : localStorage.setItem('thales.' + key, value) } catch {} }
}

// ---------- the chosen class ----------

const saved = Number(store.get('klass'))
let chosen = CLASSES.includes(saved) ? saved : 0
/** @type {((klass: number) => void)[]} */
const listeners = []

export const chosenClass = () => chosen
/** Calls back now and on every change. @param {(klass: number) => void} listener */
export function onClass(listener) { listeners.push(listener); listener(chosen) }
/** 0 forgets the choice. @param {number} klass */
export function choose(klass) {
  if (klass === chosen) return
  chosen = klass
  store.set('klass', klass ? String(klass) : null)
  for (const listener of listeners) listener(klass)
}

/** The classes of all children, when a page asks about more than one. @type {number[]} */
let family = []
/** @type {(() => void)[]} */
const familyListeners = []
/** @param {number[]} classes */
export function setFamily(classes) {
  family = classes
  for (const listener of familyListeners) listener()
}
const listed = new Intl.ListFormat('bg')
/** „7. и 4. клас“, or nothing for one child. */
const familyText = () => family.length > 1 ? `${listed.format(family.map(klass => klass + '.'))} клас` : ''

// ---------- movement ----------

const still = matchMedia('(prefers-reduced-motion: reduce)')
const SLIDE = 'cubic-bezier(0.32, 0.72, 0.24, 1)'
const OUT = 130 // ms for the old to leave
/** @type {WeakMap<Element, () => void>} */
const moving = new WeakMap()

/**
 * Changes what is inside an element softly: first the old fades out, then the new fades in, and the height glides meanwhile.
 * Never both at once: two texts on top of each other look like a mistake.
 * Written with the Web Animations API, because the CSS way (interpolate-size) is not in every browser yet.
 * @param {HTMLElement} el @param {() => void} change
 */
export function morph(el, change) {
  const from = el.getBoundingClientRect().height
  if (still.matches || !from || !el.childElementCount) return change()
  moving.get(el)?.()
  const ghost = /** @type {HTMLElement} */ (el.cloneNode(true))
  for (const node of [ghost, ...ghost.querySelectorAll('*')]) for (const name of ['name', 'for', 'aria-live', 'role']) node.removeAttribute(name)
  // The ids stay, because CSS may hang on them. The copy stands after the original, so getElementById still finds the original.
  ghost.setAttribute('aria-hidden', 'true')
  ghost.inert = true
  ghost.classList.add('ghost')
  ghost.style.cssText = `left:${el.offsetLeft}px;top:${el.offsetTop}px;width:${el.offsetWidth}px;height:${from}px`
  change()
  const to = el.getBoundingClientRect().height
  el.after(ghost)
  el.style.overflow = 'clip'
  const size = el.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 420, easing: SLIDE })
  const all = [size, ghost.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 420, easing: SLIDE }), ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: OUT, easing: 'ease-in', fill: 'forwards' }),
    ...[...el.children].map(child => child.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 420 - OUT, delay: OUT, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'backwards' }))]
  const end = () => { for (const one of all) one.cancel(); ghost.remove(); el.style.overflow = ''; moving.delete(el) }
  moving.set(el, end)
  size.onfinish = end
}

/** Opens or closes a question. A second tap turns it round from where it is. @param {HTMLDetailsElement} el @param {boolean} open */
function fold(el, open) {
  const from = el.getBoundingClientRect().height
  moving.get(el)?.()
  el.classList.toggle('is-open', open)
  el.open = true
  const to = open ? el.getBoundingClientRect().height : /** @type {HTMLElement} */ (el.querySelector('summary')).offsetHeight + 1
  const end = () => { size.cancel(); el.style.overflow = ''; moving.delete(el) }
  el.style.overflow = 'clip'
  const size = el.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: still.matches ? 1 : 420, easing: SLIDE, fill: 'forwards' })
  moving.set(el, end)
  size.onfinish = () => { el.open = open; end() }
}

// ---------- pieces of text ----------

/** @param {data.Group} group */
export const when = group => `${DAY[group.day]}, ${group.from} – ${group.to}`
/** @param {data.Group} group */
export const kind = group => group.name.split(', ')[1] ?? 'група'
/** „174 дни до НВО на 21 юни“, nothing when there is no exam or it is over. @param {number} klass */
function examLine(klass) {
  const exam = data.examFor(klass), days = data.daysToExam(klass, today)
  if (!exam || days === null || days < 0) return ''
  return `<p class="result-exam">${days ? `${plural(days, 'ден', 'дни')} до ${exam.short} на ${data.longDate(exam.date)}` : `${exam.short} е днес. Успех!`}</p>`
}

/** @param {number} klass */
function resultHtml(klass) {
  if (!klass) return `<p class="result-empty">Избери клас и ще видиш деня, часа и цената.</p>`
  const groups = data.groupsFor(klass)
  if (!groups.length) {
    const from = Math.min(...data.INDIVIDUAL.map(item => item.cents))
    return `<p class="result-lead"><b>За ${klass}. клас още няма група.</b> Сформираме я при поне двама ученици. Индивидуален урок има и сега, от ${euro(from)}.</p>${examLine(klass)}
      <p class="result-act"><a class="btn" href="#zapis" data-want="${klass}">Заяви интерес за ${klass}. клас</a></p>`
  }
  return `<ul class="hits">${groups.map(group => `<li>
      <span class="hit-when">${when(group)}</span>
      <span class="hit-kind">${esc(groups.length > 1 ? kind(group) : group.note)}</span>
      <span class="hit-price"><b>${euro(data.monthCents(group))}</b> на месец</span></li>`).join('')}</ul>${examLine(klass)}
    <p class="result-act"><a class="btn" href="#zapis" data-want="${klass}">Заяви място за ${klass}. клас</a>
      <button class="btn-quiet" type="button" data-course="${klass}">Какво включва</button></p>`
}

// ---------- blocks ----------

const links = [['grupi', 'Групи'], ['ceni', 'Цени'], ['usloviya', 'Условия'], ['vaprosi', 'Въпроси']].map(([id, word]) => `<a href="#${id}">${word}</a>`).join('')

let pickers = 0
/** @type {Record<string, (el: HTMLElement) => void>} */
const blocks = {
  picker(el) {
    const name = 'klass-' + ++pickers
    el.innerHTML = `<fieldset class="picker"><legend>${esc(el.dataset.legend ?? 'В кой клас е детето?')}</legend><div class="picker-row">${CLASSES.map(k =>
      `<label class="${data.groupsFor(k).length ? 'has-group' : ''}"><input type="radio" name="${name}" value="${k}" aria-label="${k}. клас"><span>${k}</span></label>`).join('')}</div></fieldset>`
    el.addEventListener('change', event => choose(Number(/** @type {HTMLInputElement} */ (event.target).value)))
    onClass(klass => { for (const input of el.querySelectorAll('input')) input.checked = Number(input.value) === klass })
  },
  /** With data-for="exam" it follows the exam on the screen, which is of 7th class when the chosen one has none. */
  result(el) {
    el.setAttribute('aria-live', 'polite')
    let last = -1
    onClass(klass => {
      const shown = el.dataset.for === 'exam' ? data.examClass(klass) : klass
      if (shown === last) return
      last = shown
      morph(el, () => { el.innerHTML = resultHtml(shown) })
    })
  },
  schedule(el) {
    el.classList.add('sched')
    el.innerHTML = /** @type {const} */ (['sat', 'sun']).map(day => `<section class="day" aria-label="${DAY[day]}"><h3>${DAY[day]}</h3><ol>${GROUPS.filter(g => g.day === day).map(g =>
      `<li><button type="button" class="slot" data-klass="${g.klass}" data-course="${g.klass}">
        <span class="slot-time">${g.from} – ${g.to}</span><span class="slot-name">${esc(g.name)}</span><span class="slot-price">${euro(data.monthCents(g))}<span> на месец</span></span></button></li>`).join('')}</ol></section>`).join('')
    onClass(klass => { for (const slot of el.querySelectorAll('.slot')) slot.classList.toggle('is-mine', Number(/** @type {HTMLElement} */ (slot).dataset.klass) === klass) })
  },
  family(el) {
    el.innerHTML = `<fieldset class="seg"><legend>Колко деца записваш?</legend><div>${[1, 2, 3].map(n =>
      `<label><input type="radio" name="children" value="${n}"${n === 1 ? ' checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset><div class="sum" aria-live="polite"></div><p class="form-note">${data.DISCOUNT_NOTE}</p>`
    const sum = /** @type {HTMLElement} */ (el.querySelector('.sum'))
    /** @param {number} n */
    const draw = n => {
      const { rows, total } = data.familyMonth(n)
      const names = ['Първо дете', 'Второ дете', 'Трето дете']
      sum.innerHTML = `<table><caption class="sr">Месечна такса</caption><tbody>${rows.map((row, i) =>
        `<tr><th scope="row">${names[i]}</th><td>${row.off ? `−${row.off}%` : `${data.LESSONS_A_MONTH} × ${euro(data.LESSON_CENTS)}`}</td><td>${euro(row.cents)}</td></tr>`).join('')}</tbody>
        <tfoot><tr><th scope="row" colspan="2">Общо на месец</th><td>${euro(total)}</td></tr></tfoot></table>`
    }
    el.addEventListener('change', event => morph(sum, () => draw(Number(/** @type {HTMLInputElement} */ (event.target).value))))
    draw(1)
  },
  prices(el) {
    /** @param {number} lessons */
    const month = lessons => `${euro(data.monthCents({ lessons }))} на месец`
    const rows = [
      ['Група, 90 мин.', '2 – 6 ученици', euro(data.LESSON_CENTS), month(1)],
      ['7. клас, разширена, 3 часа', '2 – 6 ученици', euro(2 * data.LESSON_CENTS), month(2)],
      ...data.INDIVIDUAL.map(item => [item.name, '1 ученик, 90 мин.', euro(item.cents), 'на урок']),
      ['Летен курс', 'по цените от 2026', `от ${euro(data.SUMMER_CENTS)}`, 'за целия курс']
    ]
    el.innerHTML = `<ul class="prices">${rows.map(([name, who, price, per]) =>
      `<li><span class="p-name">${name}</span><span class="p-who">${who}</span><b class="p-price">${price}</b><span class="p-per">${per}</span></li>`).join('')}</ul>`
  },
  exams(el) {
    el.innerHTML = `<ul class="exams">${data.EXAMS.map(exam => {
      const days = data.daysToExam(exam.klass, today) ?? -1
      return `<li data-klass="${exam.klass}"><span class="e-name">${exam.name}</span><span class="e-date">${data.longDate(exam.date)}</span><b class="e-left">${days > 0 ? plural(days, 'ден', 'дни') : days ? 'мина' : 'днес'}</b></li>`
    }).join('')}</ul><p class="form-note">${data.EXAMS.every(exam => (data.daysToExam(exam.klass, today) ?? -1) < 0) ? 'Новите дати излизат наесен.' : 'Датите са ориентировъчни. Точните са в заповедта на министерството.'}</p>`
    onClass(klass => { for (const row of el.querySelectorAll('li')) row.classList.toggle('is-mine', Number(row.dataset.klass) === klass) })
  },
  reviews(el) {
    el.innerHTML = `<div class="reviews">${data.REVIEWS.map(r => `<figure><blockquote>„${esc(r.text)}“</blockquote><figcaption>${esc(r.who)}</figcaption></figure>`).join('')}</div>`
  },
  faq(el) {
    el.innerHTML = `<div class="faq">${data.FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`
    const all = [...el.querySelectorAll('details')]
    el.addEventListener('click', event => {
      const summary = /** @type {HTMLElement} */ (event.target).closest('summary')
      if (!summary) return
      event.preventDefault()
      const mine = /** @type {HTMLDetailsElement} */ (summary.parentElement)
      for (const other of all) if (other !== mine && other.classList.contains('is-open')) fold(other, false)
      fold(mine, !mine.classList.contains('is-open'))
    })
  },
  problem(el) {
    /** @type {data.PROBLEMS[number] | undefined} */
    let shown
    onClass(klass => {
      const p = data.problemFor(klass)
      if (p === shown) return
      shown = p
      morph(el, () => {
        el.innerHTML = `<div class="problem"><p class="problem-text">${esc(p.text)}</p><div class="problem-answers">${p.answers.map((a, i) =>
          `<button type="button" data-answer="${i}">${esc(a)}</button>`).join('')}</div><div class="problem-say" role="status"><p>Избери отговор. Ако сбъркаш, има подсказка.</p></div></div>`
        el.dispatchEvent(new CustomEvent('answer', { detail: null, bubbles: true }))
      })
    })
    el.addEventListener('click', event => {
      const button = /** @type {HTMLElement} */ (event.target).closest('button')
      if (!button || !shown) return
      const { right, why, hint } = shown, isRight = Number(button.dataset.answer) === right
      button.classList.add(isRight ? 'is-right' : 'is-wrong')
      const say = /** @type {HTMLElement} */ (el.querySelector('.problem-say'))
      morph(say, () => { say.innerHTML = isRight ? `<p><b>Точно така.</b> ${esc(why)}</p>` : `<p><b>Още малко.</b> ${esc(hint)}</p>` })
      el.dispatchEvent(new CustomEvent('answer', { detail: isRight, bubbles: true }))
    })
  },
  contact(el) {
    el.innerHTML = `<ul class="contact">
      <li><a href="${data.PHONE.href}"><span>Телефон</span><b>${data.PHONE.text}</b></a></li>
      <li><a href="mailto:${data.MAIL}"><span>Имейл</span><b>${data.MAIL}</b></a></li>
      <li><a href="${data.MAP}" rel="noopener"><span>Адрес</span><b>бул. „Витоша“ 104, София</b></a></li></ul>`
  },
  form(el) {
    el.innerHTML = `<form class="form" novalidate>
      <div class="field"><label for="f-klass">Клас</label><select id="f-klass" name="klass" required><option value="">Избери клас</option>${CLASSES.map(k => `<option value="${k}">${k}. клас</option>`).join('')}<option value="?">Не знам</option></select><div class="err"><p id="e-klass"></p></div></div>
      <p class="form-family" aria-live="polite" hidden></p>
      <div class="field"><label for="f-name">Твоето име</label><input id="f-name" name="name" autocomplete="name" required maxlength="80" enterkeyhint="next"><div class="err"><p id="e-name"></p></div></div>
      <div class="field"><label for="f-phone">Телефон</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required maxlength="24" placeholder="088 123 4567" enterkeyhint="send"><div class="err"><p id="e-phone"></p></div></div>
      <button class="btn" type="submit">Искам да ми се обадите</button>
      <p class="form-note">Консултацията е безплатна. Мястото се пази чак след първата такса.</p></form><div class="form-done" role="status" tabindex="-1"></div>`
    const form = /** @type {HTMLFormElement} */ (el.querySelector('form'))
    const done = /** @type {HTMLElement} */ (el.querySelector('.form-done'))
    const select = /** @type {HTMLSelectElement} */ (form.querySelector('select'))
    const several = /** @type {HTMLElement} */ (form.querySelector('.form-family'))
    onClass(klass => { select.value = klass ? String(klass) : ''; if (klass) error('klass', '') })
    select.addEventListener('change', () => {
      const { value } = select
      choose(Number(value) || 0)
      select.value = value // „Не знам“ is no class, but it stays chosen
    })
    // With more children the line with all their classes stands in place of the one class.
    familyListeners.push(() => {
      const text = familyText()
      const field = /** @type {HTMLElement} */ (select.closest('.field'))
      field.hidden = Boolean(text)
      several.hidden = !text
      if (text) several.innerHTML = `За децата в <b>${text}</b>`
    })
    /** @param {string} name @param {string} message */
    function error(name, message) {
      const input = /** @type {HTMLInputElement} */ (form.elements.namedItem(name))
      const place = /** @type {HTMLElement} */ (form.querySelector('#e-' + name))
      if (message) place.textContent = message // stays while it folds away
      input.toggleAttribute('aria-invalid', Boolean(message))
      if (message) input.setAttribute('aria-describedby', place.id); else input.removeAttribute('aria-describedby')
      return message ? input : null
    }
    const check = {
      klass: () => error('klass', select.value || familyText() ? '' : 'Избери клас или „Не знам“.'),
      name: () => error('name', String(new FormData(form).get('name')).trim() ? '' : 'Напиши как да се обърнем към теб.'),
      phone: () => error('phone', data.isPhone(String(new FormData(form).get('phone'))) ? '' : 'Напиши телефон, например 088 123 4567.')
    }
    form.addEventListener('input', event => { const { name } = /** @type {HTMLInputElement} */ (event.target); if (name in check) error(name, '') })
    form.addEventListener('submit', event => {
      event.preventDefault()
      const wrong = [check.klass(), check.name(), check.phone()].find(Boolean)
      if (wrong) return wrong.focus()
      const phone = String(new FormData(form).get('phone')).trim()
      const about = familyText() || (Number(select.value) ? `${select.value}. клас` : '')
      morph(el, () => {
        form.hidden = true
        done.innerHTML = `<p><b>Това е макет и нищо не е изпратено.</b></p><p>В истинския сайт тук ще пише: „Получихме го. Ще ти се обадим на ${esc(phone)}${about && ` за ${about}`}.“</p>`
      })
      done.focus()
    })
  },
  terms(el) {
    el.innerHTML = `<dl class="terms">${data.TERMS.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
  },
  steps(el) {
    el.innerHTML = `<ol class="steps">${data.STEPS.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join('')}</ol>`
  },
  facts(el) {
    el.innerHTML = `<ul class="facts">${data.FACTS.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join('')}</ul>`
  },
  top(el) {
    el.innerHTML = `<div class="top-in"><a class="brand" href="#"><span class="mark" aria-hidden="true"></span>Академия Талес</a>
      <nav aria-label="Страница">${links}</nav><a class="btn" href="#zapis">Заяви място</a></div>`
  },
  /** Everything a parent asks, in the same order in every design. */
  info(el) {
    /** @param {string} id @param {string} title @param {string} lead @param {string} body */
    const part = (id, title, lead, body) => `<section class="part" id="${id}"><header><h2>${title}</h2><p>${lead}</p></header>${body}</section>`
    /** @param {string} title @param {string} name */
    const card = (title, name) => `<div class="card"><h3>${title}</h3><div data-block="${name}"></div></div>`
    el.innerHTML = `<div data-block="facts"></div><nav class="jump" aria-label="Раздели">${links}</nav>` +
      part('grupi', 'Групи и часове', 'Всяка седмица, в един и същ ден и час. Докосни група, за да видиш какво включва.', '<div data-block="schedule"></div>') +
      part('ceni', 'Цени', `Един месец е ${data.LESSONS_A_MONTH} занятия по 90 минути.`, `<div class="pair">${card('Колко струва', 'prices')}${card('Сметни за твоите деца', 'family')}</div>`) +
      part('usloviya', 'За родителите', 'Записване, отсъствия и дати на едно място.', `<div class="trio">${card('Как се записваш', 'steps')}${card('Плащане и отсъствия', 'terms')}${card('Дати на изпитите', 'exams')}</div>`) +
      part('hora', 'Кой преподава', 'Студенти по математика и информатика в Софийския университет, с педагогическа подготовка.',
        `<div class="pair"><img src="../img/team.webp" width="458" height="285" loading="lazy" alt="Тримата преподаватели в Академия Талес"><div class="card"><h3>Във всяко занятие</h3><ul class="ticks">${data.INSIDE.map(x => `<li>${x}</li>`).join('')}</ul></div></div><h3 class="over">Какво казват родители и ученици</h3><div data-block="reviews"></div>`) +
      part('vaprosi', 'Въпроси', 'Кратки отговори на честите въпроси.', '<div class="card" data-block="faq"></div>') +
      part('zapis', 'Заяви място', 'Остави телефон и ще ти се обадим. Консултацията е безплатна.', `<div class="pair">${'<div class="card" data-block="form"></div>'}${card('Или се свържи сега', 'contact')}</div>`)
  },
  bar(el) {
    el.className = 'bar'
    el.setAttribute('role', 'navigation')
    el.setAttribute('aria-label', 'Бърза връзка')
    el.innerHTML = `<a class="btn-quiet" href="${data.PHONE.href}">Обади се</a><a class="btn" href="#zapis">Заяви място</a>`
    const target = document.getElementById('zapis')
    if (target) new IntersectionObserver(([entry]) => el.classList.toggle('is-away', entry.isIntersecting)).observe(target)
  }
}

// ---------- the sheet with what a course includes ----------

const sheet = document.createElement('dialog')
sheet.className = 'sheet'
sheet.setAttribute('aria-labelledby', 'sheet-title')
document.body.append(sheet)

let closing = 0
/** Leaves the way it came. Closed only at the end, because not every browser can animate a dialog that is already closed. */
function hideSheet() {
  sheet.classList.remove('is-open')
  clearTimeout(closing)
  closing = setTimeout(() => sheet.close(), still.matches ? 0 : 420)
}
/** @param {number} klass */
export function openCourse(klass) {
  const groups = data.groupsFor(klass)
  const course = data.COURSES[/** @type {keyof typeof data.COURSES} */ (groups.length ? klass : 0)]
  sheet.innerHTML = `<div class="sheet-in"><header><h2 id="sheet-title">Математика за ${klass}. клас</h2><button type="button" class="x" aria-label="Затвори">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></header>
    <p>${course.lead}</p>
    ${groups.length ? `<ul class="hits">${groups.map(g => `<li><span class="hit-when">${when(g)}</span><span class="hit-kind">${esc(groups.length > 1 ? kind(g) : 'група')}, 2 – 6 ученици</span><span class="hit-price"><b>${euro(data.monthCents(g))}</b> на месец</span></li>`).join('')}</ul>` : ''}
    <div class="sheet-cols"><div><h3>За дете, което</h3><ul class="ticks">${course.fit.map(x => `<li>${x}</li>`).join('')}</ul></div>
    <div><h3>Включва</h3><ul class="ticks">${data.INSIDE.map(x => `<li>${x}</li>`).join('')}</ul></div></div>
    <p class="result-act"><a class="btn" href="#zapis" data-close>Заяви място</a></p></div>`
  clearTimeout(closing)
  if (!sheet.open) sheet.showModal()
  sheet.scrollTop = 0
  sheet.getBoundingClientRect() // the closed place is drawn first, so that there is something to move from
  sheet.classList.add('is-open')
  if (!history.state?.sheet) history.pushState({ sheet: true }, '')
}
/** @param {Event} event */
const closeSheet = event => {
  event.preventDefault()
  if (history.state?.sheet) history.back(); else hideSheet()
}
sheet.addEventListener('cancel', closeSheet)
sheet.addEventListener('click', event => {
  const target = /** @type {HTMLElement} */ (event.target)
  if (target === sheet || target.closest('.x')) closeSheet(event)
  if (target.closest('[data-close]')) {
    event.preventDefault()
    addEventListener('popstate', () => setTimeout(() => { location.hash = 'zapis'; document.getElementById('zapis')?.scrollIntoView() }), { once: true })
    closeSheet(event)
  }
})
addEventListener('popstate', () => { if (sheet.open) hideSheet() })
document.addEventListener('click', event => {
  const want = /** @type {HTMLElement} */ (event.target).closest?.('[data-want]')
  if (want instanceof HTMLElement) choose(Number(want.dataset.want)) // the form is for the class written on the button
  const button = /** @type {HTMLElement} */ (event.target).closest?.('[data-course]')
  if (!(button instanceof HTMLElement)) return
  const klass = Number(button.dataset.course)
  choose(klass)
  openCourse(klass)
})

// ---------- the strip that says this is a proposal ----------

const here = DESIGNS.findIndex(design => location.pathname.includes(`/${design.dir}/`))
if (here >= 0) {
  const strip = document.createElement('nav')
  strip.className = 'strip'
  strip.setAttribute('aria-label', 'Макети')
  const prev = DESIGNS.at(here - 1), next = DESIGNS[(here + 1) % DESIGNS.length]
  strip.innerHTML = `<a href="../">Всички</a><span>Макет ${DESIGNS[here].name}</span>
    <a href="../${prev?.dir}/" aria-label="Предишен макет: ${prev?.name}">‹</a><a href="../${next.dir}/" aria-label="Следващ макет: ${next.name}">›</a>`
  document.body.prepend(strip)
}

/** @param {ParentNode} root */
function fill(root) {
  for (const el of root.querySelectorAll('[data-block]:not([data-done])')) {
    if (!(el instanceof HTMLElement) || el.dataset.done) continue
    el.dataset.done = 'yes'
    blocks[el.dataset.block ?? '']?.(el)
    fill(el)
  }
}
fill(document)

// ---------- parts of the page ----------

const parts = [...document.querySelectorAll('.part')]
// The link of the part that is being read.
const reading = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    for (const link of document.querySelectorAll(`nav a[href="#${target.id}"]`)) link.toggleAttribute('aria-current', isIntersecting)
  }
}, { rootMargin: '-40% 0px -55% 0px' })
// Parts below the first screen come in softly, once.
const coming = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) if (isIntersecting) { target.classList.remove('is-waiting'); coming.unobserve(target) }
}, { rootMargin: '0px 0px -10% 0px' })
for (const part of parts) {
  reading.observe(part)
  if (!still.matches && part.getBoundingClientRect().top > innerHeight) { part.classList.add('is-waiting'); coming.observe(part) }
}
// The parts are made here, so the browser could not find the address of one of them by itself.
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
