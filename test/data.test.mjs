import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import test from 'node:test'
import * as d from '../shared/data.js'

test('a month in a group', () => {
  assert.equal(d.monthCents({ lessons: 1 }), 8000)
  assert.equal(d.monthCents({ lessons: 2 }), 16000)
})
test('family discounts: 10% for the second child, 15% for every next one', () => {
  assert.deepEqual(d.familyMonth(3).rows.map(r => r.cents), [8000, 7200, 6800])
  assert.equal(d.familyMonth(1).total, 8000)
  assert.equal(d.familyMonth(4).total, 8000 + 7200 + 6800 + 6800)
})
test('days and weekends to an exam', () => {
  assert.equal(d.daysBetween('2026-12-29', '2027-06-21'), 174)
  assert.deepEqual(d.weekendMonths('2026-12-29', '2027-02-08', 'sun'), [['2027-01', 5], ['2027-02', 1]])
  assert.deepEqual(d.weekendMonths('2027-06-20', '2027-06-21', 'sun'), [])
})
test('the day is the one in Sofia', () => assert.equal(d.sofiaDay(new Date('2026-12-29T22:30:00Z')), '2026-12-30'))
test('one room: groups on the same day do not overlap, and 90 minutes are one lesson', () => {
  const min = t => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
  for (const day of ['sat', 'sun']) {
    const list = d.GROUPS.filter(g => g.day === day)
    list.forEach((g, i) => { if (i) assert.ok(min(g.from) >= min(list[i - 1].to)) })
  }
  for (const g of d.GROUPS) assert.equal(min(g.to) - min(g.from), g.lessons * 90)
})
test('money and words in Bulgarian', () => {
  assert.equal(d.euro(8000).replace(/\s/g, ' '), '80 €')
  assert.equal(d.euro(7250).replace(/\s/g, ' '), '72,50 €')
  assert.equal(d.plural(1, 'ден', 'дни'), '1 ден')
  assert.equal(d.plural(21, 'ден', 'дни'), '21 дни')
})
test('phone numbers, also the ones from abroad and with a zero that should not be there', () => {
  for (const ok of ['0885855735', '088 585 5735', '+359 88 585 5735', '02 981 1234', '+359 0885855735', '+359 (0)88 585 5735', '+44 20 7946 0958', '0049 30 901820']) assert.ok(d.isPhone(ok), ok)
  for (const no of ['', '123', 'abc', '08858557355555', '+359 88 58', '+44', '885855735']) assert.ok(!d.isPhone(no), no)
})
test('every class has a problem of its own with four different answers', () => {
  assert.equal(new Set(d.PROBLEMS.map(p => p.klass)).size, 12)
  for (let k = 1; k <= 12; k++) {
    const p = d.problemFor(k)
    assert.equal(p.klass, k)
    assert.equal(new Set(p.answers).size, 4)
    assert.ok(p.answers[p.right])
  }
})
test('the exam and the group are for one class, also when the chosen class has no exam', () => {
  assert.deepEqual([0, 3, 5, 11].map(d.examClass), [7, 7, 7, 7])
  assert.deepEqual([4, 7, 10, 12].map(d.examClass), [4, 7, 10, 12])
})
test('an exam is ahead, today or over', () => {
  assert.equal(d.daysToExam(12, '2027-05-20'), 1)
  assert.equal(d.daysToExam(12, '2027-05-21'), 0)
  assert.ok(d.daysToExam(12, '2027-05-22') < 0)
  assert.equal(d.daysToExam(5, '2027-05-21'), null)
})
test('a price or a discount is written only in data.js', () => {
  for (const file of ['shared/core.js', ...globSync('*/app.js'), ...globSync('**/index.html')]) {
    const found = readFileSync(file, 'utf8').match(/\d(\\u00a0|&nbsp;|\s)?€|euro\(\d{3,}|\d+% отстъпка|по-?следващите с \d+%/g)
    assert.equal(found, null, `${file}: ${found}`)
  }
  assert.ok(d.FACTS.some(([title]) => title.startsWith(d.euro(d.LESSONS_A_MONTH * d.LESSON_CENTS))))
})
test('the phone written in the pages is the one from data.js', () => {
  const pages = globSync('[0-9]*/index.html')
  assert.equal(pages.length, 7)
  for (const file of pages) assert.ok(readFileSync(file, 'utf8').includes(`<a href="${d.PHONE.href}">${d.PHONE.text}</a>`), file)
})
