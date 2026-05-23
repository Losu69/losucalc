import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button, Input, Select, Checkbox } from '@components/Common/Forms'
import { AlertBox, ProgressStepper } from '@components/Common/Cards'
import { Save, Bell, Lock, Eye } from 'lucide-react'
import { Tabs } from '@components/Common/Modal'

export default function SettingsPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [settings, setSettings] = useState({
    fullName: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    company: 'Your Company',
    ocrEngine: 'paddleocr',
    exportFormat: 'excel',
    notifications: true,
    emailAlerts: true,
    darkMode: false,
  })

  const handleChange = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const tabs = [
    {
      label: 'Profile',
      content: (
        <div className="max-w-2xl space-y-6">
          <Input
            label="Full Name"
            value={settings.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
          />
          <Input
            label="Email Address"
            type="email"
            value={settings.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
          <Input
            label="Phone Number"
            value={settings.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
          <Input
            label="Company Name"
            value={settings.company}
            onChange={(e) => handleChange('company', e.target.value)}
          />
          <Button variant="primary" icon={<Save className="w-4 h-4" />}>
            Save Profile
          </Button>
        </div>
      ),
    },
    {
      label: 'Processing',
      content: (
        <div className="max-w-2xl space-y-6">
          <Select
            label="Primary OCR Engine"
            value={settings.ocrEngine}
            onChange={(e) => handleChange('ocrEngine', e.target.value)}
            options={[
              { value: 'paddleocr', label: 'PaddleOCR (Recommended)' },
              { value: 'tesseract', label: 'Tesseract' },
              { value: 'easyocr', label: 'EasyOCR' },
            ]}
          />
          <Select
            label="Default Export Format"
            value={settings.exportFormat}
            onChange={(e) => handleChange('exportFormat', e.target.value)}
            options={[
              { value: 'excel', label: 'Excel (.xlsx)' },
              { value: 'pdf', label: 'PDF' },
              { value: 'csv', label: 'CSV' },
              { value: 'png', label: 'PNG' },
            ]}
          />
          <Checkbox
            label="Enable GPU Acceleration"
            defaultChecked={false}
          />
          <Button variant="primary" icon={<Save className="w-4 h-4" />}>
            Save Settings
          </Button>
        </div>
      ),
    },
    {
      label: 'Notifications',
      content: (
        <div className="max-w-2xl space-y-6">
          <div className="space-y-4">
            <Checkbox
              label="Receive notifications for processing completion"
              checked={settings.notifications}
              onChange={(e) => handleChange('notifications', e.target.checked)}
            />
            <Checkbox
              label="Email alerts for failed documents"
              checked={settings.emailAlerts}
              onChange={(e) => handleChange('emailAlerts', e.target.checked)}
            />
            <Checkbox label="Weekly digest of statistics" />
            <Checkbox label="Promotional emails and updates" />
          </div>
          <Button variant="primary" icon={<Bell className="w-4 h-4" />}>
            Save Preferences
          </Button>
        </div>
      ),
    },
    {
      label: 'Security',
      content: (
        <div className="max-w-2xl space-y-6">
          <AlertBox
            type="info"
            title="Two-Factor Authentication"
            message="Add an extra layer of security to your account"
            action={
              <Button variant="secondary" size="sm">
                Enable 2FA
              </Button>
            }
          />
          <div className="space-y-4">
            <Input label="Current Password" type="password" />
            <Input label="New Password" type="password" />
            <Input label="Confirm Password" type="password" />
          </div>
          <Button variant="primary" icon={<Lock className="w-4 h-4" />}>
            Change Password
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Settings</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Manage your profile and preferences
          </p>
        </motion.div>

        {/* Settings Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
        >
          <Tabs tabs={tabs} />
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-xl p-6"
        >
          <h3 className="text-lg font-bold text-red-900 dark:text-red-100 mb-4">Danger Zone</h3>
          <p className="text-red-800 dark:text-red-200 mb-4">
            These actions cannot be undone. Please proceed with caution.
          </p>
          <div className="flex gap-4">
            <Button variant="danger">Delete All Documents</Button>
            <Button variant="danger">Delete Account</Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
