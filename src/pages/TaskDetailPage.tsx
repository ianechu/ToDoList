import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { deleteTask, getTaskById, updateTask } from '../services/taskService'
import type { Task } from '../types/task'
import { useNotification } from '../../context/useNotification'

function TaskDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { showNotification } = useNotification()

  const [task, setTask] = useState<Task | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    async function loadTask() {
      if (!id) return

      const data = await getTaskById(id)

      if (!data) {
        setLoading(false)
        return
      }

      setTask(data)
      setTitle(data.title)
      setDescription(data.description || '')
      setCompleted(data.completed)
      setLoading(false)
    }

    loadTask()
  }, [id])

  if (loading) {
    return <p className="max-w-2xl mx-auto p-6 text-gray-500">Cargando tarea...</p>
  }

  if (!task) {
    return <p className="max-w-2xl mx-auto p-6 text-gray-500">Tarea no encontrada.</p>
  }

  const handleSave = async () => {
    if (!title.trim()) {
      showNotification('El título es obligatorio')
      return
    }

    setSaving(true)

    await updateTask({
      ...task,
      title,
      description,
      completed,
    })

    showNotification('Tarea actualizada correctamente')
    setSaving(false)
  }

  const handleDelete = async () => {
    const confirmed = window.confirm('¿Seguro que quieres eliminar esta tarea?')

    if (!confirmed) return

    setSaving(true)

    await deleteTask(task.id)

    showNotification('Tarea eliminada correctamente')
    setSaving(false)
    navigate('/')
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Detalle de tarea</h1>

      <div className="space-y-5">
        <div>
          <label htmlFor="title" className="block mb-2 font-medium">
            Título
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={saving}
            className="w-full border p-3 rounded"
          />
        </div>

        <div>
          <label htmlFor="description" className="block mb-2 font-medium">
            Descripción
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={saving}
            className="w-full border p-3 rounded min-h-[120px]"
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            id="completed"
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
            disabled={saving}
          />
          <label htmlFor="completed" className="font-medium">
            Marcar como completada
          </label>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Guardando...' : 'Guardar cambios'}
          </button>

          <button
            onClick={handleDelete}
            disabled={saving}
            className="bg-red-600 text-white px-5 py-2 rounded hover:bg-red-700 disabled:opacity-50"
          >
            {saving ? 'Eliminando...' : 'Eliminar tarea'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskDetailPage