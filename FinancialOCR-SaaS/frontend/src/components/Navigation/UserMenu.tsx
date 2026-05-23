import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { LogOut, Settings, Moon, Sun } from 'lucide-react'

export default function UserMenu() {
  const router = useRouter()
  const [isDark, setIsDark] = React.useState(false)

  const logout = () => {
    localStorage.removeItem('token')
    router.push('/login')
  }

  return (
    <div className="flex items-center gap-4">
      {/* Theme Toggle */}
      <button
        onClick={() => setIsDark(!isDark)}
        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition"
        title="Toggle theme"
      >
        {isDark ? (
          <Sun className="w-5 h-5 text-yellow-600" />
        ) : (
          <Moon className="w-5 h-5 text-slate-600" />
        )}
      </button>

      {/* Settings */}
      <Link href="/settings">
        <a className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition">
          <Settings className="w-5 h-5" />
        </a>
      </Link>

      {/* User Avatar Dropdown */}
      <div className="relative group">
        <button className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm hover:bg-primary-700">
          U
        </button>
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">user@example.com</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Pro Plan</p>
          </div>
          <Link href="/account">
            <a className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">
              Account Settings
            </a>
          </Link>
          <button
            onClick={logout}
            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}
