import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Task } from '../types/task'
import { getTasks } from '../services/taskService'

function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all')

  useEffect(() => {
    async function loadData() {
      const data = await getTasks()
      setTasks(data)
      setLoading(false)
    }

    loadData()
  }, [])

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
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Lista de tareas</h1>

        <Link to="/create">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Crear tarea
          </button>
        </Link>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="flex-1">
          <label htmlFor="search" className="block mb-1 font-medium">
            Buscar tareas
          </label>
          <input
            id="search"
            type="text"
            placeholder="Buscar por título o descripción..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label htmlFor="filter" className="block mb-1 font-medium">
            Filtrar
          </label>
          <select
            id="filter"
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value as 'all' | 'completed' | 'pending')
            }
            className="border p-2 rounded"
          >
            <option value="all">Todas</option>
            <option value="completed">Completadas</option>
            <option value="pending">Pendientes</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p className="text-gray-500">Cargando tareas...</p>
      ) : filteredTasks.length === 0 ? (
        <p className="text-gray-500">No hay tareas</p>
      ) : (
        <ul className="space-y-4">
          {filteredTasks.map((task) => (
            <li key={task.id} className="border rounded p-4 shadow-sm">
              <Link to={`/tasks/${task.id}`}>
                <h3 className="text-lg font-semibold hover:underline">
                  {task.title}
                </h3>
              </Link>

              <p className="text-gray-600 mt-1">
                {task.description || 'Sin descripción'}
              </p>

              <p className="mt-3 text-sm">
                {task.completed ? '✅ Completada' : '⏳ Pendiente'}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default HomePage