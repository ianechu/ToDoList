import type { Task } from '../types/task'

const STORAGE_KEY = 'tasks'

function loadTasks(): Task[] {
  const tasks = localStorage.getItem(STORAGE_KEY)
  return tasks ? JSON.parse(tasks) : []
}

function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

function simulateDelay<T>(data: T, delay = 500): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay)
  })
}

export async function getTasks(): Promise<Task[]> {
  return simulateDelay(loadTasks())
}

export async function getTaskById(id: string): Promise<Task | undefined> {
  const tasks = loadTasks()
  const task = tasks.find((task) => task.id === id)
  return simulateDelay(task)
}

export async function createTask(title: string, description: string): Promise<void> {
  const tasks = loadTasks()

  const newTask: Task = {
    id: Date.now().toString(),
    title,
    description,
    completed: false,
  }

  tasks.push(newTask)
  saveTasks(tasks)

  return simulateDelay(undefined)
}

export async function updateTask(updatedTask: Task): Promise<void> {
  const tasks = loadTasks()

  const updatedTasks = tasks.map((task) =>
    task.id === updatedTask.id ? updatedTask : task
  )

  saveTasks(updatedTasks)

  return simulateDelay(undefined)
}

export async function deleteTask(id: string): Promise<void> {
  const tasks = loadTasks()

  const filteredTasks = tasks.filter((task) => task.id !== id)

  saveTasks(filteredTasks)

  return simulateDelay(undefined)
}