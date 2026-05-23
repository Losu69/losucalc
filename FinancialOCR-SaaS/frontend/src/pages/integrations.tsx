import React from 'react'
import { motion } from 'framer-motion'
import { Button, Input, Select, Textarea } from '@components/Common/Forms'
import { FeatureCard, AlertBox } from '@components/Common/Cards'
import { Eye, EyeOff } from 'lucide-react'

export default function IntegrationPage() {
  const [showApiKey, setShowApiKey] = React.useState(false)

  const integrations = [
    {
      name: 'Zapier',
      icon: '⚡',
      description: 'Connect with 5000+ apps',
      status: 'coming-soon',
    },
    {
      name: 'Slack',
      icon: '💬',
      description: 'Get notifications in Slack',
      status: 'coming-soon',
    },
    {
      name: 'Google Sheets',
      icon: '📊',
      description: 'Auto-sync to spreadsheets',
      status: 'coming-soon',
    },
    {
      name: 'AWS S3',
      icon: '☁️',
      description: 'Store files in AWS',
      status: 'available',
    },
    {
      name: 'Azure Storage',
      icon: '🔷',
      description: 'Store files in Azure',
      status: 'available',
    },
    {
      name: 'Google Cloud',
      icon: '🌥️',
      description: 'Store files in GCP',
      status: 'available',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Integrations</h1>
          <p className="text-slate-600 dark:text-slate-400">Connect with your favorite tools and services</p>
        </motion.div>

        {/* Available Integrations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Available Integrations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {integrations.map((integration, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className={`p-6 rounded-lg border-2 transition ${
                  integration.status === 'available'
                    ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-primary-600'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-60'
                }`}
              >
                <div className="text-4xl mb-4">{integration.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{integration.name}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{integration.description}</p>
                <Button
                  variant={integration.status === 'available' ? 'primary' : 'secondary'}
                  className="w-full justify-center"
                  disabled={integration.status !== 'available'}
                >
                  {integration.status === 'available' ? 'Connect' : 'Coming Soon'}
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Webhook Configuration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-800 rounded-lg p-8 border border-slate-200 dark:border-slate-700 mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Webhook Configuration</h2>

          <AlertBox
            type="info"
            title="Webhooks"
            message="Receive real-time notifications when documents are processed"
          />

          <div className="mt-6 space-y-6">
            <div>
              <label className="block font-semibold text-slate-900 dark:text-white mb-2">Webhook URL</label>
              <div className="flex gap-2">
                <Input
                  value="https://yourdomain.com/webhooks/ocr"
                  disabled
                  className="flex-1"
                />
                <Button variant="secondary">Copy</Button>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-900 dark:text-white mb-2">Events</label>
              <div className="space-y-2">
                {[
                  { label: 'Document Uploaded', checked: true },
                  { label: 'Processing Started', checked: true },
                  { label: 'Processing Completed', checked: true },
                  { label: 'Processing Failed', checked: false },
                ].map((event, idx) => (
                  <label key={idx} className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded">
                    <input type="checkbox" checked={event.checked} className="w-4 h-4 rounded" />
                    <span className="text-slate-900 dark:text-white">{event.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <Button variant="primary" className="w-full justify-center">
              Save Webhook Configuration
            </Button>
          </div>
        </motion.div>

        {/* API Connection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-800 rounded-lg p-8 border border-slate-200 dark:border-slate-700"
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Direct API Connection</h2>

          <div className="space-y-6">
            <div>
              <label className="block font-semibold text-slate-900 dark:text-white mb-2">API Key</label>
              <div className="flex gap-2">
                <Input
                  type={showApiKey ? 'text' : 'password'}
                  value="sk_live_1234567890abcdefghijk"
                  disabled
                  className="flex-1"
                />
                <Button
                  variant="secondary"
                  onClick={() => setShowApiKey(!showApiKey)}
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-900 dark:text-white mb-2">Endpoint</label>
              <Input value="https://api.financialocr.com/v1" disabled />
            </div>

            <AlertBox
              type="warning"
              title="Test Your Connection"
              message="Use these credentials to test your API connection before deploying to production"
            />

            <Button variant="primary" className="w-full justify-center">
              Test Connection
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
