import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import { FinanceProvider } from './context/FinanceContext'
import App from './App'
import './styles/variables.css'

const Router = location.protocol === 'file:' ? HashRouter : BrowserRouter
createRoot(document.getElementById('root')).render(
  <Router><FinanceProvider><App/></FinanceProvider></Router>
)
