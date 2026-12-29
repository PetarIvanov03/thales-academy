// @ts-check
// Everything the designs say about the school. Taken from thalesacademy.bg on 29 December 2026.
// Money is in whole cents.

/** @typedef {{ id: string, klass: number, name: string, note: string, day: 'sat' | 'sun', from: string, to: string, lessons: number }} Group */

export const LESSON_CENTS = 2000
export const LESSONS_A_MONTH = 4
/** First, second, third and every next child of one family. */
const DISCOUNT = [0, 10, 15]

export const DAY = { sat: 'Събота', sun: 'Неделя' }

/** `lessons`: how many lessons of 90 minutes one visit counts for. @type {Group[]} */
export const GROUPS = [
  { id: '7b', klass: 7, name: '7. клас, разширена', note: 'повече време за упражнения и пропуски', day: 'sat', from: '09:00', to: '12:00', lessons: 2 },
  { id: '6', klass: 6, name: '6. клас', note: 'стабилна основа преди 7. клас', day: 'sat', from: '13:00', to: '14:30', lessons: 1 },
  { id: '12a', klass: 12, name: '12. клас, общо\u00adобразователна', note: 'текущ материал и увереност', day: 'sat', from: '15:00', to: '16:30', lessons: 1 },
  { id: '7a', klass: 7, name: '7. клас, стандартна', note: 'редовна седмична подготовка за НВО', day: 'sun', from: '09:00', to: '10:30', lessons: 1 },
  { id: '5', klass: 5, name: '5. клас', note: 'текущ материал и редовна практика', day: 'sun', from: '11:00', to: '12:30', lessons: 1 },
  { id: '12b', klass: 12, name: '12. клас, профилирана', note: 'матура и кандидатстване', day: 'sun', from: '13:00', to: '14:30', lessons: 1 },
  { id: '4', klass: 4, name: '4. клас', note: 'спокойна работа и добра основа', day: 'sun', from: '15:00', to: '16:30', lessons: 1 }
]

/** What a course is for and what is in it, by class. 0 is for classes without a group yet. */
export const COURSES = {
  4: { lead: 'Стабилна основа, ясно разбиране и повече увереност през учебната година.', fit: ['има трудности с основни теми', 'има пропуски и нужда от практика', 'учи добре в малка и спокойна група'] },
  5: { lead: 'Стабилно разбиране на материала и редовна практика.', fit: ['иска да затвърди основните знания', 'има пропуски и нужда от практика', 'иска повече увереност при задачите'] },
  6: { lead: 'Системна работа върху текущия материал и подготовка за 7. клас.', fit: ['има нужда от редовна подкрепа', 'иска да навакса пропуски', 'иска да е готов преди 7. клас'] },
  7: { lead: 'Целогодишна подготовка за НВО със стандартна или разширена група.', fit: ['ще се явява на НВО', 'иска да навакса пропуски', 'се притеснява от изпита'] },
  12: { lead: 'Подготовка според целта: общообразователна или профилирана.', fit: ['се готви за матура или кандидатстване', 'иска да затвърди и надгради знанията си', 'има нужда от ясен план за годината'] },
  0: { lead: 'Групи за всеки клас от 1. до 12. се сформират при поне двама ученици със сходно ниво и цели.', fit: ['има нужда от редовна подкрепа', 'иска да навакса пропуски', 'се готви за контролни, класни или изпити'] }
}
export const INSIDE = ['преподаване, преговор и затвърждаване', 'задачи с различна трудност', 'анализ на грешките', 'проследяване на напредъка']

export const INDIVIDUAL = [
  { name: 'Индивидуално, на място', cents: 3500 },
  { name: 'Индивидуално, онлайн', cents: 2500 }
]

/** The cheapest summer course of 2026, for the whole course. */
export const SUMMER_CENTS = 12000

/** Dates from the order of the Ministry of Education for 2026/2027, РД09-3339 of 31 August 2026. */
export const EXAMS = [
  { klass: 4, name: 'НВО по математика, 4. клас', short: 'НВО', date: '2027-06-04' },
  { klass: 7, name: 'НВО по математика, 7. клас', short: 'НВО', date: '2027-06-21' },
  { klass: 10, name: 'НВО по математика, 10. клас', short: 'НВО', date: '2027-06-21' },
  { klass: 12, name: 'Втора матура, 12. клас', short: 'ДЗИ', date: '2027-05-21' }
]

export const REVIEWS = [
  { text: 'Без да е дете ‚математик‘ постигна много висок резултат по математика след седми клас и беше приет по първо желание в желаната гимназия.', who: 'Vanya Tosheva' },
  { text: 'Преподавателите са много приятни и преподават материала по лесен и интересен начин.', who: 'Samuil Toshkov' },
  { text: 'Школата е топ. Преподавателите са много коректни и много добри. Препоръчвам!!', who: 'Stefan' }
]

export const FAQ = [
  ['Колко ученици има в групата?', 'От 2 до 6, за да има внимание и обратна връзка за всеки.'],
  ['Подходящ ли е курсът, ако има пропуски?', 'Да. Групите са и за ученици, които имат нужда от преговор, наваксване и повече увереност.'],
  ['Стандартна или разширена група за 7. клас?', 'Стандартната е 1 ч. и 30 мин. седмично. Разширената е 3 часа. Материалът не върви по-бързо, а има повече време за упражнения и разбиране.'],
  ['Не знам коя група е подходяща.', 'Обади се или остави телефон. Ще те насочим според класа, нивото и целта.'],
  ['Може ли смяна на групата?', 'Да, когато в другата група има свободно място.'],
  ['Какво става, ако пропуснем занятие?', 'Обади се поне 24 часа по-рано. Имаш до 2 наваксвания в месеца в друга група, ако има място в нея.']
]

export const TERMS = [
  ['Плащане', 'месечно, до 15-о число'],
  ['Отсъствие', 'обади се поне 24 часа по-рано'],
  ['Наваксване', 'до 2 пъти месечно, ако има място'],
  ['Смяна на група', 'когато в другата има място']
]

export const STEPS = [
  ['Оставяш телефон', 'Клас, име и телефон. Нищо повече.'],
  ['Чуваме се', 'Насочваме те според класа, нивото и целта. Безплатно е.'],
  ['Плащаш първия месец', 'От този момент мястото е запазено.']
]

export const FACTS = [
  ['2 – 6 деца', 'в група, за да има време за всяко'],
  ['80\u00a0€ на месец', 'за 4 занятия по 90 минути'],
  ['Събота и неделя', 'в един и същ час всяка седмица'],
  ['бул. „Витоша“ 104', 'в София, а индивидуално и онлайн']
]

/** One small problem per age. `right` is an index in `answers`. */
export const PROBLEMS = [
  { upTo: 4, text: 'Обиколката на правоъгълник е 26 см, а едната му страна е 8 см. Колко е лицето?', answers: ['34 кв. см', '40 кв. см', '104 кв. см', '208 кв. см'], right: 1, hint: 'Две съседни страни правят половината обиколка, 13 см.', why: '13 − 8 = 5, значи лицето е 8 · 5 = 40 кв. см.' },
  { upTo: 9, text: 'Сборът на три поредни естествени числа е 72. Кое е най-голямото?', answers: ['23', '24', '25', '26'], right: 2, hint: 'Средното число е третина от сбора.', why: '72 : 3 = 24 е средното, значи числата са 23, 24 и 25.' },
  { upTo: 12, text: 'Колко е sin² 25° + sin² 65°?', answers: ['0', '0,5', '1', '2'], right: 2, hint: 'sin 65° = cos 25°.', why: 'sin² 25° + cos² 25° = 1.' }
]

export const PHONE = { href: 'tel:+359885855735', text: '088 585 5735' }
export const MAIL = 'contact@thalesacademy.bg'
export const MAP = 'https://www.google.com/maps?q=Бул.+Витоша+104,+София'

/** @param {number} klass */
export const groupsFor = klass => GROUPS.filter(group => group.klass === klass)

/** @param {number} klass */
export const examFor = klass => EXAMS.find(exam => exam.klass === klass)

/** @param {number} klass */
export const problemFor = klass => PROBLEMS.find(problem => klass <= problem.upTo) ?? PROBLEMS[1]

/** @param {Pick<Group, 'lessons'>} group */
export const monthCents = group => group.lessons * LESSONS_A_MONTH * LESSON_CENTS

/**
 * What a family pays a month when every child is in a group of 90 minutes.
 * @param {number} children
 */
export function familyMonth(children) {
  const rows = Array.from({ length: children }, (_, i) => {
    const off = DISCOUNT[Math.min(i, DISCOUNT.length - 1)]
    const full = LESSONS_A_MONTH * LESSON_CENTS
    return { child: i + 1, off, cents: Math.round(full * (100 - off) / 100) }
  })
  return { rows, total: rows.reduce((sum, row) => sum + row.cents, 0) }
}

/** The day in Sofia as 2026-12-29. @param {Date} now */
export const sofiaDay = now => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Sofia' }).format(now)

/** Whole days between two days written as 2026-12-29. @param {string} from @param {string} to */
export const daysBetween = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000)

/** How many times the weekday comes after `from` and before `to`. @param {string} from @param {string} to @param {'sat' | 'sun'} day */
export function weekendsBetween(from, to, day) {
  const wanted = day === 'sat' ? 6 : 0
  let count = 0
  for (let t = Date.parse(from) + 86_400_000; t < Date.parse(to); t += 86_400_000) if (new Date(t).getUTCDay() === wanted) count++
  return count
}

/** 80 € without cents when they are zero. @param {number} cents */
export const euro = cents => new Intl.NumberFormat('bg-BG', { style: 'currency', currency: 'EUR', minimumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100)

/** @param {string} day */
export const longDate = day => new Intl.DateTimeFormat('bg-BG', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(day))

/** @param {number} n @param {string} one @param {string} many */
export const plural = (n, one, many) => `${n} ${new Intl.PluralRules('bg').select(n) === 'one' ? one : many}`

/** Bulgarian numbers, with or without +359. @param {string} text */
export const isPhone = text => /^(\+359|00359|0)\d{8,9}$/.test(text.replace(/[\s()./-]/g, ''))
