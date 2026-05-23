import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, FileText, Zap, Shield } from 'lucide-react'

export const FeatureCard = ({ icon: Icon, title, description, color = 'primary' }: any) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow"
  >
    <div className={`w-12 h-12 rounded-lg bg-${color}-100 dark:bg-${color}-900 flex items-center justify-center mb-4`}>
      <Icon className={`w-6 h-6 text-${color}-600 dark:text-${color}-400`} />
    </div>
    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400">{description}</p>
  </motion.div>
)

export const StatCard = ({ label, value, change, icon: Icon }: any) => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow border border-slate-200 dark:border-slate-700 p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{label}</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
        {change && (
          <p className={`text-xs mt-2 ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {change > 0 ? '↑' : '↓'} {Math.abs(change)}% vs last month
          </p>
        )}
      </div>
      {Icon && <Icon className="h-8 w-8 text-primary-600 opacity-50" />}
    </div>
  </div>
)

export const StatusBadge = ({ status, size = 'md' }: any) => {
  const colors = {
    completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
    processing: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100',
    failed: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
  }

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  }

  return (
    <span className={`inline-block rounded-full font-medium ${colors[status as keyof typeof colors]} ${sizes[size as keyof typeof sizes]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

export const ConfidenceBar = ({ score, showLabel = true }: any) => {
  const percentage = score * 100
  const color = percentage >= 80 ? 'text-green-600' : percentage >= 60 ? 'text-yellow-600' : 'text-red-600'

  return (
    <div className="space-y-2">
      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      {showLabel && <p className={`text-sm font-medium ${color}`}>{percentage.toFixed(1)}% Confidence</p>}
    </div>
  )
}

export const EmptyState = ({ icon: Icon, title, description, action }: any) => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4">
      <Icon className="w-8 h-8 text-slate-400 dark:text-slate-500" />
    </div>
    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 mb-4 max-w-sm">{description}</p>
    {action && action}
  </div>
)

export const LoadingSpinner = () => (
  <div className="flex justify-center items-center">
    <motion.div
      className="w-8 h-8 border-4 border-t-primary-600 border-slate-200 dark:border-slate-700 rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    />
  </div>
)

export const AlertBox = ({ type = 'info', title, message, action }: any) => {
  const colors = {
    info: 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800',
    success: 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800',
    warning: 'bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800',
    error: 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800',
  }

  const icons = {
    info: '✓',
    success: '✓',
    warning: '⚠',
    error: '✕',
  }

  return (
    <div className={`border rounded-lg p-4 ${colors[type as keyof typeof colors]}`}>
      <div className="flex gap-3">
        <span className={`text-lg font-bold text-${type}-600`}>{icons[type as keyof typeof icons]}</span>
        <div className="flex-1">
          {title && <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{title}</h3>}
          <p className="text-sm text-slate-700 dark:text-slate-300">{message}</p>
          {action && <div className="mt-3">{action}</div>}
        </div>
      </div>
    </div>
  )
}

export const ProgressStepper = ({ steps, currentStep }: any) => (
  <div className="flex items-center justify-between">
    {steps.map((step: any, idx: number) => (
      <div key={idx} className="flex items-center flex-1">
        <motion.div
          className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
            idx < currentStep
              ? 'bg-green-600 text-white'
              : idx === currentStep
              ? 'bg-primary-600 text-white'
              : 'bg-slate-200 dark:bg-slate-700 text-slate-600'
          }`}
          animate={{ scale: idx === currentStep ? 1.1 : 1 }}
        >
          {idx < currentStep ? '✓' : idx + 1}
        </motion.div>
        {idx < steps.length - 1 && (
          <div className={`flex-1 h-1 mx-2 ${idx < currentStep ? 'bg-green-600' : 'bg-slate-200 dark:bg-slate-700'}`} />
        )}
      </div>
    ))}
  </div>
)

export default {
  FeatureCard,
  StatCard,
  StatusBadge,
  ConfidenceBar,
  EmptyState,
  LoadingSpinner,
  AlertBox,
  ProgressStepper,
}
