import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button, Input, Select } from '@components/Common/Forms'
import { FileText, AlertCircle, Download } from 'lucide-react'
import toast from 'react-hot-toast'

interface ProcessingJob {
  id: string
  filename: string
  status: 'queued' | 'processing' | 'completed' | 'failed'
  progress: number
  submitted: string
  completed?: string
  confidence?: number
  tables?: number
}

export default function ProcessingQueuePage() {
  const [jobs, setJobs] = useState<ProcessingJob[]>([
    { id: '1', filename: 'Loan_App_Q1.pdf', status: 'processing', progress: 65, submitted: '2 mins ago' },
    { id: '2', filename: 'Financial_Stmt.pdf', status: 'completed', progress: 100, submitted: '15 mins ago', completed: '12 mins ago', confidence: 0.96, tables: 5 },
    { id: '3', filename: 'Income_Report.pdf', status: 'queued', progress: 0, submitted: '1 min ago' },
    { id: '4', filename: 'Tax_Return.pdf', status: 'failed', progress: 50, submitted: '45 mins ago' },
    { id: '5', filename: 'Balance_Sheet.pdf', status: 'completed', progress: 100, submitted: '2 hours ago', completed: '1 hour 55 mins ago', confidence: 0.92, tables: 3 },
  ])

  const [filterStatus, setFilterStatus] = useState('all')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600'
      case 'processing':
        return 'text-blue-600'
      case 'queued':
        return 'text-gray-600'
      case 'failed':
        return 'text-red-600'
      default:
        return ''
    }
  }

  const getProgressBarColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500'
      case 'processing':
        return 'bg-blue-500'
      case 'failed':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const filteredJobs = jobs.filter((job) => filterStatus === 'all' || job.status === filterStatus)

  const stats = {
    total: jobs.length,
    processing: jobs.filter((j) => j.status === 'processing').length,
    completed: jobs.filter((j) => j.status === 'completed').length,
    failed: jobs.filter((j) => j.status === 'failed').length,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Processing Queue</h1>
          <p className="text-slate-600 dark:text-slate-400">Monitor document processing jobs</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Jobs', value: stats.total, color: 'primary' },
            { label: 'Processing', value: stats.processing, color: 'blue' },
            { label: 'Completed', value: stats.completed, color: 'green' },
            { label: 'Failed', value: stats.failed, color: 'red' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700"
            >
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">{stat.label}</p>
              <p className={`text-3xl font-bold text-${stat.color}-600`}>{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4 mb-8"
        >
          <Select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            label="Filter by Status"
          >
            <option value="all">All Jobs</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="queued">Queued</option>
            <option value="failed">Failed</option>
          </Select>
          <Button variant="secondary">Refresh Queue</Button>
          <Button variant="secondary">Clear Completed</Button>
        </motion.div>

        {/* Jobs List */}
        <div className="space-y-4">
          {filteredJobs.map((job, idx) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <FileText className="w-8 h-8 text-primary-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{job.filename}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Submitted {job.submitted}
                      {job.completed && ` • Completed ${job.completed}`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(job.status)}`}>
                    {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Progress</span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">{job.progress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getProgressBarColor(job.status)} transition-all duration-300`}
                    style={{ width: `${job.progress}%` }}
                  />
                </div>
              </div>

              {/* Details */}
              <div className="flex items-center justify-between">
                <div>
                  {job.status === 'completed' && (
                    <div className="flex gap-6 text-sm">
                      <div>
                        <p className="text-slate-600 dark:text-slate-400">Confidence</p>
                        <p className="font-semibold text-slate-900 dark:text-white">{(job.confidence! * 100).toFixed(1)}%</p>
                      </div>
                      <div>
                        <p className="text-slate-600 dark:text-slate-400">Tables</p>
                        <p className="font-semibold text-slate-900 dark:text-white">{job.tables}</p>
                      </div>
                    </div>
                  )}
                  {job.status === 'failed' && (
                    <div className="flex items-center gap-2 text-red-600">
                      <AlertCircle className="w-4 h-4" />
                      <p className="text-sm">Processing failed. Click to view error details.</p>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  {job.status === 'completed' && (
                    <Button variant="secondary" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  )}
                  {job.status === 'processing' && (
                    <Button variant="secondary" size="sm">
                      Cancel
                    </Button>
                  )}
                  {job.status === 'failed' && (
                    <Button variant="secondary" size="sm">
                      Retry
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
