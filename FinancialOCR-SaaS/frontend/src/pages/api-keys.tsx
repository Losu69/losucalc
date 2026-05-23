import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button, Input, Select, Textarea } from '@components/Common/Forms'
import { AlertBox } from '@components/Common/Cards'
import toast from 'react-hot-toast'

export default function APIKeysPage() {
  const [apiKeys, setApiKeys] = useState([
    { id: '1', name: 'Development', key: 'sk_test_1234567890abcdefg', created: '2024-01-15', lastUsed: '2 hours ago', active: true },
    { id: '2', name: 'Production', key: 'sk_live_abcdefg1234567890', created: '2024-02-01', lastUsed: '5 mins ago', active: true },
    { id: '3', name: 'Old Integration', key: 'sk_test_oldkey1234567890', created: '2023-12-01', lastUsed: '3 months ago', active: false },
  ])

  const [showNewKeyModal, setShowNewKeyModal] = useState(false)
  const [newKeyName, setNewKeyName] = useState('')

  const handleCreateKey = () => {
    if (!newKeyName.trim()) return
    
    const newKey = {
      id: Date.now().toString(),
      name: newKeyName,
      key: `sk_test_${Math.random().toString(36).substring(2, 15)}`,
      created: new Date().toLocaleDateString(),
      lastUsed: 'Never',
      active: true,
    }
    
    setApiKeys([...apiKeys, newKey])
    setNewKeyName('')
    setShowNewKeyModal(false)
    toast.success('API key created')
  }

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key)
    toast.success('API key copied to clipboard')
  }

  const handleDeleteKey = (id: string) => {
    setApiKeys(apiKeys.filter((k) => k.id !== id))
    toast.success('API key deleted')
  }

  const handleToggleKey = (id: string) => {
    setApiKeys(apiKeys.map((k) => (k.id === id ? { ...k, active: !k.active } : k)))
    toast.success('API key updated')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">API Keys</h1>
            <p className="text-slate-600 dark:text-slate-400">Manage your API authentication keys</p>
          </div>
          <Button variant="primary" onClick={() => setShowNewKeyModal(true)}>
            Create New Key
          </Button>
        </motion.div>

        {/* Warning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <AlertBox
            type="warning"
            title="Keep your keys secret"
            message="Never share your API keys in public repositories or email. Treat them like passwords."
          />
        </motion.div>

        {/* API Keys List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {apiKeys.map((apiKey, idx) => (
            <div
              key={apiKey.id}
              className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    {apiKey.name}
                    <span
                      className={`inline-block w-2 h-2 rounded-full ${
                        apiKey.active ? 'bg-green-500' : 'bg-gray-400'
                      }`}
                    />
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Created {apiKey.created}</p>
                </div>
                <div className="flex gap-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={apiKey.active}
                      onChange={() => handleToggleKey(apiKey.id)}
                      className="w-4 h-4 rounded"
                    />
                    <span className="text-sm text-slate-600 dark:text-slate-400">Active</span>
                  </label>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between">
                  <code className="text-sm text-slate-600 dark:text-slate-300 font-mono truncate">
                    {apiKey.key}
                  </code>
                  <button
                    onClick={() => handleCopyKey(apiKey.key)}
                    className="ml-4 px-3 py-1 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 flex-shrink-0"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                <span>Last used: {apiKey.lastUsed}</span>
                <button
                  onClick={() => handleDeleteKey(apiKey.id)}
                  className="text-red-600 hover:text-red-700 font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Create Key Modal */}
        {showNewKeyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-700"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Create New API Key</h2>
              
              <Input
                label="Key Name"
                placeholder="e.g., Production Integration"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                className="mb-6"
              />

              <Textarea
                label="Description (Optional)"
                placeholder="What will you use this key for?"
                rows={3}
                className="mb-6"
              />

              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  onClick={() => setShowNewKeyModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  onClick={handleCreateKey}
                  className="flex-1"
                >
                  Create Key
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
