import { useState, type ReactNode } from 'react'
import { NotificationContext } from './NotificationContext'

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('')

  const showNotification = (message: string) => {
    setMessage(message)

    setTimeout(() => {
      setMessage('')
    }, 3000)
  }

  return (
    <NotificationContext.Provider value={{ message, showNotification }}>
      {children}
    </NotificationContext.Provider>
  )
}