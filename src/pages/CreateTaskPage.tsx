import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createTask } from '../services/taskService'

function CreateTaskPage() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim()) {
      alert('El título es obligatorio')
      return
    }

    createTask(title, description)
    navigate('/')
  }

  return (
    <div>
      <h1>Crear tarea</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Título:</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Escribe el título de la tarea"
          />
        </div>

        <div>
          <label htmlFor="description">Descripción:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Escribe una descripción"
          />
        </div>

        <button type="submit">Guardar tarea</button>
      </form>
    </div>
  )
}

export default CreateTaskPage