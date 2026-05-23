import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@components/Common/Forms'
import toast from 'react-hot-toast'
import {
  FileText,
  Trash2,
  Download,
  Eye,
  MoreVertical,
  Star,
  Share2,
  Copy,
} from 'lucide-react'

interface Document {
  id: string
  name: string
  size: number
  uploaded: string
  status: 'completed' | 'processing' | 'failed'
  confidence: number
  tables: number
}

export default function DocumentsDetailPage() {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: '1',
      name: 'Loan Application Q1 2026',
      size: 2.4,
      uploaded: '2 days ago',
      status: 'completed',
      confidence: 0.96,
      tables: 3,
    },
    {
      id: '2',
      name: 'Financial Statement 2025',
      size: 5.8,
      uploaded: '5 days ago',
      status: 'completed',
      confidence: 0.92,
      tables: 5,
    },
    {
      id: '3',
      name: 'Income Report March',
      size: 1.2,
      uploaded: '1 day ago',
      status: 'processing',
      confidence: 0,
      tables: 0,
    },
  ])

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')
  const [selectedDocs, setSelectedDocs] = useState<string[]>([])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
      case 'processing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100'
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'
      default:
        return ''
    }
  }

  const handleDelete = (id: string) => {
    setDocuments(documents.filter((doc) => doc.id !== id))
    toast.success('Document deleted')
  }

  const handleShare = (name: string) => {
    navigator.clipboard.writeText(`Check out "${name}" on Financial OCR`)
    toast.success('Copied to clipboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
              My Documents
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              {documents.length} documents • {documents.filter((d) => d.status === 'completed').length} processed
            </p>
          </div>
          <div className="flex gap-4">
            <div className="flex border border-slate-300 dark:border-slate-600 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                List
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                Grid
              </button>
            </div>
          </div>
        </div>

        {/* List View */}
        {viewMode === 'list' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {documents.map((doc, idx) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white dark:bg-slate-800 rounded-lg shadow border border-slate-200 dark:border-slate-700 p-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4">
                  {/* Checkbox */}
                  <input type="checkbox" className="w-5 h-5 rounded" />

                  {/* Icon */}
                  <FileText className="w-8 h-8 text-primary-600" />

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 dark:text-white">{doc.name}</h3>
                    <div className="flex gap-4 text-sm text-slate-600 dark:text-slate-400 mt-1">
                      <span>{doc.size} MB</span>
                      <span>{doc.uploaded}</span>
                      <span>{doc.tables} tables</span>
                    </div>
                  </div>

                  {/* Status & Confidence */}
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(doc.status)}`}>
                      {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                    </span>
                    {doc.status === 'completed' && (
                      <div className="text-right">
                        <p className="text-sm font-semibold text-green-600">{(doc.confidence * 100).toFixed(0)}%</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">Confidence</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition">
                      <Star className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    </button>
                    <button
                      onClick={() => handleShare(doc.name)}
                      className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition"
                    >
                      <Share2 className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    </button>
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition">
                      <Eye className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    </button>
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition">
                      <Download className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    </button>
                    <button
                      onClick={() => handleDelete(doc.id)}
                      className="p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition"
                    >
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Grid View */}
        {viewMode === 'grid' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {documents.map((doc, idx) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-xl transition-shadow group"
              >
                {/* Preview Area */}
                <div className="h-40 bg-gradient-to-b from-primary-100 to-slate-100 dark:from-primary-900 dark:to-slate-800 flex items-center justify-center groups relative overflow-hidden">
                  <FileText className="w-16 h-16 text-primary-600 opacity-50" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button className="p-2 bg-white rounded-lg hover:bg-slate-100">
                      <Eye className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-white rounded-lg hover:bg-slate-100">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2 truncate">{doc.name}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">{doc.uploaded}</p>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Status</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(doc.status)}`}>
                        {doc.status}
                      </span>
                    </div>

                    {doc.status === 'completed' && (
                      <>
                        <div className="flex justify-between items-end">
                          <span className="text-sm text-slate-600 dark:text-slate-400">Confidence</span>
                          <span className="text-lg font-bold text-green-600">{(doc.confidence * 100).toFixed(0)}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-500 to-green-600"
                            style={{ width: `${doc.confidence * 100}%` }}
                          />
                        </div>
                      </>
                    )}

                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      {doc.tables} tables extracted
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm font-medium">
                      View
                    </button>
                    <button
                      onClick={() => handleDelete(doc.id)}
                      className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}
