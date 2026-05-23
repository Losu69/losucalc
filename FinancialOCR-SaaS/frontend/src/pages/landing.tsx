import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight, Zap, Shield, Flame } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">F</div>
            <span className="font-bold text-slate-900 dark:text-white">Financial OCR</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Features</a>
            <a href="#pricing" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Pricing</a>
            <Link href="/login">
              <a className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Sign In</a>
            </Link>
            <Link href="/register">
              <a className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700">Get Started</a>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-block mb-6 px-4 py-2 bg-primary-100 dark:bg-primary-900 rounded-full">
              <p className="text-primary-600 dark:text-primary-400 font-semibold text-sm">✨ Welcome to Financial OCR SaaS</p>
            </div>
            
            <h1 className="text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              Extract Financial Tables with<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-700">
                AI-Powered Accuracy
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              Process loan eligibility sheets, financial statements, and documents in seconds. 
              Multi-engine OCR with 95%+ accuracy and instant exports.
            </p>

            <div className="flex gap-4 justify-center mb-12">
              <Link href="/register">
                <a className="bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 flex items-center gap-2">
                  Start Free Trial <ArrowRight className="w-5 h-5" />
                </a>
              </Link>
              <a href="#features" className="border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white px-8 py-4 rounded-lg font-semibold hover:border-slate-400">
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">95%+</p>
                <p className="text-slate-600 dark:text-slate-400">OCR Accuracy</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">2.3s</p>
                <p className="text-slate-600 dark:text-slate-400">Avg Processing</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">10K+</p>
                <p className="text-slate-600 dark:text-slate-400">Documents/Day</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-20 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800"
          >
            <div className="bg-gradient-to-b from-primary-100 to-slate-100 dark:from-primary-900 dark:to-slate-800 aspect-video flex items-center justify-center">
              <div className="text-center">
                <p className="text-slate-500 dark:text-slate-400">Dashboard Preview Coming Soon</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Powerful Features</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">Everything you need to extract and process financial data</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: '🔍', title: 'Multi-Engine OCR', desc: 'Uses 5 OCR engines for max accuracy' },
              { icon: '⚡', title: 'Lightning Fast', desc: 'Process 1000s of documents daily' },
              { icon: '🎯', title: 'Smart Extraction', desc: 'Financial-specific data recognition' },
              { icon: '📊', title: 'Multi-Format Export', desc: 'Excel, PDF, PNG, CSV formats' },
              { icon: '🔒', title: 'Secure & Private', desc: 'Enterprise-grade encryption' },
              { icon: '📱', title: 'Easy to Use', desc: 'Intuitive dashboard interface' },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">How It Works</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">Simple 3-step process to extract financial data</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: 1, title: 'Upload Document', desc: 'Drag and drop your PDF or image' },
              { num: 2, title: 'AI Processing', desc: 'Multi-engine OCR with validation' },
              { num: 3, title: 'Export Data', desc: 'Download in your preferred format' },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-center">{step.desc}</p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-8 -right-12 text-primary-600 text-3xl">→</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Simple Pricing</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">Choose the plan that fits your needs</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Starter', price: '$29', docs: '100 docs/mo', features: ['90% accuracy', 'Basic support', '7-day retention'] },
              { name: 'Pro', price: '$79', docs: '1000 docs/mo', features: ['96% accuracy', 'Priority support', '90-day retention', 'API access'], highlight: true },
              { name: 'Enterprise', price: 'Custom', docs: 'Unlimited', features: ['99% accuracy', '24/7 support', 'Unlimited retention', 'Custom deployment'] },
            ].map((plan, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`rounded-xl p-8 ${
                  plan.highlight
                    ? 'bg-primary-600 text-white shadow-2xl ring-2 ring-primary-400 scale-105'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
                }`}
              >
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm mb-4 ${plan.highlight ? 'text-primary-100' : 'text-slate-600 dark:text-slate-400'}`}>
                  {plan.docs}
                </p>
                <p className="text-4xl font-bold mb-6">{plan.price}</p>
                <button className={`w-full py-2 rounded-lg font-semibold mb-6 ${
                  plan.highlight
                    ? 'bg-white text-primary-600 hover:bg-primary-50'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}>
                  Get Started
                </button>
                <ul className="space-y-3">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-2">
                      <CheckCircle className={`w-5 h-5 ${plan.highlight ? 'text-primary-100' : 'text-primary-600'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 text-white text-center"
        >
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-primary-100 mb-8">
            Join thousands of users processing financial documents with AI-powered accuracy
          </p>
          <Link href="/register">
            <a className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-primary-50">
              Start Your Free Trial →
            </a>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-primary-600 rounded text-white flex items-center justify-center text-sm font-bold">F</div>
                <span className="font-bold">Financial OCR</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-sm">AI-powered financial table extraction</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400 text-sm">
                <li><a href="#" className="hover:text-primary-600">Features</a></li>
                <li><a href="#" className="hover:text-primary-600">Pricing</a></li>
                <li><a href="#" className="hover:text-primary-600">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400 text-sm">
                <li><a href="#" className="hover:text-primary-600">About</a></li>
                <li><a href="#" className="hover:text-primary-600">Blog</a></li>
                <li><a href="#" className="hover:text-primary-600">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400 text-sm">
                <li><a href="#" className="hover:text-primary-600">Privacy</a></li>
                <li><a href="#" className="hover:text-primary-600">Terms</a></li>
                <li><a href="#" className="hover:text-primary-600">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 pt-8 text-center text-slate-600 dark:text-slate-400 text-sm">
            <p>&copy; 2026 Financial OCR. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
