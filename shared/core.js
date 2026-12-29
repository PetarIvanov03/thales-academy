// @ts-check
// What all ten designs do in the same way. A page says where a part goes with data-block="name";
// how it looks is up to the CSS of the page.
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
/** @param {number} klass */
export function choose(klass) {
  if (klass === chosen) return
  chosen = klass
  store.set('klass', String(klass))
  for (const listener of listeners) listener(klass)
}

// ---------- pieces of text ----------

/** @param {data.Group} group */
export const when = group => `${DAY[group.day]}, ${group.from} – ${group.to}`
/** @param {data.Group} group */
export const kind = group => group.name.split(', ')[1] ?? 'група'
/** @param {number} klass */
export function countdown(klass) {
  const exam = data.examFor(klass)
  if (!exam) return null
  const days = data.daysBetween(today, exam.date)
  return days > 0 ? { ...exam, days, lessons: data.weekendsBetween(today, exam.date, groupDay(klass)) } : null
}
/** @param {number} klass */
const groupDay = klass => data.groupsFor(klass)[0]?.day ?? 'sat'

/** @param {number} klass */
function resultHtml(klass) {
  if (!klass) return `<p class="result-empty">Избери клас и ще видиш деня, часа и цената.</p>`
  const groups = data.groupsFor(klass)
  const exam = countdown(klass)
  const days = exam ? `<p class="result-exam">${plural(exam.days, 'ден', 'дни')} до ${exam.short} на ${data.longDate(exam.date)}</p>` : ''
  if (!groups.length) {
    return `<p class="result-lead"><b>За ${klass}. клас още няма група.</b> Сформираме я при поне двама ученици. Индивидуален урок има и сега, от 25 €.</p>${days}
      <p class="result-act"><a class="btn" href="#zapis">Заяви интерес за ${klass}. клас</a></p>`
  }
  return `<ul class="hits">${groups.map(group => `<li>
      <span class="hit-when">${when(group)}</span>
      <span class="hit-kind">${esc(groups.length > 1 ? kind(group) : group.note)}</span>
      <span class="hit-price"><b>${euro(data.monthCents(group))}</b> на месец</span></li>`).join('')}</ul>${days}
    <p class="result-act"><a class="btn" href="#zapis">Заяви място за ${klass}. клас</a>
      <button class="btn-quiet" type="button" data-course="${klass}">Какво включва</button></p>`
}

// ---------- blocks ----------

let pickers = 0, themes = 0
/** @type {Record<string, (el: HTMLElement) => void>} */
const blocks = {
  picker(el) {
    const name = 'klass-' + ++pickers
    el.innerHTML = `<fieldset class="picker"><legend>${esc(el.dataset.legend ?? 'В кой клас е детето?')}</legend><div class="picker-row">${CLASSES.map(k =>
      `<label class="${data.groupsFor(k).length ? 'has-group' : ''}"><input type="radio" name="${name}" value="${k}" aria-label="${k}. клас"><span>${k}</span></label>`).join('')}</div></fieldset>`
    el.addEventListener('change', event => choose(Number(/** @type {HTMLInputElement} */ (event.target).value)))
    onClass(klass => { for (const input of el.querySelectorAll('input')) input.checked = Number(input.value) === klass })
  },
  result(el) {
    el.setAttribute('aria-live', 'polite')
    onClass(klass => { el.innerHTML = resultHtml(klass) })
  },
  schedule(el) {
    /** @param {string} time */
    const minutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) - 540
    el.classList.add('sched')
    el.innerHTML = /** @type {const} */ (['sat', 'sun']).map(day => `<section class="day" aria-label="${DAY[day]}"><h3>${DAY[day]}</h3><ol>${GROUPS.filter(g => g.day === day).map(g =>
      `<li style="--from:${minutes(g.from)};--len:${g.lessons * 90}"><button type="button" class="slot" data-klass="${g.klass}" data-course="${g.klass}">
        <span class="slot-time">${g.from} – ${g.to}</span><span class="slot-name">${esc(g.name)}</span><span class="slot-price">${euro(data.monthCents(g))}<span> на месец</span></span></button></li>`).join('')}</ol></section>`).join('')
    onClass(klass => { for (const slot of el.querySelectorAll('.slot')) slot.classList.toggle('is-mine', Number(/** @type {HTMLElement} */ (slot).dataset.klass) === klass) })
  },
  family(el) {
    el.innerHTML = `<fieldset class="seg"><legend>Колко деца записваш?</legend><div>${[1, 2, 3].map(n =>
      `<label><input type="radio" name="children" value="${n}"${n === 1 ? ' checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset><div class="sum" aria-live="polite"></div>`
    const sum = /** @type {HTMLElement} */ (el.querySelector('.sum'))
    /** @param {number} n */
    const draw = n => {
      const { rows, total } = data.familyMonth(n)
      const names = ['Първо дете', 'Второ дете', 'Трето дете']
      sum.innerHTML = `<table><caption class="sr">Месечна такса</caption><tbody>${rows.map((row, i) =>
        `<tr><th scope="row">${names[i]}</th><td>${row.off ? `−${row.off}%` : '4 × 20 €'}</td><td>${euro(row.cents)}</td></tr>`).join('')}</tbody>
        <tfoot><tr><th scope="row" colspan="2">Общо на месец</th><td>${euro(total)}</td></tr></tfoot></table>`
    }
    el.addEventListener('change', event => draw(Number(/** @type {HTMLInputElement} */ (event.target).value)))
    draw(1)
  },
  prices(el) {
    const rows = [
      ['Група, 90 мин.', '2 – 6 ученици', euro(data.LESSON_CENTS), `${euro(8000)} на месец`],
      ['7. клас, разширена, 3 часа', '2 – 6 ученици', euro(2 * data.LESSON_CENTS), `${euro(16000)} на месец`],
      ...data.INDIVIDUAL.map(item => [item.name, '1 ученик, 90 мин.', euro(item.cents), 'на урок']),
      ['Летен курс', 'по цените от 2026', `от ${euro(data.SUMMER_CENTS)}`, 'за целия курс']
    ]
    el.innerHTML = `<ul class="prices">${rows.map(([name, who, price, per]) =>
      `<li><span class="p-name">${name}</span><span class="p-who">${who}</span><b class="p-price">${price}</b><span class="p-per">${per}</span></li>`).join('')}</ul>`
  },
  exams(el) {
    el.innerHTML = `<ul class="exams">${data.EXAMS.map(exam => {
      const left = countdown(exam.klass)
      return `<li data-klass="${exam.klass}"><span class="e-name">${exam.name}</span><span class="e-date">${data.longDate(exam.date)}</span><b class="e-left">${left ? plural(left.days, 'ден', 'дни') : 'мина'}</b></li>`
    }).join('')}</ul>`
    onClass(klass => { for (const row of el.querySelectorAll('li')) row.classList.toggle('is-mine', Number(row.dataset.klass) === klass) })
  },
  reviews(el) {
    el.innerHTML = `<div class="reviews">${data.REVIEWS.map(r => `<figure><blockquote>„${esc(r.text)}“</blockquote><figcaption>${esc(r.who)}</figcaption></figure>`).join('')}</div>`
  },
  faq(el) {
    el.innerHTML = `<div class="faq">${data.FAQ.map(([q, a]) => `<details name="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`
  },
  terms(el) {
    el.innerHTML = `<dl class="terms">${data.TERMS.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
  },
  problem(el) {
    onClass(klass => {
      const p = data.problemFor(klass || 7)
      el.innerHTML = `<div class="problem"><p class="problem-text">${esc(p.text)}</p><div class="problem-answers">${p.answers.map((a, i) =>
        `<button type="button" data-answer="${i}">${esc(a)}</button>`).join('')}</div><p class="problem-say" role="status"></p></div>`
      const say = /** @type {HTMLElement} */ (el.querySelector('.problem-say'))
      for (const button of el.querySelectorAll('button')) {
        button.addEventListener('click', () => {
          const right = Number(button.dataset.answer) === p.right
          button.classList.add(right ? 'is-right' : 'is-wrong')
          say.innerHTML = right ? `<b>Точно така.</b> ${esc(p.why)}` : `<b>Още малко.</b> ${esc(p.hint)}`
          el.classList.toggle('is-solved', right)
          el.dispatchEvent(new CustomEvent('answer', { detail: right, bubbles: true }))
        })
      }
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
      <div class="field"><label for="f-klass">Клас</label><select id="f-klass" name="klass"><option value="">Избери клас</option>${CLASSES.map(k => `<option value="${k}">${k}. клас</option>`).join('')}</select></div>
      <div class="field"><label for="f-name">Твоето име</label><input id="f-name" name="name" autocomplete="name" required maxlength="80" enterkeyhint="next"><p class="err" id="e-name"></p></div>
      <div class="field"><label for="f-phone">Телефон</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required maxlength="20" placeholder="088 123 4567" enterkeyhint="send"><p class="err" id="e-phone"></p></div>
      <button class="btn" type="submit">Искам да ми се обадите</button>
      <p class="form-note">Консултацията е безплатна. Мястото се пази чак след първата такса.</p></form><div class="form-done" role="status" tabindex="-1"></div>`
    const form = /** @type {HTMLFormElement} */ (el.querySelector('form'))
    const done = /** @type {HTMLElement} */ (el.querySelector('.form-done'))
    const select = form.querySelector('select')
    onClass(klass => { if (select && klass) select.value = String(klass) })
    select?.addEventListener('change', () => { if (select.value) choose(Number(select.value)) })
    /** @param {string} name @param {string} message */
    const error = (name, message) => {
      const input = /** @type {HTMLInputElement} */ (form.elements.namedItem(name))
      const place = /** @type {HTMLElement} */ (form.querySelector('#e-' + name))
      place.textContent = message
      input.toggleAttribute('aria-invalid', Boolean(message))
      if (message) input.setAttribute('aria-describedby', place.id); else input.removeAttribute('aria-describedby')
      return message ? input : null
    }
    const check = {
      name: () => error('name', String(new FormData(form).get('name')).trim() ? '' : 'Напиши как да се обърнем към теб.'),
      phone: () => error('phone', data.isPhone(String(new FormData(form).get('phone'))) ? '' : 'Напиши телефон, например 088 123 4567.')
    }
    form.addEventListener('input', event => { const { name } = /** @type {HTMLInputElement} */ (event.target); if (name in check) error(name, '') })
    form.addEventListener('submit', event => {
      event.preventDefault()
      const wrong = [check.name(), check.phone()].find(Boolean)
      if (wrong) return wrong.focus()
      const phone = String(new FormData(form).get('phone')).trim()
      done.innerHTML = `<p><b>Това е макет и нищо не е изпратено.</b></p><p>В истинския сайт тук ще пише: „Получихме го. Ще ти се обадим на ${esc(phone)}.“</p>`
      form.hidden = true
      done.focus()
    })
  },
  theme(el) {
    const now = store.get('theme') ?? 'auto', name = 'theme-' + ++themes
    el.innerHTML = `<fieldset class="seg theme"><legend>Изглед</legend><div>${[['auto', 'Авто'], ['light', 'Светъл'], ['dark', 'Тъмен']].map(([value, word]) =>
      `<label><input type="radio" name="${name}" value="${value}"${value === now ? ' checked' : ''}><span>${word}</span></label>`).join('')}</div></fieldset>`
    el.addEventListener('change', event => {
      const { value } = /** @type {HTMLInputElement} */ (event.target)
      if (value === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = value
      store.set('theme', value === 'auto' ? null : value)
      for (const other of document.querySelectorAll('.theme input')) if (other instanceof HTMLInputElement) other.checked = other.value === value
    })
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
  sheet.showModal()
  history.pushState({ sheet: true }, '')
}
/** @param {Event} event */
const closeSheet = event => {
  event.preventDefault()
  if (history.state?.sheet) history.back(); else sheet.close()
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
addEventListener('popstate', () => { if (sheet.open) sheet.close() })
document.addEventListener('click', event => {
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
  strip.innerHTML = `<a href="../">Всички</a><span>Макет ${here + 1} от ${DESIGNS.length}: ${DESIGNS[here].name}</span>
    <a href="../${prev?.dir}/" aria-label="Предишен макет: ${prev?.name}">‹</a><a href="../${next.dir}/" aria-label="Следващ макет: ${next.name}">›</a>`
  document.body.prepend(strip)
}

for (const el of document.querySelectorAll('[data-block]')) {
  if (el instanceof HTMLElement) blocks[el.dataset.block ?? '']?.(el)
}
