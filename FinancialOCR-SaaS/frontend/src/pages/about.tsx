import React from 'react'
import { motion } from 'framer-motion'
import { Users, Zap, Award, Globe } from 'lucide-react'
import { Button } from '@components/Common/Forms'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Hero */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-6">About Financial OCR</h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
              We're revolutionizing financial data extraction with AI-powered OCR that combines accuracy, speed, and simplicity.
            </p>
            <Button variant="primary">Get Started Today</Button>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6 text-center">Our Mission</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 text-center mb-8">
              To make financial data extraction effortless, accurate, and accessible to businesses of all sizes.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Financial institutions process millions of documents daily. Much of this work is still done manually or with outdated systems.
              We built Financial OCR to transform how businesses handle financial documents using cutting-edge AI and machine learning.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center"
          >
            Why Choose Us
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Process hundreds of documents daily with our optimized pipeline.',
              },
              {
                icon: Award,
                title: 'Industry Leading',
                description: '95%+ accuracy across diverse financial documents and conditions.',
              },
              {
                icon: Users,
                title: 'Customer First',
                description: 'Dedicated support team available 24/7 for enterprise clients.',
              },
              {
                icon: Globe,
                title: 'Global Scale',
                description: 'Deploy worldwide with regional data centers and compliance.',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-slate-800 p-8 rounded-lg border border-slate-200 dark:border-slate-700"
              >
                <item.icon className="w-12 h-12 text-primary-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Our Team</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Built by experts in AI, finance, and fintech
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Chen', role: 'CEO & Co-founder', specialty: 'AI/ML' },
              { name: 'James Wilson', role: 'CTO & Co-founder', specialty: 'Backend Systems' },
              { name: 'Maria Garcia', role: 'Head of Product', specialty: 'Financial Tech' },
            ].map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{member.name}</h3>
                <p className="text-slate-600 dark:text-slate-400">{member.role}</p>
                <p className="text-sm text-primary-600">{member.specialty}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '50K+', label: 'Documents Processed' },
              { number: '1000+', label: 'Enterprise Users' },
              { number: '99.9%', label: 'Uptime' },
              { number: '95%+', label: 'Avg Accuracy' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <p className="text-5xl font-bold text-primary-600 mb-2">{stat.number}</p>
                <p className="text-slate-600 dark:text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
