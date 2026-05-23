import React, { useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Upload, File, AlertCircle } from 'lucide-react'

export default function UploadPage() {
  const [uploading, setUploading] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([])

  const onDrop = async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return

    setUploading(true)
    const toastId = toast.loading('Uploading documents...')

    const formData = new FormData()
    acceptedFiles.forEach((file) => {
      formData.append('files', file)
    })

    try {
      const response = await fetch('/api/v1/documents/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) throw new Error('Upload failed')

      const data = await response.json()
      setUploadedFiles([...uploadedFiles, ...acceptedFiles])
      
      toast.success('Documents uploaded successfully!', { id: toastId })
    } catch (error) {
      toast.error('Failed to upload documents', { id: toastId })
    } finally {
      setUploading(false)
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg', '.tiff', '.bmp'],
    },
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Upload Documents
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Extract financial tables from your documents
          </p>
        </div>

        {/* Upload Area */}
        <motion.div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all ${
            isDragActive
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-950'
              : 'border-slate-300 dark:border-slate-600 hover:border-primary-400'
          }`}
          whileHover={{ scale: 1.02 }}
        >
          <input {...getInputProps()} />
          
          <div className="space-y-4">
            <Upload className="mx-auto h-12 w-12 text-primary-600" />
            <div>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">
                {isDragActive ? 'Drop your files here' : 'Drag and drop your files here'}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                or click to select files
              </p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Supported formats: PDF, PNG, JPG, JPEG, TIFF, BMP
            </p>
          </div>
        </motion.div>

        {/* Info Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900 dark:text-blue-100">Supported Documents</h3>
                <p className="text-sm text-blue-800 dark:text-blue-200 mt-1">
                  Upload loan eligibility sheets, financial statements, or any document containing financial tables
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-green-900 dark:text-green-100">Processing</h3>
                <p className="text-sm text-green-800 dark:text-green-200 mt-1">
                  Your documents will be processed with AI-powered OCR and table detection
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              Uploaded Files
            </h2>
            <div className="space-y-2">
              {uploadedFiles.map((file, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg"
                >
                  <File className="h-5 w-5 text-primary-600" />
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 dark:text-white">{file.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <div className="h-2 w-32 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary-600"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
