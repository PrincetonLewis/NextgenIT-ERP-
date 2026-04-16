'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface Notification {
  id: string
  title: string
  message: string
  moduleName?: string
  isRead: boolean
  createdAt: string
}

export function NotificationsTable() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchNotifications()
  }, [])

  async function fetchNotifications() {
    try {
      const response = await fetch('/api/notifications')
      if (response.ok) {
        const data = await response.json()
        setNotifications(data)
      }
    } catch (error) {
      console.error('Failed to fetch notifications')
    }
    setLoading(false)
  }

  async function markAsRead(id: string) {
    try {
      await fetch(`/api/notifications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isRead: true })
      })
      fetchNotifications()
    } catch (error) {
      console.error('Failed to mark as read')
    }
  }

  async function markAllAsRead() {
    try {
      await fetch('/api/notifications/read-all', { method: 'PATCH' })
      fetchNotifications()
    } catch (error) {
      console.error('Failed to mark all as read')
    }
  }

  if (loading) {
    return <div>Loading notifications...</div>
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Notifications</h2>
        <Button onClick={markAllAsRead} variant="outline">
          Mark All as Read
        </Button>
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`p-4 rounded-lg border ${
              notification.isRead ? 'bg-slate-50 border-slate-200' : 'bg-blue-50 border-blue-200'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-medium text-slate-900">{notification.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{notification.message}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                  {notification.moduleName && <span>Module: {notification.moduleName}</span>}
                  <span>{new Date(notification.createdAt).toLocaleString()}</span>
                </div>
              </div>
              {!notification.isRead && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => markAsRead(notification.id)}
                >
                  Mark as Read
                </Button>
              )}
            </div>
          </div>
        ))}
        {notifications.length === 0 && (
          <div className="py-8 text-center text-slate-500">
            No notifications found.
          </div>
        )}
      </div>
    </Card>
  )
}
