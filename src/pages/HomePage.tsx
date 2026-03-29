import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Task } from '../types/task'
import { getTasks } from '../services/taskService'

function HomePage() {
  const tasks: Task[] = getTasks()

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all')

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || '').toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === 'all' ||
      (filter === 'completed' && task.completed) ||
      (filter === 'pending' && !task.completed)

    return matchesSearch && matchesFilter
  })

  return (
    <div>
      <h1>Lista de tareas</h1>

      <div>
        <label htmlFor="search">Buscar tareas:</label>
        <input
          id="search"
          type="text"
          placeholder="Buscar tareas..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="filter">Filtrar tareas:</label>
        <select
          id="filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value as 'all' | 'completed' | 'pending')}
        >
          <option value="all">Todas</option>
          <option value="completed">Completadas</option>
          <option value="pending">Pendientes</option>
        </select>
      </div>

      {filteredTasks.length === 0 ? (
        <p>No hay tareas</p>
      ) : (
        <ul>
          {filteredTasks.map((task) => (
            <li key={task.id} className="task-list-item">
              <Link to={`/tasks/${task.id}`}>
                <h3>{task.title}</h3>
              </Link>
              <p>{task.description}</p>
              <p>{task.completed ? 'Completada' : 'Pendiente'}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default HomePage