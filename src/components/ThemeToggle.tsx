import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import clsx from 'clsx'

const duration = 0.5

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={clsx(
        'relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-3xl',
        'backdrop-blur-xl border border-white/20 dark:border-white/10',
        'bg-white/10 dark:bg-black/10',
        'hover:shadow-glow-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/50',
        'transition-shadow duration-300'
      )}
    >
      <span className="sr-only">{isDark ? 'Light mode' : 'Dark mode'}</span>
      <motion.span
        className="absolute inset-0 flex items-center justify-center"
        initial={false}
        animate={{
          rotate: isDark ? 0 : 90,
          opacity: isDark ? 1 : 0,
          y: isDark ? 0 : 20,
          scale: isDark ? 1 : 0.5,
        }}
        transition={{ duration, ease: 'easeInOut' }}
      >
        <Sun className="h-5 w-5 text-amber-400" strokeWidth={2} />
      </motion.span>
      <motion.span
        className="absolute inset-0 flex items-center justify-center"
        initial={false}
        animate={{
          rotate: isDark ? -90 : 0,
          opacity: isDark ? 0 : 1,
          y: isDark ? -20 : 0,
          scale: isDark ? 0.5 : 1,
        }}
        transition={{ duration, ease: 'easeInOut' }}
      >
        <Moon className="h-5 w-5 text-slate-300" strokeWidth={2} />
      </motion.span>
    </button>
  )
}
