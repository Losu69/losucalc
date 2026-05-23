import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button, Input, Textarea } from '@components/Common/Forms'
import toast from 'react-hot-toast'
import { AlertBox, FeatureCard } from '@components/Common/Cards'
import { Download, Copy, Zap, Play } from 'lucide-react'

const templates = [
  {
    name: 'Document Upload',
    language: 'Python',
    code: `import requests

API_KEY = "sk_test_your_api_key"
API_URL = "http://localhost:8000/api/v1/documents/upload"

# Upload document
with open("document.pdf", "rb") as f:
    files = {"file": f}
    headers = {"Authorization": f"Bearer {API_KEY}"}
    response = requests.post(API_URL, files=files, headers=headers)
    
print(response.json())`,
  },
  {
    name: 'Get Document',
    language: 'JavaScript',
    code: `const API_KEY = "sk_test_your_api_key";
const API_URL = "http://localhost:8000/api/v1";

async function getDocument(docId) {
  const response = await fetch(\`\${API_URL}/documents/\${docId}\`, {
    method: "GET",
    headers: {
      "Authorization": \`Bearer \${API_KEY}\`
    }
  });
  
  return response.json();
}

getDocument("doc123").then(data => console.log(data));`,
  },
  {
    name: 'Export Data',
    language: 'Python',
    code: `import requests

API_KEY = "sk_test_your_api_key"
API_URL = "http://localhost:8000/api/v1/exports/export"

# Export document as Excel
payload = {
    "extraction_id": "doc123",
    "export_format": "excel"
}

headers = {"Authorization": f"Bearer {API_KEY}"}
response = requests.post(API_URL, json=payload, headers=headers)

# Save file
with open("export.xlsx", "wb") as f:
    f.write(response.content)`,
  },
]

export default function CodeTemplatesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState(0)

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code)
    toast.success('Code copied to clipboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Code Templates</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Quick-start code snippets for popular languages
          </p>
        </motion.div>

        {/* Template Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {templates.map((template, idx) => (
            <motion.button
              key={idx}
              onClick={() => setSelectedTemplate(idx)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={`p-6 rounded-lg border-2 transition-all ${
                selectedTemplate === idx
                  ? 'bg-primary-50 dark:bg-primary-900 border-primary-600'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-primary-600'
              }`}
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{template.name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{template.language}</p>
            </motion.button>
          ))}
        </motion.div>

        {/* Code Display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden shadow-lg mb-12"
        >
          <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
            <div>
              <h3 className="text-white font-bold">{templates[selectedTemplate].name}</h3>
              <p className="text-slate-400 text-sm">{templates[selectedTemplate].language}</p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleCopy(templates[selectedTemplate].code)}
            >
              <Copy className="w-4 h-4" />
              Copy
            </Button>
          </div>

          <pre className="p-6 overflow-x-auto">
            <code className="text-slate-800 dark:text-slate-200 text-sm font-mono whitespace-pre-wrap">
              {templates[selectedTemplate].code}
            </code>
          </pre>
        </motion.div>

        {/* Additional Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <FeatureCard
            icon={Zap}
            title="Fast Integration"
            description="Most integrations take less than 30 minutes"
            color="primary"
          />
          <FeatureCard
            icon={Play}
            title="Try It Live"
            description="Test with our interactive API sandbox"
            color="primary"
          />
        </div>

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AlertBox
            type="info"
            title="Authentication"
            message="Always include your API key in the Authorization header as 'Bearer YOUR_API_KEY'"
          />
          <AlertBox
            type="warning"
            title="Rate Limiting"
            message="Production API is rate-limited to 10,000 requests per hour"
          />
        </motion.div>
      </div>
    </div>
  )
}
