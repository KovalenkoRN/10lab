import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { useFinanceContext } from '../context/FinanceContext'
import Icon from './Icon'
import s from './Layout.module.css'

export default function Layout() {
  const { failed } = useFinanceContext()
  const { pathname, search } = useLocation()
  return <div className={s.layout}>
    <header><div className={s.bar}>
      <Link to="/" className={s.brand}>
        <svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
          <rect width="36" height="36" rx="11" fill="var(--lime)"/>
          <path d="M7 23l7-10m-1 12 10-15m-1 13 7-10" stroke="#151811" strokeWidth="3.6" strokeLinecap="round"/>
        </svg>Поток
      </Link>
      <nav aria-label="Основное меню">
        <NavLink to="/" end><Icon name="overview"/>Обзор</NavLink>
        <NavLink to="/analytics"><Icon name="analytics"/>Аналитика</NavLink>
      </nav>
      <NavLink className="button primary" to="/add" state={{ from: pathname + search }}>
        <Icon name="plus"/>Добавить операцию
      </NavLink>
    </div></header>
    <main>
      {failed && <p role="alert">Браузер не сохраняет изменения. Не закрывайте страницу.</p>}
      <Outlet/>
    </main>
    <footer>Поток · Личные финансы <span>Данные хранятся в этом браузере</span></footer>
  </div>
}
