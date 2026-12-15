import { useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { useFinanceContext } from '../context/FinanceContext'
import { useOperations } from '../hooks/useOperations'
import { defaults, totals, filterList } from '../utils/calculations'
import { validateRange, categories } from '../utils/validators'
import { dateLabel, money } from '../utils/formatters'
import Summary from '../components/Summary'
import StatusView from '../components/StatusView'
import Icon from '../components/Icon'
import s from './HomePage.module.css'

function Filters({ filters, change, clear, error }) {
  const options = filters.type && Object.hasOwn(categories, filters.type)
    ? categories[filters.type] : Object.values(categories).flat()
  return <section className={'panel ' + s.filters}>
    <div className={s.line}><h2><Icon name="sliders"/>Фильтры</h2>
      <button onClick={clear}>Сбросить</button></div>
    <label>Тип операции<select value={filters.type} onChange={e => change({ type: e.target.value, category: '' })}>
      <option value="">Все типы</option><option value="income">Доход</option><option value="expense">Расход</option>
    </select></label>
    <label>Категория<select value={filters.category} onChange={e => change({ category: e.target.value })}>
      <option value="">Все категории</option>{options.map(c => <option key={c}>{c}</option>)}
    </select></label>
    <fieldset><legend>Сумма, ₽</legend>
      {['min', 'max'].map((key, i) => <input key={key} inputMode="decimal" aria-label={i ? 'Сумма до' : 'Сумма от'}
        placeholder={i ? 'До' : 'От'} value={filters[key]} aria-invalid={Boolean(error)}
        aria-describedby={error ? 'range' : undefined} onChange={e => change({ [key]: e.target.value })}/>)}
    </fieldset>
    {error && <p role="alert" id="range">{error}</p>}
  </section>
}

function CategoryIcon({ item }) {
  // У учебных операций нет фотографий. Для них и при сбое загрузки используем локальный SVG.
  const [failed, setFailed] = useState(false)
  if (!item.image || failed) return <Icon name={item.category} size={21}/>
  return <img alt="" width="24" height="24" src={item.image} onError={() => setFailed(true)}/>
}

function Row({ item, from }) {
  const planned = item.status === 'planned'
  return <article>
    <Link className={s.row} to={'/transaction/' + item.id} state={{ from }}>
      <span className={s.badge}><CategoryIcon item={item}/></span>
      <div><h3>{item.title}</h3><small>{item.category}</small></div>
      <div className={s.amount}>
        <strong className={planned ? s.plan : item.type}>{item.type === 'income' ? '+' : '−'}{money(item.amount)}</strong>
        <small>{planned && <Icon name="planned" size={14}/>}{dateLabel(item.date)}</small>
        {planned && <small className={s.plan}>В плане</small>}
      </div>
      <Icon name="arrow" size={16}/>
    </Link>
  </article>
}

export default function HomePage() {
  const { list } = useFinanceContext()
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const filters = useMemo(() => Object.fromEntries(Object.keys(defaults).map(k => [k, params.get(k) || ''])), [params])
  function change(patch) {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v)
      else next.delete(k)
    }
    setParams(next, { replace: true })
  }
  const clear = () => setParams({}, { replace: true })
  const state = useOperations(filters.query)
  const error = validateRange(filters)
  const shown = useMemo(() => error ? [] : filterList(state.data ?? [], filters), [state.data, filters, error])
  const values = useMemo(() => totals(list), [list])
  return <>
    <div className={s.title}><h1>Обзор финансов</h1><span>За всё время</span></div>
    <Summary values={values}/>
    <div className={s.grid}>
      <aside>
        <Filters filters={filters} change={change} clear={clear} error={error}/>
        <section className={'panel ' + s.forecast}>
          <h2><Icon name="planned"/>Прогноз баланса</h2>
          <strong>{money(values.forecast)}</strong><small>С учётом всех запланированных операций</small>
        </section>
      </aside>
      <section className={'panel ' + s.feed}>
        <div className={s.line}><h2>Операции</h2>
          <div className={s.tabs}>{Object.entries({ '': 'Все', completed: 'Проведены', planned: 'В плане' }).map(([key, text]) =>
            <button key={key} onClick={() => change({ status: key })} aria-pressed={filters.status === key}>{text}</button>)}</div>
        </div>
        <div className={s.search}><Icon name="search"/><input type="search" aria-label="Поиск операций"
          placeholder="Поиск по названию или заметке" value={filters.query} onChange={e => change({ query: e.target.value })}/></div>
        {error ? <p className="muted">Исправьте диапазон суммы в фильтрах.</p> :
          <StatusView state={state}>
            {!shown.length && <div className={s.empty}>{list.length ? <>
              <p>Операций по этим условиям нет</p><button onClick={clear}>Сбросить фильтры</button></> :
              <Link className="button" to="/add">Добавить первую операцию</Link>}</div>}
            {shown.map(item => <Row key={item.id} item={item} from={location.pathname + location.search}/>)}
          </StatusView>}
      </section>
    </div>
  </>
}
