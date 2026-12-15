import { useMemo } from 'react'
import { useFinanceContext } from '../context/FinanceContext'
import { summarize, totals } from '../utils/calculations'
import { money, percent } from '../utils/formatters'
import s from './AnalyticsPage.module.css'

const palette = ['#c0f77c','#a995ff','#6fc6fc','#ff9984','#efc25c','#64dec2','#f399cb','#cad1dd']
function Breakdown({ list, type, amount }) {
  const rows = useMemo(() => summarize(list, type), [list, type])
  let start = 0
  const stops = rows.map(({ percent }, i) => {
    const from = start
    start += percent
    return palette[i] + ' ' + from + '% ' + start + '%'
  })
  return <section className="panel">
    <h2>{type === 'income' ? 'Доходы' : 'Расходы'}</h2>
    {!rows.length ? <p className="muted">Проведённых операций пока нет</p> : <>
      <div className={s.ring} style={{ background: 'conic-gradient(' + stops.join(',') + ')' }}>
        <div><small>Всего</small><strong>{money(amount)}</strong></div>
      </div>
      {rows.map((row, i) => <article key={row.category}>
        <i style={{ background: palette[i] }}/>
        <div><h3>{row.category}</h3><small>Операций: {row.count}</small></div>
        <div><strong>{money(row.total)}</strong><small>{percent(row.percent)}</small></div>
      </article>)}
    </>}
  </section>
}

export default function AnalyticsPage() {
  const { list } = useFinanceContext()
  const sum = useMemo(() => totals(list), [list])
  return <>
    <h1>Аналитика</h1><p className="muted">Проведённые операции за всё время. Плановые платежи не учитываются.</p>
    <div className={s.columns}>
      <Breakdown list={list} amount={sum.expense} type="expense"/>
      <Breakdown list={list} amount={sum.income} type="income"/>
    </div>
  </>
}
