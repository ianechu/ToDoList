import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createTask } from '../services/taskService'
import { useNotification } from '../../context/useNotification'

function CreateTaskPage() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)

  const navigate = useNavigate()
  const { showNotification } = useNotification()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim()) {
      showNotification('El título es obligatorio')
      return
    }

    setSaving(true)

    await createTask(title, description)

    showNotification('Tarea creada correctamente')
    setSaving(false)
    navigate('/')
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Crear tarea</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="title" className="block mb-2 font-medium">
            Título
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Escribe el título de la tarea"
            className="w-full border p-3 rounded"
            disabled={saving}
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
            placeholder="Escribe una descripción"
            className="w-full border p-3 rounded min-h-[120px]"
            disabled={saving}
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {saving ? 'Guardando...' : 'Guardar tarea'}
        </button>
      </form>
    </div>
  )
}

export default CreateTaskPage