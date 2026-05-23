import React from 'react'

export default function ServerErrorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="text-9xl font-bold text-red-600 mb-4">500</div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Server Error</h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
          Something went wrong. Please try again later.
        </p>
        <a
          href="/"
          className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700"
        >
          Go Back Home
        </a>
      </div>
    </div>
  )
}
