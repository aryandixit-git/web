import { motion, AnimatePresence } from 'framer-motion'
import { useLayout } from '@/context/LayoutContext'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Calendar,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/societies', icon: Users, label: 'Societies' },
  { to: '/events', icon: Calendar, label: 'Events' },
  { to: '/ai', icon: Sparkles, label: 'AI' },
]

export default function Sidebar() {
  const { sidebarCollapsed: collapsed, toggleSidebar: setCollapsed } = useLayout()

  return (
    <>
      {/* Desktop sidebar - hidden on mobile */}
      <motion.aside
        className="fixed left-0 top-0 z-40 hidden h-screen border-r border-white/20 dark:border-white/10 md:flex md:flex-col"
        style={{ width: collapsed ? 72 : 260 }}
        initial={false}
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <div
          className={clsx(
            'flex h-full flex-col rounded-r-3xl border border-l-0 border-white/20 dark:border-white/10',
            'backdrop-blur-xl bg-white/10 dark:bg-black/10'
          )}
        >
          <div className="flex h-16 items-center px-4">
            <AnimatePresence mode="wait">
              {!collapsed ? (
                <motion.span
                  key="logo"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100"
                >
                  SocietyHub
                </motion.span>
              ) : (
                <motion.span
                  key="logo-short"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-lg font-bold text-neon-cyan"
                >
                  S
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <nav className="flex-1 space-y-1 px-3 py-4">
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-neon-cyan/20 text-neon-cyan shadow-glow-cyan/30'
                      : 'text-slate-600 hover:bg-white/10 dark:text-slate-400 dark:hover:bg-white/5',
                    collapsed && 'justify-center px-2'
                  )
                }
              >
                <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden whitespace-nowrap"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </NavLink>
            ))}
          </nav>
          <div className="border-t border-white/10 p-3">
            <button
              type="button"
              onClick={() => setCollapsed()}
              className="flex w-full items-center justify-center gap-2 rounded-2xl py-2 text-slate-500 transition-colors hover:bg-white/10 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <ChevronRight className="h-5 w-5" />
              ) : (
                <>
                  <ChevronLeft className="h-5 w-5" />
                  <span className="text-sm">Collapse</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center gap-1 border-t border-white/20 bg-white/80 px-2 py-2 backdrop-blur-xl dark:border-white/10 dark:bg-black/80 md:hidden">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2 text-xs font-medium transition-colors',
                isActive
                  ? 'text-neon-cyan'
                  : 'text-slate-500 dark:text-slate-400'
              )
            }
          >
            <Icon className="h-6 w-6" strokeWidth={2} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  )
}
