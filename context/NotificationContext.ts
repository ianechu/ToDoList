import { createContext } from 'react'

export type NotificationContextType = {
  message: string
  showNotification: (message: string) => void
}

export const NotificationContext = createContext<NotificationContextType | undefined>(undefined)