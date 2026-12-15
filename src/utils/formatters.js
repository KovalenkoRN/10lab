export function money(value) {
  return value.toLocaleString('ru-RU', { style: 'currency', currency: 'RUB',
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 })
}
export const percent = n => n.toLocaleString('ru-RU', { maximumFractionDigits: 1 }) + '%'
export const dateLabel = iso => new Date(iso + 'T12:00:00').toLocaleDateString('ru-RU',
  { day: 'numeric', month: 'short', year: 'numeric' })

export function day(offset = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-')
}
