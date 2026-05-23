import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@components/Common/Forms'
import { CheckCircle } from 'lucide-react'

export default function BillingPage() {
  const currentPlan = 'Pro'
  const nextBilling = 'March 15, 2026'

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Billing & Subscription</h1>
          <p className="text-slate-600 dark:text-slate-400">Manage your subscription and billing information</p>
        </motion.div>

        {/* Current Plan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-800 rounded-lg p-8 border border-slate-200 dark:border-slate-700 mb-8"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Current Plan: {currentPlan}</h2>
              <p className="text-slate-600 dark:text-slate-400">
                Your next billing date is {nextBilling}
              </p>
            </div>
            <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-100 rounded-full font-semibold">
              Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">Monthly Cost</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">$79</p>
            </div>
            <div>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">Documents Processed</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">850 / 1000</p>
            </div>
            <div>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">Storage Used</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">24 / 100 GB</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button variant="primary">Upgrade Plan</Button>
            <Button variant="secondary">Cancel Subscription</Button>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-800 rounded-lg p-8 border border-slate-200 dark:border-slate-700 mb-8"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Plan Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              '96% OCR Accuracy',
              '1000 documents/month',
              'Priority Support',
              '90-day data retention',
              'API access',
              'Batch processing',
              'Export to 4 formats',
              'Multi-engine OCR',
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-slate-900 dark:text-white">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Billing History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-800 rounded-lg p-8 border border-slate-200 dark:border-slate-700"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Billing History</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">Date</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">Description</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">Amount</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {[
                  { date: 'Feb 15, 2026', desc: 'Pro Plan Subscription', amount: '$79.00', status: 'Paid' },
                  { date: 'Jan 15, 2026', desc: 'Pro Plan Subscription', amount: '$79.00', status: 'Paid' },
                  { date: 'Dec 15, 2025', desc: 'Pro Plan Subscription', amount: '$79.00', status: 'Paid' },
                ].map((invoice, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-700 transition">
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{invoice.date}</td>
                    <td className="px-4 py-3 text-slate-900 dark:text-white">{invoice.desc}</td>
                    <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{invoice.amount}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded text-xs font-medium">
                        {invoice.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
