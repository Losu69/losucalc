import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Menu, X, Sun, Moon } from 'lucide-react'

interface LayoutProps {
  children: React.ReactNode
  requireAuth?: boolean
}

export default function Layout({ children, requireAuth = true }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const router = useRouter()

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const publicPages = ['/landing', '/login', '/register', '/forgot-password', '/contact', '/about', '/blog', '/pricing', '/help']
  const isPublicPage = publicPages.includes(router.pathname)

  const navLinks = [
    { label: 'Dashboard', href: '/', icon: '📊' },
    { label: 'Upload', href: '/upload', icon: '📤' },
    { label: 'Documents', href: '/documents-detail', icon: '📄' },
    { label: 'Reports', href: '/reports', icon: '📈' },
    { label: 'Analytics', href: '/analytics', icon: '📉' },
    { label: 'API Docs', href: '/api-docs', icon: '💻' },
    { label: 'Templates', href: '/templates', icon: '🎨' },
  ]

  const adminLinks = [
    { label: 'Admin Dashboard', href: '/admin/dashboard', icon: '⚙️' },
    { label: 'Users', href: '/admin/users', icon: '👥' },
    { label: 'Queue', href: '/admin/queue', icon: '📋' },
  ]

  if (isPublicPage) {
    return <>{children}</>
  }

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 min-h-screen">
      {/* Navbar */}
      <nav className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
                F
              </div>
              <span className="font-bold text-slate-900 dark:text-white hidden sm:inline">Financial OCR</span>
            </a>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(0, 3).map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className={`font-medium transition ${
                    router.pathname === link.href
                      ? 'text-primary-600'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition"
              title="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-slate-900 dark:text-white" />
              ) : (
                <Menu className="w-5 h-5 text-slate-900 dark:text-white" />
              )}
            </button>

            {/* User Menu */}
            <Link href="/settings">
              <a className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold hover:bg-primary-700 transition">
                U
              </a>
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 py-4 px-4">
            <div className="space-y-2">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-medium">
                    {link.icon} {link.label}
                  </a>
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Sidebar */}
      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 min-h-[calc(100vh-4rem)]">
          <div className="p-6">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Navigation</h3>
            <nav className="space-y-2">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a
                    className={`block px-4 py-2 rounded-lg transition ${
                      router.pathname === link.href
                        ? 'bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 font-semibold'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {link.icon} {link.label}
                  </a>
                </Link>
              ))}
            </nav>

            <hr className="my-6 border-slate-200 dark:border-slate-700" />

            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Admin</h3>
            <nav className="space-y-2">
              {adminLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a
                    className={`block px-4 py-2 rounded-lg transition ${
                      router.pathname === link.href
                        ? 'bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 font-semibold'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {link.icon} {link.label}
                  </a>
                </Link>
              ))}
            </nav>

            <hr className="my-6 border-slate-200 dark:border-slate-700" />

            <nav className="space-y-2">
              <Link href="/api-keys">
                <a className="block px-4 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700">
                  🔑 API Keys
                </a>
              </Link>
              <Link href="/billing">
                <a className="block px-4 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700">
                  💳 Billing
                </a>
              </Link>
              <Link href="/notifications">
                <a className="block px-4 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700">
                  🔔 Notifications
                </a>
              </Link>
              <Link href="/settings">
                <a className="block px-4 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700">
                  ⚙️ Settings
                </a>
              </Link>
            </nav>

            <button className="w-full mt-8 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium">
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}
