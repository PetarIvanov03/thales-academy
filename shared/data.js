// @ts-check
// Everything the designs say about the school. Taken from thalesacademy.bg on 29 December 2026.
// Money is in whole cents.

/** @typedef {{ id: string, klass: number, name: string, note: string, day: 'sat' | 'sun', from: string, to: string, lessons: number }} Group */

export const LESSON_CENTS = 2000
export const LESSONS_A_MONTH = 4
/** First, second, third and every next child of one family, in %. */
const DISCOUNT = [0, 10, 15]
export const DISCOUNT_NOTE = `Второто дете е с ${DISCOUNT[1]}% отстъпка, третото и следващите с ${DISCOUNT[2]}%.`

/** 80 € without cents when they are zero. @param {number} cents */
export const euro = cents => new Intl.NumberFormat('bg-BG', { style: 'currency', currency: 'EUR', minimumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100)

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

/** Dates for 2026/2027 as other sites give them, not checked in the order of the ministry. The page says that they are approximate. */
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
  ['По-късен отказ', 'занятието се плаща'],
  ['Наваксване', 'до 2 пъти месечно, ако има място'],
  ['Смяна на група', 'когато в другата има място'],
  ['Прекратяване', 'до края на месеца, платеното не се връща'],
  ['Учебна година', '34 седмици']
]

export const STEPS = [
  ['Оставяш телефон', 'Клас, име и телефон. Нищо повече.'],
  ['Чуваме се', 'Насочваме те според класа, нивото и целта. Безплатно е.'],
  ['Плащаш първия месец', 'От този момент мястото е запазено.']
]

export const FACTS = [
  ['2 – 6 деца', 'в група, за да има време за всяко'],
  [`${euro(LESSONS_A_MONTH * LESSON_CENTS)} на месец`, `за ${LESSONS_A_MONTH} занятия по 90 минути`],
  ['Събота и неделя', 'в един и същ час всяка седмица'],
  ['бул. „Витоша“ 104', 'в София, а индивидуално и онлайн']
]

/** One small problem for every class. `right` is an index in `answers`. */
export const PROBLEMS = [
  { klass: 1, text: 'Ани има 8 ябълки и дава 3 на Иво. Колко ѝ остават?', answers: ['4', '5', '6', '11'], right: 1, hint: 'Тръгни от 8 и брой три назад.', why: '8 − 3 = 5.' },
  { klass: 2, text: 'В автобуса има 45 души. На спирката слизат 27. Колко остават?', answers: ['12', '18', '22', '72'], right: 1, hint: 'Първо извади 20, после още 7.', why: '45 − 20 = 25, а 25 − 7 = 18.' },
  { klass: 3, text: 'В 4 кутии има по 6 молива. Взимаш 5 молива. Колко остават?', answers: ['15', '19', '24', '29'], right: 1, hint: 'Първо намери колко са били всички.', why: '4 · 6 = 24, а 24 − 5 = 19.' },
  { klass: 4, text: 'Обиколката на правоъгълник е 26 см, а едната му страна е 8 см. Колко е лицето?', answers: ['34 кв. см', '40 кв. см', '104 кв. см', '208 кв. см'], right: 1, hint: 'Две съседни страни правят половината обиколка, 13 см.', why: '13 − 8 = 5, значи лицето е 8 · 5 = 40 кв. см.' },
  { klass: 5, text: 'Колко са три четвърти от 60?', answers: ['15', '40', '45', '80'], right: 2, hint: 'Първо намери една четвърт.', why: '60 : 4 = 15, а 3 · 15 = 45.' },
  { klass: 6, text: 'Колко е (−3)² − 2 · (−4)?', answers: ['−17', '−1', '1', '17'], right: 3, hint: 'Минус по минус дава плюс.', why: '(−3)² = 9, а −2 · (−4) = 8. Общо 17.' },
  { klass: 7, text: 'Сборът на три поредни естествени числа е 72. Кое е най-голямото?', answers: ['23', '24', '25', '26'], right: 2, hint: 'Средното число е третина от сбора.', why: '72 : 3 = 24 е средното, значи числата са 23, 24 и 25.' },
  { klass: 8, text: 'Колко е √50 + √18?', answers: ['√68', '8√2', '15√2', '34'], right: 1, hint: '50 = 25 · 2, а 18 = 9 · 2.', why: '5√2 + 3√2 = 8√2.' },
  { klass: 9, text: 'Катетите на правоъгълен триъгълник са 6 и 8. Колко е височината към хипотенузата?', answers: ['4', '4,8', '5', '7'], right: 1, hint: 'Хипотенузата е 10. Сметни лицето по два начина.', why: '6 · 8 = 10 · h, значи h = 4,8.' },
  { klass: 10, text: 'Колко е sin² 25° + sin² 65°?', answers: ['0', '0,5', '1', '2'], right: 2, hint: 'sin 65° = cos 25°.', why: 'sin² 25° + cos² 25° = 1.' },
  { klass: 11, text: 'Колко е log₂ 40 − log₂ 5?', answers: ['2', '3', '8', '35'], right: 1, hint: 'Разликата на логаритми е логаритъм от частното.', why: '40 : 5 = 8, а log₂ 8 = 3.' },
  { klass: 12, text: 'Хвърляш два зара. Каква е вероятността сборът да е 7?', answers: ['1/12', '1/7', '1/6', '7/36'], right: 2, hint: 'Всички случаи са 36. Преброй тези със сбор 7.', why: '6 от 36 случая дават 7, а 6/36 = 1/6.' }
]

export const PHONE = { href: 'tel:+359885855735', text: '088 585 5735' }
export const MAIL = 'contact@thalesacademy.bg'
export const MAP = 'https://www.google.com/maps?q=Бул.+Витоша+104,+София'

/** @param {number} klass */
export const groupsFor = klass => GROUPS.filter(group => group.klass === klass)

/** @param {number} klass */
export const examFor = klass => EXAMS.find(exam => exam.klass === klass)

/** The class whose exam is shown: 7 when the chosen one has none. @param {number} klass */
export const examClass = klass => examFor(klass) ? klass : 7

/** @param {number} klass */
export const problemFor = klass => PROBLEMS.find(problem => problem.klass === klass) ?? PROBLEMS[6]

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

/** Days to the exam of a class: 0 on the day itself, below 0 after it, null when there is none. @param {number} klass @param {string} today */
export function daysToExam(klass, today) {
  const exam = examFor(klass)
  return exam ? daysBetween(today, exam.date) : null
}

/**
 * How many times the weekday comes after `from` and before `to`, by month: [['2027-01', 5], …].
 * @param {string} from @param {string} to @param {'sat' | 'sun'} day @returns {[string, number][]}
 */
export function weekendMonths(from, to, day) {
  const wanted = day === 'sat' ? 6 : 0
  /** @type {Map<string, number>} */
  const months = new Map()
  for (let t = Date.parse(from) + 86_400_000; t < Date.parse(to); t += 86_400_000) {
    const date = new Date(t), month = date.toISOString().slice(0, 7)
    if (date.getUTCDay() === wanted) months.set(month, (months.get(month) ?? 0) + 1)
  }
  return [...months]
}

/** @param {string} day */
export const longDate = day => new Intl.DateTimeFormat('bg-BG', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(day))

/** @param {number} n @param {string} one @param {string} many */
export const plural = (n, one, many) => `${n} ${new Intl.PluralRules('bg').select(n) === 'one' ? one : many}`

/** A Bulgarian number, also written as +359 0… or +359 (0)…, or one from abroad with its code. @param {string} text */
export function isPhone(text) {
  const number = text.replace(/[\s()./-]/g, '').replace(/^00/, '+')
  return number.startsWith('+359') ? /^\+3590?[1-9]\d{7,8}$/.test(number) : /^(\+[1-9]\d{7,14}|0\d{8,9})$/.test(number)
}
