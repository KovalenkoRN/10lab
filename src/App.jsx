import OperationPage from './pages/OperationPage'
import AnalyticsPage from './pages/AnalyticsPage'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return <Routes>
    <Route element={<Layout/>}>
      <Route index element={<HomePage/>}/>
      <Route path="transaction/:id" element={<OperationPage/>}/>
      <Route path="add" element={<OperationPage/>}/>
      <Route path="analytics" element={<AnalyticsPage/>}/>
      <Route path="*" element={<NotFoundPage/>}/>
    </Route>
  </Routes>
}
