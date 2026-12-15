import { parseAmount } from './validators.js'

export const defaults = { query: '', type: '', status: '', category: '', min: '', max: '' }

export function filterList(list, filters) {
  return list.filter(t => ['type', 'category', 'status'].every(k => !filters[k] || filters[k] === t[k])
    && (filters.min === '' || t.amount >= parseAmount(filters.min))
    && (filters.max === '' || t.amount <= parseAmount(filters.max)))
}

// Суммируем целые копейки, чтобы не накапливать ошибки округления.
const cents = t => Math.round(t.amount * 100)
export function totals(list) {
  let income = 0, expense = 0, planned = 0
  const series = { balance: [0], income: [0], expense: [0] }
  for (const t of [...list].reverse()) {
    if (t.status === 'planned') {
      planned += (t.type === 'income' ? 1 : -1) * cents(t)
      continue
    }
    if (t.type === 'income') income += cents(t)
    else expense += cents(t)
    series.balance.push(income - expense)
    series.income.push(income)
    series.expense.push(expense)
  }
  return { income: income / 100, expense: expense / 100, balance: (income - expense) / 100,
    forecast: (income - expense + planned) / 100, series }
}

export function summarize(list, type) {
  const groups = new Map()
  let sum = 0
  for (const t of list) {
    if (t.status !== 'completed' || t.type !== type) continue
    const row = groups.get(t.category) ?? { category: t.category, count: 0, total: 0 }
    row.count++
    row.total += cents(t)
    sum += cents(t)
    groups.set(t.category, row)
  }
  return Array.from(groups.values(), g => ({ ...g, total: g.total / 100, percent: g.total * 100 / sum }))
    .sort((a, b) => b.total - a.total)
}
