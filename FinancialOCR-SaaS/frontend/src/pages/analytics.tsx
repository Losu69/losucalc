import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, BarChart3, TrendingUp, Calendar } from 'lucide-react'
import { Button, Select } from '@components/Common/Forms'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const monthlyData = [
  { month: 'Jan', documents: 450, accuracy: 94.2, errors: 28 },
  { month: 'Feb', documents: 620, accuracy: 95.1, errors: 30 },
  { month: 'Mar', documents: 850, accuracy: 95.8, errors: 36 },
]

const accuracyByType = [
  { name: 'Perfect (99-100%)', value: 45 },
  { name: 'Good (95-98%)', value: 35 },
  { name: 'Fair (90-94%)', value: 15 },
  { name: 'Poor (<90%)', value: 5 },
]

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444']

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('3months')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <BarChart3 className="w-8 h-8 text-primary-600" />
              Analytics
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Detailed insights on your document processing</p>
          </div>
          <div className="flex gap-4">
            <Select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <option value="7days">Last 7 days</option>
              <option value="30days">Last 30 days</option>
              <option value="3months">Last 3 months</option>
              <option value="1year">Last year</option>
            </Select>
            <Button variant="secondary">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>
        </motion.div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: '📊', label: 'Total Documents', value: '1,920', change: '+45%' },
            { icon: '✓', label: 'Avg Accuracy', value: '95.0%', change: '+1.5%' },
            { icon: '⏱️', label: 'Avg Processing', value: '2.3s', change: '-0.5s' },
            { icon: '❌', label: 'Error Rate', value: '2.1%', change: '-0.8%' },
          ].map((kpi, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700"
            >
              <p className="text-3xl mb-2">{kpi.icon}</p>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-1">{kpi.label}</p>
              <div className="flex items-end gap-2">
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{kpi.value}</p>
                <p className="text-green-600 text-sm font-semibold">{kpi.change}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Documents Per Month */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Documents Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="documents" stroke="#f59e0b" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Accuracy Distribution */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Accuracy Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={accuracyByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {accuracyByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Detailed Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700"
        >
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Processing Metrics</h3>
          <div className="space-y-4">
            {[
              { label: 'Average Confidence Score', value: '95.0%', trend: '+1.2%' },
              { label: 'Documents with 95%+ Accuracy', value: '1,824', trend: '+240' },
              { label: 'Processing Time (Avg)', value: '2.3s', trend: '-0.3s' },
              { label: 'Storage Used', value: '24 GB / 100 GB', trend: '+2.1 GB' },
            ].map((metric, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                <span className="font-medium text-slate-900 dark:text-white">{metric.label}</span>
                <div className="text-right">
                  <p className="font-bold text-slate-900 dark:text-white">{metric.value}</p>
                  <p className="text-sm text-green-600">{metric.trend}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
