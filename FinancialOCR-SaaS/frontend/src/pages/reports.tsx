import React from 'react'
import { motion } from 'framer-motion'
import { FeatureCard, StatCard } from '@components/Common/Cards'
import { Button } from '@components/Common/Forms'
import { TrendingUp, FileText, Zap, Shield, ArrowRight } from 'lucide-react'

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Reports & Analytics</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            View detailed insights and statistics about your document processing
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            label="Total Documents"
            value="2,453"
            change={12}
            icon={FileText}
          />
          <StatCard
            label="Successful Extractions"
            value="2,387"
            change={8}
            icon={TrendingUp}
          />
          <StatCard
            label="Avg Confidence"
            value="94.2%"
            change={2}
            icon={Zap}
          />
          <StatCard
            label="Processing Time"
            value="2.3s"
            change={-15}
            icon={Shield}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Processing Chart */}
          <motion.div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
            whileHover={{ y: -5 }}
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Daily Processing</h3>
            <div className="h-64 flex items-end gap-2">
              {[65, 78, 82, 75, 88, 92, 85].map((val, idx) => (
                <motion.div
                  key={idx}
                  className="flex-1 bg-gradient-to-t from-primary-500 to-primary-600 rounded-t-lg"
                  style={{ height: `${val}%` }}
                  initial={{ height: 0 }}
                  animate={{ height: `${val}%` }}
                  transition={{ delay: idx * 0.05 }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-slate-600 dark:text-slate-400">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </motion.div>

          {/* Success Rate */}
          <motion.div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
            whileHover={{ y: -5 }}
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Success Rate</h3>
            <div className="flex items-center justify-center py-12">
              <div className="relative w-40 h-40">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="10"
                    className="text-slate-200 dark:text-slate-700"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="10"
                    strokeDasharray="282.7"
                    strokeDashoffset="282.7"
                    className="text-green-600"
                    animate={{ strokeDashoffset: 28.27 }}
                    transition={{ duration: 1 }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">90%</span>
                  <span className="text-sm text-slate-600 dark:text-slate-400">Success</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Detailed Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <FeatureCard
            icon={TrendingUp}
            title="Accuracy Metrics"
            description="Average OCR confidence score: 94.2%. Processing success rate: 97.8%."
            color="primary"
          />
          <FeatureCard
            icon={Zap}
            title="Performance"
            description="Average processing time: 2.3 seconds per document. Peak: 5.2s."
            color="primary"
          />
          <FeatureCard
            icon={Shield}
            title="Data Quality"
            description="95% of extracted data passes validation. Manual corrections: 5%."
            color="primary"
          />
        </div>

        {/* Export Section */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 border border-slate-200 dark:border-slate-700 text-center">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Export Reports</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Download detailed reports and analytics for your records
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button variant="primary">
              Download PDF Report
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="secondary">
              Export to Excel
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
