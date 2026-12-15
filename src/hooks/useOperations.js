import { useState, useEffect } from 'react'
import { request } from '../api/client'
import { useFinanceContext } from '../context/FinanceContext'
import { useDebounce } from './useDebounce'

export function useOperations(query = '', id = '') {
  const { list } = useFinanceContext()
  const key = query.trim()
  const delayed = useDebounce(key, 300)
  const [attempt, retry] = useState(0)
  const [state, set] = useState({ status: 'idle' })
  const ready = key === delayed

  useEffect(() => {
    if (!ready) return
    const controller = new AbortController()
    const signal = controller.signal
    set({ status: 'loading' })
    request(list, { id, query: delayed, signal }).then(data => {
      if (!signal.aborted) set({ status: 'success', data, id, key: delayed, list })
    }).catch(error => {
      if (!signal.aborted) set({ status: 'error', error: error.message })
    })
    return () => controller.abort()
  }, [ready, delayed, id, list, attempt])

  if (!ready || (state.status === 'success' && (state.id !== id || state.key !== key || state.list !== list)))
    return { status: 'loading' }
  return { ...state, retry: () => retry(n => n + 1) }
}
