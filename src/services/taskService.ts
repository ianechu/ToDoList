import type { Task } from '../types/task'

const STORAGE_KEY = 'tasks'

function loadTasks(): Task[] {
  const tasks = localStorage.getItem(STORAGE_KEY)
  return tasks ? JSON.parse(tasks) : []
}

function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export function getTasks(): Task[] {
  return loadTasks()
}

export function getTaskById(id: string): Task | undefined {
  return getTasks().find((task) => task.id === id)
}

export function createTask(title: string, description: string): void {
  const tasks = getTasks()

  const newTask: Task = {
    id: Date.now().toString(),
    title,
    description,
    completed: false,
  }

  tasks.push(newTask)
  saveTasks(tasks)
}

export function updateTask(updatedTask: Task): void {
  const tasks = getTasks()

  const updatedTasks = tasks.map((task) =>
    task.id === updatedTask.id ? updatedTask : task
  )

  saveTasks(updatedTasks)
}

export function deleteTask(id: string): void {
  const tasks = getTasks()

  const filteredTasks = tasks.filter((task) => task.id !== id)

  saveTasks(filteredTasks)
}