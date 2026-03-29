import { Routes, Route, Link } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CreateTaskPage from './pages/CreateTaskPage'
import TaskDetailPage from './pages/TaskDetailPage'

function App() {
  return (
    <div className="app-container">
      <nav className="app-nav">
        <Link to="/" className="app-nav-link">Home</Link>
        <Link to="/create">Crear tarea</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreateTaskPage />} />
        <Route path="/tasks/:id" element={<TaskDetailPage />} />
      </Routes>

    </div>
  )
}

export default App