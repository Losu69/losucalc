import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@components/Common/Forms'
import { Search } from 'lucide-react'

const articles = [
  {
    id: 1,
    title: 'Getting Started with Financial OCR',
    excerpt: 'Learn how to upload your first document and extract financial data in minutes.',
    category: 'Tutorial',
    date: 'Mar 15, 2026',
    image: '📚',
  },
  {
    id: 2,
    title: 'Advanced Preprocessing Techniques',
    excerpt: 'Deep dive into our image preprocessing pipeline and how it improves accuracy.',
    category: 'Technical',
    date: 'Mar 10, 2026',
    image: '🔬',
  },
  {
    id: 3,
    title: 'Integrating with Your ERP System',
    excerpt: 'Step-by-step guide to integrating Financial OCR with SAP, NetSuite, and more.',
    category: 'Integration',
    date: 'Mar 5, 2026',
    image: '🔗',
  },
  {
    id: 4,
    title: 'OCR Accuracy Best Practices',
    excerpt: 'Tips and tricks to maximize accuracy when processing different document types.',
    category: 'Best Practices',
    date: 'Feb 28, 2026',
    image: '✨',
  },
  {
    id: 5,
    title: 'Multi-Engine OCR Explained',
    excerpt: 'How we combine multiple OCR engines to achieve 95%+ accuracy.',
    category: 'Technology',
    date: 'Feb 20, 2026',
    image: '🤖',
  },
  {
    id: 6,
    title: 'Security and Compliance',
    excerpt: 'Learn how we protect your financial data with enterprise-grade security.',
    category: 'Security',
    date: 'Feb 15, 2026',
    image: '🔒',
  },
]

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = React.useState('')
  const [selectedCategory, setSelectedCategory] = React.useState('all')

  const categories = ['all', 'Tutorial', 'Technical', 'Integration', 'Best Practices', 'Technology', 'Security']

  const filteredArticles = articles.filter(
    (article) =>
      (selectedCategory === 'all' || article.category === selectedCategory) &&
      (article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">Blog & Resources</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Tips, tutorials, and best practices for financial OCR
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12 space-y-6"
        >
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-primary-600 text-white'
                    : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="h-40 bg-gradient-to-br from-primary-100 to-slate-100 dark:from-primary-900 dark:to-slate-700 flex items-center justify-center text-6xl">
                {article.image}
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-100 rounded-full">
                    {article.category}
                  </span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">{article.date}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{article.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{article.excerpt}</p>

                <Button variant="secondary" className="w-full justify-center">
                  Read Article →
                </Button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Empty State */}
        {filteredArticles.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-slate-600 dark:text-slate-400 text-lg">No articles found matching your search.</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
