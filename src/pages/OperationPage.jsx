import { useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import OperationForm from '../components/OperationForm'
import StatusView from '../components/StatusView'
import { useOperations } from '../hooks/useOperations'
import { useFinanceContext } from '../context/FinanceContext'
import { dateLabel, money } from '../utils/formatters'
import Icon from '../components/Icon'
import s from './OperationPage.module.css'

function Details({ item, back }) {
  const [editing, edit] = useState(false)
  const [confirm, ask] = useState(false)
  const { remove, save } = useFinanceContext()
  const planned = item.status === 'planned'
  if (editing) return <><h1>Изменить операцию</h1>
    <OperationForm item={item} cancel={() => edit(false)}/></>
  return <article className={'panel ' + s.detail}>
    <h1>{item.title}</h1>
    <strong className={item.type}>{item.type === 'income' ? '+' : '−'}{money(item.amount)}</strong>
    <dl>
      <dt>Тип</dt><dd>{item.type === 'income' ? 'Доход' : 'Расход'}</dd>
      <dt>Категория</dt><dd>{item.category}</dd>
      <dt>Дата</dt><dd>{dateLabel(item.date)}</dd>
      <dt>Статус</dt><dd>{planned ? 'Запланирована' : 'Проведена'}</dd>
    </dl>
    {item.note && <p>{item.note}</p>}
    {confirm ? <div className="actions">
      <span>Удалить эту операцию?</span>
      <button className="expense" onClick={() => { remove(item.id); back() }}>Да, удалить</button>
      <button onClick={() => ask(false)}>Отмена</button>
    </div> : <div className="actions">
      <button className="primary" onClick={() => edit(true)}>Изменить</button>
      {planned && <button onClick={() => save({ ...item, status: 'completed' })}>Провести</button>}
      <button className="expense" onClick={() => ask(true)}>Удалить</button>
    </div>}
  </article>
}

function LoadDetails({ id, back }) {
  const state = useOperations('', id)
  return <StatusView state={state}>{state.data && <Details item={state.data} back={back}/>}</StatusView>
}

export default function OperationPage() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const source = location.state?.from
  const from = source && source !== '/add' ? source : '/'
  const back = () => navigate(from, { replace: true })
  return <section className={s.page}>
    <button className={s.back} onClick={back}><Icon name="back"/>Назад</button>
    {id ? <LoadDetails key={id} id={id} back={back}/> : <>
      <h1>Новая операция</h1><OperationForm from={from} cancel={back}/>
    </>}
  </section>
}
