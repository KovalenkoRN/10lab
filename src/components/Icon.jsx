const paths = {
  overview: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  analytics: 'M4 20V10m8 10V4m8 16v-7',
  plus: 'M5 12h14M12 5v14', back: 'M19 12H5m6-6-6 6 6 6',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  arrow: 'm9 6 6 6-6 6', expense: 'M6 18 18 6M7 6h11v11',
  income: 'M18 6 6 18M6 7v11h11',
  balance: 'M20 9V7H5a2 2 0 0 1 0-4h13v4M3 5v14a2 2 0 0 0 2 2h15V9m0 3h-5v4h5',
  planned: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  sliders: 'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  Продукты: 'M2 3h3l3 13h11l3-9H6M9 20h1m7 0h1',
  Работа: 'M3 7h18v13H3zM9 7V4h6v3M3 12h18m-9-1v3',
  Кафе: 'M3 8h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 9h2a3 3 0 0 1 0 6h-2M7 3v2m5-2v2',
  Транспорт: 'M5 18V5q0-2 7-2t7 2v13zM5 12h14M8 15h.2m7.8 0h.2M7 18v3m10-3v3',
  Жильё: 'M3 11 12 3l9 8M5 10v11h14V10M10 21v-7h4v7',
  Связь: 'M3 9Q12 1 21 9M6 13q6-6 12 0m-9 4q3-3 6 0m-3 3h.1',
  Учёба: 'M2 6q5-3 10 0 5-3 10 0v14q-5-3-10 0-5-3-10 0zM12 6v14',
  Стипендия: 'm2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8',
  Досуг: 'M3 5h18v14H3zM10 9l5 3-5 3z'
}
export default function Icon({ name, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name] ?? paths.balance} />
  </svg>
}
