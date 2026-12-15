import { Link } from 'react-router-dom'

export default function StatusView({ state, children }) {
  if (state.status === 'error') return <div className="panel" role="alert">
    <p>{state.error}</p><button onClick={state.retry}>Повторить</button>
  </div>
  if (state.status !== 'success') return <p className="panel muted" role="status">Загрузка…</p>
  if (state.data === null) return <div className="panel">
    <h1>Операция не найдена</h1><Link className="button" to="/">К обзору</Link></div>
  return children
}
