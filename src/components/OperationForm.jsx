import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFinanceContext } from '../context/FinanceContext'
import { categories, validate, NOTE_LIMIT, parseAmount } from '../utils/validators'
import { day } from '../utils/formatters'
import s from './OperationForm.module.css'

export default function OperationForm({ item, cancel, from }) {
  const { save } = useFinanceContext()
  const navigate = useNavigate()
  const [values, set] = useState(() => item || {
    type: 'expense', title: '', category: '', amount: '', date: day(), status: 'completed', note: ''
  })
  const [touched, touch] = useState({})
  const [submitted, submit] = useState(false)
  const errors = validate(values)
  function handleSubmit(e) {
    e.preventDefault()
    if (Object.keys(errors).length) {
      submit(true)
      e.currentTarget.elements.namedItem(Object.keys(errors)[0])?.focus()
      return
    }
    save({ ...values, amount: parseAmount(values.amount), title: values.title.trim(), note: values.note.trim() })
    if (item) cancel()
    else navigate(from, { replace: true })
  }
  function field(key, label, options) {
    const Tag = options ? 'select' : key === 'note' ? 'textarea' : 'input'
    const limit = key === 'note' ? NOTE_LIMIT : key === 'title' ? 80 : 0
    const length = String(values[key]).length
    const error = (submitted || touched[key] || (limit > 0 && length > limit)) && errors[key]
    const ids = [error ? key + '-error' : '', limit ? key + '-counter' : ''].filter(Boolean).join(' ')
    const props = {
      id: key, name: key, value: values[key], 'aria-invalid': Boolean(error),
      'aria-describedby': ids || undefined, onBlur: () => touch(prev => ({ ...prev, [key]: true })),
      onChange: e => set({ ...values, [key]: e.target.value, ...(key === 'type' ? { category: '' } : {}) })
    }
    return <div className={limit ? s.wide : undefined}>
      <label htmlFor={key}>{label}</label>
      {options ? <select {...props}>{Object.entries(options).map(([v, text]) =>
        <option value={v} key={v}>{text}</option>)}</select> :
        <Tag {...props} type={key === 'date' ? 'date' : undefined}
          inputMode={key === 'amount' ? 'decimal' : undefined} />}
      <div className={s.feedback}>
        {error && <span id={key + '-error'} role="alert">{error}</span>}
        {limit > 0 && <small id={key + '-counter'} className={length > limit ? 'expense' : ''}>{length} / {limit}</small>}
      </div>
    </div>
  }
  return <form className={'panel ' + s.form} noValidate onSubmit={handleSubmit}>
    {field('title', 'Название операции')}
    {field('type', 'Тип', { expense: 'Расход', income: 'Доход' })}
    {field('amount', 'Сумма, ₽')}
    {field('category', 'Категория', Object.fromEntries([['', 'Выберите категорию'],
      ...categories[values.type].map(c => [c, c])]))}
    {field('date', 'Дата')}
    {field('status', 'Статус', { completed: 'Проведена', planned: 'Запланирована' })}
    {field('note', 'Заметка (необязательно)')}
    <div className={'actions ' + s.wide}>
      <button className="primary">{item ? 'Сохранить изменения' : 'Добавить операцию'}</button>
      <button type="button" onClick={cancel}>Отмена</button>
    </div>
  </form>
}
