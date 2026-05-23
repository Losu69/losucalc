import React from 'react'
import { motion } from 'framer-motion'
import { FeatureCard, AlertBox } from '@components/Common/Cards'
import { Button } from '@components/Common/Forms'
import { Code, Zap, Lock, TrendingUp } from 'lucide-react'

export default function APIDocsPage() {
  const [activeExample, setActiveExample] = React.useState(0)

  const examples = [
    {
      title: 'Upload Document',
      method: 'POST',
      path: '/api/v1/documents/upload',
      code: `curl -X POST http://localhost:8000/api/v1/documents/upload \\
  -F "file=@document.pdf" \\
  -H "Authorization: Bearer YOUR_TOKEN"`,
    },
    {
      title: 'Get Document Details',
      method: 'GET',
      path: '/api/v1/documents/{id}',
      code: `curl -X GET http://localhost:8000/api/v1/documents/doc123 \\
  -H "Authorization: Bearer YOUR_TOKEN"`,
    },
    {
      title: 'Export Data',
      method: 'POST',
      path: '/api/v1/exports/export',
      code: `curl -X POST http://localhost:8000/api/v1/exports/export \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -d '{
    "extraction_id": "doc123",
    "export_format": "excel"
  }'`,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-center gap-2">
            <Code className="w-8 h-8 text-primary-600" />
            API Documentation
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Integrate Financial OCR into your applications with our REST API
          </p>
        </motion.div>

        {/* API Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <FeatureCard
            icon={Zap}
            title="Fast & Reliable"
            description="99.9% uptime SLA with global CDN"
            color="primary"
          />
          <FeatureCard
            icon={Lock}
            title="Secure"
            description="Enterprise-grade encryption and auth"
            color="primary"
          />
          <FeatureCard
            icon={TrendingUp}
            title="Scalable"
            description="Handle 10K+ requests per minute"
            color="primary"
          />
        </div>

        {/* API Key Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          delay={0.1}
          className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 shadow-lg mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Getting Started</h2>
          <AlertBox
            type="info"
            title="Authentication"
            message="All API requests require an Authorization header with your API key. Get your key from the Settings page."
          />
          <div className="mt-6">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Your API Key:</h3>
            <div className="flex gap-3">
              <input
                type="password"
                value="sk_live_1234567890abcdefg"
                disabled
                className="flex-1 px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white font-mono"
              />
              <Button variant="secondary">Copy</Button>
            </div>
          </div>
        </motion.div>

        {/* Code Examples */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg mb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3">
            {/* Examples List */}
            <div className="border-r border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Examples</h3>
              <div className="space-y-2">
                {examples.map((example, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveExample(idx)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition ${
                      activeExample === idx
                        ? 'bg-primary-600 text-white'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white'
                    }`}
                  >
                    <p className="font-medium">{example.title}</p>
                    <p className="text-xs mt-1 opacity-75">{example.method}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Code Display */}
            <div className="col-span-2 p-6">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 rounded text-sm font-semibold">
                      {examples[activeExample].method}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {examples[activeExample].path}
                  </p>
                </div>
              </div>
              <pre className="bg-slate-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono">
                {examples[activeExample].code}
              </pre>
            </div>
          </div>
        </motion.div>

        {/* Response Format */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 shadow-lg"
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Response Format</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            All responses are returned in JSON format:
          </p>
          <pre className="bg-slate-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono">
{`{
  "success": true,
  "data": {
    "id": "doc123",
    "filename": "document.pdf",
    "status": "completed",
    "confidence": 0.96,
    "extractedData": {
      "rows": [...],
      "columns": ["2024", "2025", "2026"]
    }
  },
  "message": "Document processed successfully"
}`}
          </pre>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Ready to integrate?
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Visit our full documentation for detailed endpoint references
          </p>
          <Button variant="primary">View Full Documentation →</Button>
        </motion.div>
      </div>
    </div>
  )
}
