import React from 'react'
import { motion } from 'framer-motion'
import { AlertBox } from '@components/Common/Cards'
import { Button, Input } from '@components/Common/Forms'
import { Mail, Lock } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState('')
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Call API to send reset email
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-2xl font-bold text-primary-600 mx-auto mb-4">
            ⚡
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Reset Password</h1>
          <p className="text-primary-200">
            Enter your email to receive password reset instructions
          </p>
        </div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8"
        >
          {isSubmitted ? (
            <AlertBox
              type="success"
              title="Check Your Email"
              message="We've sent you a password reset link. Please check your email and follow the instructions to reset your password."
            />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Email Address"
                type="email"
                icon={<Mail className="w-4 h-4" />}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Button
                variant="primary"
                type="submit"
                className="w-full"
              >
                Send Reset Link
              </Button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 text-center">
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Remember your password?{' '}
              <a href="/login" className="text-primary-600 hover:text-primary-700 font-semibold">
                Sign in
              </a>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
