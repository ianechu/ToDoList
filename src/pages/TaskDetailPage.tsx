import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { deleteTask, getTaskById, updateTask } from '../services/taskService'

function TaskDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const task = id ? getTaskById(id) : undefined

  const [title, setTitle] = useState(task?.title || '')
  const [description, setDescription] = useState(task?.description || '')
  const [completed, setCompleted] = useState(task?.completed || false)

  if (!id) {
    return <p>No se ha encontrado el ID de la tarea.</p>
  }

  if (!task) {
    return <p>Tarea no encontrada.</p>
  }

  const handleSave = () => {
    if (!title.trim()) {
      alert('El título es obligatorio')
      return
    }

    updateTask({
      ...task,
      title,
      description,
      completed,
    })

    alert('Tarea actualizada correctamente')
  }

  const handleDelete = () => {
    const confirmed = window.confirm('¿Seguro que quieres eliminar esta tarea?')

    if (!confirmed) return

    deleteTask(task.id)
    alert('Tarea eliminada correctamente')
    navigate('/')
  }

  return (
    <div>
      <h1>Detalle de tarea</h1>

      <div>
        <label htmlFor="title">Título:</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="description">Descripción:</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="completed">Completada:</label>
        <input
          id="completed"
          type="checkbox"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
        />
      </div>

      <button onClick={handleSave}>Guardar cambios</button>
      <button onClick={handleDelete}>Eliminar tarea</button>
    </div>
  )
}

export default TaskDetailPage