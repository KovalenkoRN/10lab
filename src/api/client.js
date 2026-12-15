import { day } from '../utils/formatters.js'

export function demo() {
  const data = [
    [5, 'Оплата общежития', 'Жильё', 3200, 'За следующий месяц'],
    [2, 'Репетиторство', 'Работа', 2500, 'Два занятия'],
    [0, 'Продукты на неделю', 'Продукты', 1840, 'Супермаркет'],
    [0, 'Проездной', 'Транспорт', 750, 'Пополнение карты'],
    [-1, 'Подработка', 'Работа', 12500, 'Вёрстка сайта'],
    [-2, 'Обед с друзьями', 'Кафе', 560, ''],
    [-3, 'Абонемент в кино', 'Досуг', 990, 'Студенческий тариф'],
    [-4, 'Интернет', 'Связь', 480, ''],
    [-6, 'Книги по дизайну', 'Учёба', 1250, ''],
    [-7, 'Покупки на рынке', 'Продукты', 920, 'Овощи и фрукты'],
    [-8, 'Стипендия', 'Стипендия', 9800, 'Повышенная'],
    [-9, 'Дизайн афиши', 'Работа', 5200, 'Студенческий фестиваль']
  ]
  return data.map(([offset, title, category, amount, note], i) => ({
    id: 'demo-' + (i + 1), title, category, amount, note, date: day(offset),
    status: offset > 0 ? 'planned' : 'completed',
    type: ['Работа', 'Стипендия'].includes(category) ? 'income' : 'expense'
  }))
}

export function request(list, { id, query = '', signal }) {
  return new Promise((resolve, reject) => {
    function abort() {
      clearTimeout(timer)
      reject(new DOMException('Запрос отменён', 'AbortError'))
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort)
      try {
        const word = query.trim().toLowerCase()
        resolve(id ? list.find(t => t.id === id) ?? null :
          list.filter(t => (t.title + ' ' + t.note).toLowerCase().includes(word)))
      } catch {
        reject(new Error('Не удалось загрузить операции'))
      }
    }, 250)
    if (signal.aborted) abort()
    else signal.addEventListener('abort', abort, { once: true })
  })
}
