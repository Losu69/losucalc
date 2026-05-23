import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Trash2, Archive, Check } from 'lucide-react'
import toast from 'react-hot-toast'

interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  timestamp: string
  read: boolean
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'success',
      title: 'Document Processed',
      message: 'Your document "Loan_Application.pdf" has been successfully processed with 96% confidence.',
      timestamp: '5 mins ago',
      read: false,
    },
    {
      id: '2',
      type: 'info',
      title: 'Monthly Limit Reached',
      message: 'You have used 85% of your monthly document limit. Upgrade to Pro for unlimited processing.',
      timestamp: '2 hours ago',
      read: false,
    },
    {
      id: '3',
      type: 'warning',
      title: 'Processing Failed',
      message: 'Document "Financial_Report.pdf" could not be processed. Please try uploading again.',
      timestamp: '4 hours ago',
      read: true,
    },
    {
      id: '4',
      type: 'success',
      title: 'Export Complete',
      message: 'Your data export is ready for download.',
      timestamp: '1 day ago',
      read: true,
    },
  ])

  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-l-4 border-green-500 bg-green-50 dark:bg-green-900'
      case 'error':
        return 'border-l-4 border-red-500 bg-red-50 dark:bg-red-900'
      case 'warning':
        return 'border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900'
      case 'info':
        return 'border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900'
      default:
        return ''
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return '✓'
      case 'error':
        return '✕'
      case 'warning':
        return '⚠'
      case 'info':
        return 'ℹ'
      default:
        return '•'
    }
  }

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
    toast.success('Notification deleted')
  }

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
    toast.success('All notifications marked as read')
  }

  const filteredNotifications = notifications.filter(
    (n) => filter === 'all' || !n.read
  )

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <Bell className="w-8 h-8 text-primary-600" />
              Notifications
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-semibold"
            >
              Mark all as read
            </button>
          )}
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-4 mb-8"
        >
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'unread'
                ? 'bg-primary-600 text-white'
                : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Unread
          </button>
        </motion.div>

        {/* Notifications List */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredNotifications.map((notif, idx) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: idx * 0.05 }}
                className={`p-6 rounded-lg border ${getNotificationColor(notif.type)} ${
                  !notif.read ? 'border-l-4 shadow-md' : 'opacity-75'
                } transition-all hover:shadow-lg`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-700 flex items-center justify-center flex-shrink-0 text-primary-600 font-bold">
                      {getIcon(notif.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-900 dark:text-white">{notif.title}</h3>
                        {!notif.read && (
                          <span className="inline-block w-2 h-2 bg-primary-600 rounded-full"></span>
                        )}
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 mt-1">{notif.message}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{notif.timestamp}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 ml-4">
                    {!notif.read && (
                      <button
                        onClick={() => handleMarkAsRead(notif.id)}
                        className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-lg transition"
                        title="Mark as read"
                      >
                        <Check className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(notif.id)}
                      className="p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredNotifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Bell className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
