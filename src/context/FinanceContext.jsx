import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { demo } from '../api/client'
import { validate } from '../utils/validators'

const KEY = 'potok.finance.v1'
const FinanceContext = createContext(null)

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY))
    if (Array.isArray(data) && new Set(data.map(t => t.id)).size === data.length &&
      data.every(t => typeof t.id === 'string' && /^[\w-]+$/.test(t.id) &&
        typeof t.title === 'string' && typeof t.amount === 'number' && typeof t.note === 'string' && !Object.keys(validate(t)).length))
      return data
  } catch {
    // При недоступном хранилище приложение работает в памяти.
  }
  return demo()
}

export function FinanceProvider({ children }) {
  const [data, setData] = useState(() => load())
  const [failed, setFailed] = useState(false)
  const list = useMemo(() => [...data].sort((a, b) => b.date.localeCompare(a.date)), [data])
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data))
      setFailed(false)
    } catch { setFailed(true) }
  }, [data])

  function save(t) {
    if (t.id) setData(rows => rows.map(row => row.id === t.id ? t : row))
    else {
      const item = { ...t, id: crypto.randomUUID?.() ?? crypto.getRandomValues(new Uint32Array(4)).join('-') }
      setData(rows => [item, ...rows])
    }
  }
  const remove = id => setData(rows => rows.filter(t => t.id !== id))
  return <FinanceContext.Provider value={{ list, save, remove, failed }}>
    {children}
  </FinanceContext.Provider>
}

export function useFinanceContext() {
  const value = useContext(FinanceContext)
  if (!value) throw new Error('Требуется FinanceProvider')
  return value
}
