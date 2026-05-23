import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { 
  Home, 
  Upload, 
  FileText, 
  Settings, 
  BarChart3,
  CreditCard,
  HelpCircle
} from 'lucide-react'
import { motion } from 'framer-motion'

interface SidebarProps {
  isOpen: boolean
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const router = useRouter()

  const menuItems = [
    { icon: Home, label: 'Dashboard', href: '/' },
    { icon: Upload, label: 'Upload', href: '/upload' },
    { icon: FileText, label: 'Documents', href: '/documents' },
    { icon: BarChart3, label: 'Reports', href: '/reports' },
    { icon: CreditCard, label: 'Subscription', href: '/subscription' },
    { icon: Settings, label: 'Settings', href: '/settings' },
    { icon: HelpCircle, label: 'Help', href: '/help' },
  ]

  return (
    <motion.aside
      className="h-full bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 shadow-lg flex flex-col"
      animate={{
        width: isOpen ? 256 : 80
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Sidebar content */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = router.pathname === item.href

          return (
            <Link key={item.href} href={item.href}>
              <motion.a
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-900 text-primary-600 dark:text-primary-400'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
                whileHover={{ x: 4 }}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {isOpen && <span className="font-medium">{item.label}</span>}
              </motion.a>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        {isOpen ? (
          <div className="text-sm text-slate-600 dark:text-slate-400">
            <p className="font-semibold text-slate-900 dark:text-white">Pro Plan</p>
            <p>100 documents/month</p>
          </div>
        ) : (
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
            P
          </div>
        )}
      </div>
    </motion.aside>
  )
}
