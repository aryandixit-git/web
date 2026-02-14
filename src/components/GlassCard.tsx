import { motion } from 'framer-motion'
import { type ReactNode } from 'react'
import clsx from 'clsx'

type GlassCardProps = {
  children: ReactNode
  className?: string
  hover?: boolean
}

export default function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <motion.div
      className={clsx(
        'rounded-3xl border border-white/20 dark:border-white/10',
        'backdrop-blur-xl bg-white/10 dark:bg-black/10',
        'shadow-soft dark:shadow-soft-dark',
        'p-6',
        hover && 'transition-shadow duration-300 hover:shadow-glow-cyan/50 dark:hover:shadow-glow-cyan/30',
        className
      )}
      whileHover={hover ? { scale: 1.03, y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  )
}
