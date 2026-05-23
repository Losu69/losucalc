import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@components/Common/Forms'
import { CheckCircle, Zap, Shield, Infinity } from 'lucide-react'

export default function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for individuals',
      features: [
        'Up to 100 documents/month',
        '90% OCR accuracy',
        'Basic preprocessing',
        'Email support',
        '7-day data retention',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Professional',
      price: '$79',
      period: '/month',
      description: 'For growing teams',
      features: [
        'Up to 1,000 documents/month',
        '96% OCR accuracy',
        'Advanced preprocessing',
        'Priority support',
        '90-day data retention',
        'Custom templates',
        'API access',
      ],
      cta: 'Start Free Trial',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'For large organizations',
      features: [
        'Unlimited documents',
        '99% OCR accuracy',
        'White-label solution',
        '24/7 dedicated support',
        'Unlimited data retention',
        'Custom integrations',
        'On-premise deployment',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Choose the perfect plan for your needs. No hidden fees.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-2xl p-8 transition-all ${
                plan.highlighted
                  ? 'bg-primary-600 text-white shadow-2xl ring-2 ring-primary-400 scale-105'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl'
              }`}
            >
              {plan.highlighted && (
                <div className="bg-primary-700 text-primary-100 text-sm font-semibold px-3 py-1 rounded-full w-fit mb-4">
                  Most Popular
                </div>
              )}

              <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                {plan.name}
              </h3>
              <p className={`mb-4 ${plan.highlighted ? 'text-primary-100' : 'text-slate-600 dark:text-slate-400'}`}>
                {plan.description}
              </p>

              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className={`ml-1 ${plan.highlighted ? 'text-primary-100' : 'text-slate-600 dark:text-slate-400'}`}>
                  {plan.period}
                </span>
              </div>

              <Button
                variant={plan.highlighted ? 'secondary' : 'primary'}
                className="w-full mb-6"
              >
                {plan.cta}
              </Button>

              <ul className="space-y-3">
                {plan.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    <span className={plan.highlighted ? 'text-primary-50' : 'text-slate-700 dark:text-slate-300'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Comparison */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Feature Comparison
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-4 px-4 font-semibold text-slate-900 dark:text-white">Feature</th>
                  <th className="text-center py-4 px-4 font-semibold text-slate-900 dark:text-white">Starter</th>
                  <th className="text-center py-4 px-4 font-semibold text-slate-900 dark:text-white">Professional</th>
                  <th className="text-center py-4 px-4 font-semibold text-slate-900 dark:text-white">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'OCR Engine', starter: '✓', pro: '✓', ent: '✓' },
                  { feature: 'Export Formats', starter: '4', pro: '8', ent: 'Unlimited' },
                  { feature: 'API Access', starter: '✗', pro: '✓', ent: '✓' },
                  { feature: 'Custom Branding', starter: '✗', pro: '✗', ent: '✓' },
                  { feature: 'SLA', starter: '✗', pro: '99.5%', ent: '99.99%' },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-slate-200 dark:border-slate-700">
                    <td className="py-4 px-4 text-slate-700 dark:text-slate-300">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-slate-600 dark:text-slate-400">{row.starter}</td>
                    <td className="py-4 px-4 text-center text-slate-600 dark:text-slate-400">{row.pro}</td>
                    <td className="py-4 px-4 text-center text-slate-600 dark:text-slate-400">{row.ent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            All plans include 14-day free trial. No credit card required.
          </p>
          <Link href="/register">
            <a className="inline-block">
              <Button variant="primary" size="lg">
                Start Your Free Trial
              </Button>
            </a>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
