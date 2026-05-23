import React from 'react'
import { motion } from 'framer-motion'
import { AlertBox } from '@components/Common/Cards'
import { Accordion } from '@components/Common/Modal'
import { HelpCircle, Mail, Phone } from 'lucide-react'
import { Button } from '@components/Common/Forms'

export default function HelpPage() {
  const faqs = [
    {
      title: 'How accurate is the OCR engine?',
      content:
        'Our multi-engine OCR system achieves 94-99% accuracy depending on document quality. We use 5 different OCR engines (PaddleOCR, Tesseract, EasyOCR, Google Vision, Azure) and compare their outputs to select the most accurate result.',
    },
    {
      title: 'What document formats are supported?',
      content:
        'We support PDF files, JPG/JPEG images, PNG images, TIFF files, and screenshots. All documents are automatically pre-processed to enhance quality before OCR processing.',
    },
    {
      title: 'Can I edit the extracted data?',
      content:
        'Yes! You can edit any extracted cell directly in our editable spreadsheet interface. Your corrections are saved and can be used as templates for future documents.',
    },
    {
      title: 'How long does OCR processing take?',
      content:
        'Average processing time is 2-5 seconds per document. Complex or large documents may take longer. Processing runs in the background, and you\'ll receive a notification when complete.',
    },
    {
      title: 'What export formats are available?',
      content:
        'You can export data in Excel (.xlsx), PDF, CSV, and PNG formats. Each format preserves the table structure and all extracted data.',
    },
    {
      title: 'Is my data secure?',
      content:
        'Absolutely. We use AES-256 encryption for data at rest and TLS 1.3 for data in transit. All documents are stored securely and can be deleted on demand.',
    },
    {
      title: 'Do you offer API access?',
      content:
        'Yes, Professional and Enterprise plans include API access. You can integrate our OCR service directly into your applications using our REST API.',
    },
    {
      title: 'What is the data retention policy?',
      content:
        'Starter plans retain data for 7 days, Professional for 90 days, and Enterprise plans offer unlimited retention. You can manually delete documents at any time.',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2 flex items-center justify-center gap-2">
            <HelpCircle className="w-8 h-8 text-primary-600" />
            Help & Support
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Find answers to common questions about Financial OCR
          </p>
        </motion.div>

        {/* Contact Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-lg">
            <Mail className="w-8 h-8 text-primary-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Email Support</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Reach out to our support team for detailed assistance
            </p>
            <Button variant="primary" size="sm">
              support@financialocr.com
            </Button>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-lg">
            <Phone className="w-8 h-8 text-primary-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Phone Support</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Enterprise customers can call us directly (Mon-Fri, 9AM-5PM EST)
            </p>
            <Button variant="primary" size="sm">
              +1 (555) 123-4567
            </Button>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 shadow-lg mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Frequently Asked Questions</h2>
          <Accordion items={faqs} />
        </motion.div>

        {/* Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-4">Browse Our Resources</h3>
          <p className="text-primary-100 mb-6">
            Check out our comprehensive documentation and tutorials
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="secondary" className="w-full">
              📖 Documentation
            </Button>
            <Button variant="secondary" className="w-full">
              🎥 Video Tutorials
            </Button>
            <Button variant="secondary" className="w-full">
              💬 Community Forum
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
