export const categories = {
  income: ['Стипендия', 'Работа', 'Подарки', 'Прочие доходы'],
  expense: ['Продукты', 'Транспорт', 'Кафе', 'Жильё', 'Связь', 'Учёба', 'Досуг', 'Прочие расходы']
}
export const NOTE_LIMIT = 180
export const parseAmount = text => Number(String(text).trim().replace(',', '.'))

function amountError(text, allowZero) {
  const value = parseAmount(text)
  if (!/^\d{1,9}([,.]\d{1,2})?$/.test(String(text).trim()))
    return 'Введите неотрицательную сумму до 9 цифр и до 2 знаков копеек'
  if (!allowZero && value <= 0) return 'Сумма должна быть больше нуля'
  return ''
}

export function validateRange({ min, max }) {
  for (const n of [min, max]) {
    if (n !== '' && amountError(n, true)) return amountError(n, true)
  }
  return min !== '' && max !== '' && parseAmount(min) > parseAmount(max)
    ? 'Нижняя граница больше верхней' : ''
}

export function validate(t) {
  const errors = {}
  if (!t.title.trim()) errors.title = 'Введите название операции'
  else if (t.title.length > 80) errors.title = 'Сократите название до 80 символов'
  if (!Object.hasOwn(categories, t.type)) errors.type = 'Выберите тип'
  if (!categories[t.type]?.includes?.(t.category)) errors.category = 'Выберите категорию'
  if (!['planned', 'completed'].includes(t.status)) errors.status = 'Выберите статус'
  const error = amountError(t.amount, false)
  if (error) errors.amount = error
  const date = new Date(t.date + 'T00:00:00Z')
  if (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(t.date) || !Number.isFinite(date.getTime()) ||
      date.toISOString().slice(0, 10) !== t.date) errors.date = 'Укажите корректную дату'
  if (t.note.length > NOTE_LIMIT) errors.note = 'Сократите заметку до 180 символов'
  return errors
}
