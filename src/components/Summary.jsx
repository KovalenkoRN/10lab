import { money } from '../utils/formatters'
import Icon from './Icon'
import s from './Summary.module.css'

function Sparkline({ values, name }) {
  const min = Math.min(...values)
  const span = Math.max(...values) - min || 1
  const points = values.map((y, i) => [i * 160 / (values.length - 1 || 1), 46 - (y - min) * 40 / span])
  const path = points.length > 1 ? 'M' + points.join(' L') : 'M0 46H160'
  return <svg viewBox="0 0 160 55" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id={name} x2="0" y2="1">
      <stop stopColor="currentColor" stopOpacity=".33"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/>
    </linearGradient></defs>
    <path d={path + ' V55 H0 Z'} fill={'url(#' + name + ')'}/>
    <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
  </svg>
}

export default function Summary({ values }) {
  return <section className={s.summary} aria-label="Проведённые операции за всё время">
    {Object.entries({ balance: 'Баланс', income: 'Доходы', expense: 'Расходы' }).map(([name, label]) =>
      <article key={name} className={'panel ' + s.card + ' ' + s[name]}>
        <h2><Icon name={name} size={20}/>{label}</h2>
        <strong>{money(values[name])}</strong>
        <Sparkline values={values.series[name]} name={name}/>
      </article>)}
  </section>
}
