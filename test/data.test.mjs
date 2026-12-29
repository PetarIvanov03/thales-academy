import assert from 'node:assert/strict'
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
  assert.equal(d.weekendsBetween('2026-12-29', '2027-01-04', 'sun'), 1)
  assert.equal(d.weekendsBetween('2027-06-20', '2027-06-21', 'sun'), 0)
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
test('phone numbers', () => {
  for (const ok of ['0885855735', '088 585 5735', '+359 88 585 5735', '02 981 1234']) assert.ok(d.isPhone(ok), ok)
  for (const no of ['', '123', 'abc', '08858557355555']) assert.ok(!d.isPhone(no), no)
})
test('every class from 1 to 12 gets a problem with one right answer', () => {
  for (let k = 1; k <= 12; k++) { const p = d.problemFor(k); assert.ok(p.answers[p.right]) }
})
