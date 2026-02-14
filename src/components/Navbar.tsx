import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, ChevronDown, User } from 'lucide-react'
import ThemeToggle from '@/components/ThemeToggle'
import clsx from 'clsx'

const notifications = [
  { id: 1, text: 'New event: Tech Talk tomorrow', time: '2m ago' },
  { id: 2, text: 'Society membership approved', time: '1h ago' },
  { id: 3, text: 'Reminder: Committee meeting at 4pm', time: '3h ago' },
]

export default function Navbar() {
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <header
      className={clsx(
        'sticky top-0 z-30 flex h-16 items-center gap-4 rounded-b-3xl border-b border-white/20 px-4',
        'backdrop-blur-xl bg-white/10 dark:bg-black/10',
        'md:px-6',
        'transition-[left] duration-300'
      )}
      style={{ marginLeft: 0 }}
    >
      <div className="flex flex-1 items-center gap-4">
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search societies, events..."
            className={clsx(
              'w-full rounded-2xl border border-white/20 bg-white/5 py-2.5 pl-10 pr-4',
              'text-sm text-slate-800 placeholder:text-slate-400',
              'dark:border-white/10 dark:bg-black/10 dark:text-slate-200',
              'focus:border-neon-cyan/50 focus:outline-none focus:ring-2 focus:ring-neon-cyan/20',
              'transition-colors'
            )}
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((o) => !o)
              setProfileOpen(false)
            }}
            className={clsx(
              'relative flex h-10 w-10 items-center justify-center rounded-3xl',
              'backdrop-blur-xl border border-white/20 dark:border-white/10',
              'bg-white/10 dark:bg-black/10',
              'hover:shadow-glow-cyan/30 transition-shadow'
            )}
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5 text-slate-600 dark:text-slate-300" />
            <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-neon-cyan shadow-glow-cyan animate-pulse" />
          </button>
          <AnimatePresence>
            {notifOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  aria-hidden
                  onClick={() => setNotifOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full z-50 mt-2 w-80 overflow-hidden rounded-3xl border border-white/20 bg-white/95 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95"
                >
                  <div className="border-b border-white/10 px-4 py-3">
                    <p className="font-semibold text-slate-800 dark:text-slate-100">
                      Notifications
                    </p>
                  </div>
                  <ul className="max-h-64 overflow-auto py-2">
                    {notifications.map((n) => (
                      <li
                        key={n.id}
                        className="px-4 py-2.5 text-sm hover:bg-white/10 dark:hover:bg-black/10"
                      >
                        <p className="text-slate-700 dark:text-slate-200">{n.text}</p>
                        <p className="text-xs text-slate-500">{n.time}</p>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((o) => !o)
              setNotifOpen(false)
            }}
            className={clsx(
              'flex items-center gap-2 rounded-3xl border border-white/20 px-3 py-2',
              'backdrop-blur-xl bg-white/10 dark:bg-black/10',
              'hover:shadow-glow-cyan/30 transition-shadow'
            )}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-neon-purple/20">
              <User className="h-4 w-4 text-neon-purple" />
            </div>
            <span className="hidden text-sm font-medium text-slate-700 dark:text-slate-200 sm:inline">
              Profile
            </span>
            <ChevronDown className="h-4 w-4 text-slate-500" />
          </button>
          <AnimatePresence>
            {profileOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  aria-hidden
                  onClick={() => setProfileOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute right-0 top-full z-50 mt-2 w-48 rounded-3xl border border-white/20 bg-white/95 py-2 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95"
                >
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-white/10 dark:text-slate-200 dark:hover:bg-black/10"
                  >
                    My profile
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-white/10 dark:text-slate-200 dark:hover:bg-black/10"
                  >
                    Settings
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-red-600 hover:bg-white/10 dark:text-red-400"
                  >
                    Sign out
                  </a>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
