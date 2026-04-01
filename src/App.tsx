import { Routes, Route, Link } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CreateTaskPage from './pages/CreateTaskPage'
import TaskDetailPage from './pages/TaskDetailPage'
import { NotificationProvider } from '../context/NotificationProvider'
import { useNotification } from '../context/useNotification'
import Notification from './components/Notification'

function AppContent() {
  const { message } = useNotification()

  return (
    <>
      <nav>
        <Link to="/">Home</Link> | <Link to="/create">Crear tarea</Link>
      </nav>

      <Notification message={message} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreateTaskPage />} />
        <Route path="/tasks/:id" element={<TaskDetailPage />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <NotificationProvider>
        <AppContent />
    </NotificationProvider>
  )
}

export default App