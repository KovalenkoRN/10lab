import test from 'node:test'
import assert from 'node:assert/strict'
import { request, demo } from '../src/api/client.js'
import { filterList, defaults, totals, summarize } from '../src/utils/calculations.js'
import { validate, validateRange } from '../src/utils/validators.js'

const list = demo()
test('Стартовые данные корректны, идентификаторы уникальны', () => {
  for (const t of list) assert.deepEqual(validate(t), {})
  assert.equal(new Set(list.map(t => t.id)).size, list.length)
})
test('Планы влияют только на прогноз, копейки складываются точно', () => {
  const values = totals(list)
  assert.equal(values.income, 27500)
  assert.equal(values.expense, 6790)
  assert.equal(values.balance, 20710)
  assert.equal(values.forecast, 20010)
  assert.equal(totals([0.1, 0.2].map(amount => ({ ...list[4], amount }))).income, 0.3)
  assert.equal(totals([]).balance, 0)
})
test('Аналитика объединяет две покупки, сумма долей равна 100%', () => {
  const groups = summarize(list, 'expense')
  assert.equal(groups[0].category, 'Продукты')
  assert.equal(groups[0].total, 2760)
  assert.equal(groups[0].count, 2)
  assert.ok(Math.abs(groups.reduce((sum, group) => sum + group.percent, 0) - 100) < 1e-8)
  assert.deepEqual(summarize([], 'income'), [])
})
test('Общий фильтр с включёнными границами и проверкой диапазона', () => {
  assert.ok(validateRange({ min: '5', max: '4' }))
  assert.ok(validateRange({ min: '-1', max: '' }))
  const filters = { ...defaults, category: 'Продукты', type: 'expense', status: 'completed', min: '920', max: '920,00' }
  assert.equal(validateRange(filters), '')
  assert.deepEqual(filterList(list, filters), [list[9]])
})
test('Сумма, дата, категория, название и мягкий лимит', () => {
  const t = { ...list[2], note: 'я'.repeat(180), amount: '12,30' }
  assert.deepEqual(validate(t), {})
  const bad = validate({ ...t, note: t.note + 'я', category: '', title: '  ', date: '2026-02-29', amount: '0' })
  for (const key of ['note', 'title', 'date', 'category', 'amount']) assert.ok(bad[key])
})
test('Отмена запроса и поиск по заметке без учёта регистра', async () => {
  const c = new AbortController()
  const pending = request(list, { signal: c.signal })
  c.abort()
  await assert.rejects(pending, { name: 'AbortError' })
  const { signal } = new AbortController()
  assert.deepEqual(await request(list, { query: ' ВЁРСТКА ', signal }), [list[4]])
  assert.equal(await request(list, { id: 'missing', signal }), null)
  assert.equal(await request(list, { id: list[0].id, signal }), list[0])
})
