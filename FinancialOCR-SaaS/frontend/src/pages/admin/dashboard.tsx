import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button, Input, Select } from '@components/Common/Forms'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Users, FileText, TrendingUp, AlertCircle } from 'lucide-react'

const analyticsData = [
  { date: 'Mon', documents: 120, accuracy: 94 },
  { date: 'Tue', documents: 150, accuracy: 95 },
  { date: 'Wed', documents: 180, accuracy: 93 },
  { date: 'Thu', documents: 200, accuracy: 96 },
  { date: 'Fri', documents: 220, accuracy: 97 },
  { date: 'Sat', documents: 90, accuracy: 95 },
  { date: 'Sun', documents: 70, accuracy: 94 },
]

export default function AdminDashboardPage() {
  const [timeRange, setTimeRange] = useState('week')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Admin Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">System overview and management</p>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Users, label: 'Active Users', value: '1,234', change: '+12%' },
            { icon: FileText, label: 'Documents Processed', value: '12,456', change: '+8%' },
            { icon: TrendingUp, label: 'Avg Accuracy', value: '95.2%', change: '+0.5%' },
            { icon: AlertCircle, label: 'Failed Extraction', value: '34', change: '-5%' },
          ].map((kpi, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center justify-between mb-4">
                <kpi.icon className="w-8 h-8 text-primary-600" />
                <span className="text-green-600 text-sm font-semibold">{kpi.change}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-1">{kpi.label}</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{kpi.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Documents Per Day */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Documents Processed</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="documents"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={{ fill: '#f59e0b', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Accuracy Trends */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">OCR Accuracy Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Legend />
                <Bar dataKey="accuracy" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* System Status & Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* System Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">System Status</h3>
            <div className="space-y-4">
              {[
                { service: 'Database', status: 'healthy', uptime: '99.9%' },
                { service: 'API Server', status: 'healthy', uptime: '100%' },
                { service: 'OCR Engine', status: 'healthy', uptime: '98.5%' },
                { service: 'Storage', status: 'warning', uptime: '97.2%' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{item.service}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Uptime: {item.uptime}</p>
                  </div>
                  <div
                    className={`w-3 h-3 rounded-full ${
                      item.status === 'healthy' ? 'bg-green-500' : 'bg-yellow-500'
                    }`}
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="secondary" className="w-full justify-center">
                View User Management
              </Button>
              <Button variant="secondary" className="w-full justify-center">
                System Configuration
              </Button>
              <Button variant="secondary" className="w-full justify-center">
                Export Reports
              </Button>
              <Button variant="secondary" className="w-full justify-center">
                Manage API Keys
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
