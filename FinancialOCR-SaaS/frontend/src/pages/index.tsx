import React, { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Navbar from '@components/Navigation/Navbar'
import Sidebar from '@components/Navigation/Sidebar'
import '@styles/globals.css'

export default function Index() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
      <Toaster position="top-right" />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <Sidebar isOpen={sidebarOpen} />
      </div>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Dashboard />
          </div>
        </main>
      </div>
    </div>
  )
}

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-2">Financial OCR SaaS</h1>
        <p className="text-lg text-primary-100">
          Extract financial tables from documents with AI-powered accuracy
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold mb-2">Upload Document</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Upload a PDF, image, or screenshot
          </p>
          <button className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition">
            Get Started
          </button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold mb-2">Recent Documents</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            View and manage your documents
          </p>
          <button className="bg-secondary-600 text-white px-4 py-2 rounded hover:bg-secondary-700 transition">
            Browse
          </button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold mb-2">Templates</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Use saved templates for faster extraction
          </p>
          <button className="bg-secondary-600 text-white px-4 py-2 rounded hover:bg-secondary-700 transition">
            View Templates
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-bold mb-4 text-primary-600">Advanced OCR</h3>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            <li>✓ Multi-engine OCR (PaddleOCR, Tesseract, EasyOCR)</li>
            <li>✓ Intelligent preprocessing and image enhancement</li>
            <li>✓ Automatic table detection and structure recognition</li>
            <li>✓ High accuracy financial data extraction</li>
          </ul>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-bold mb-4 text-primary-600">Export & Report</h3>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            <li>✓ Export to Excel, PDF, PNG, CSV</li>
            <li>✓ Styled financial reports</li>
            <li>✓ Confidence scores and validation</li>
            <li>✓ Editable spreadsheet interface</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
