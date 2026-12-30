import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './app/layout'
import { DashboardPage } from './app/pages/dashboard'
import { TasksPage } from './app/pages/tasks'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
