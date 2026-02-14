import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import clsx from 'clsx'
import { type LucideIcon } from 'lucide-react'

type StatCardProps = {
  title: string
  value: number
  icon: LucideIcon
  suffix?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  className?: string
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  suffix = '',
  trend,
  trendValue,
  className,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const duration = 1200
    const start = 0
    const startTime = performance.now()
    const step = (now: number) => {
      const elapsed = now - startTime
      const t = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplayValue(Math.round(start + (value - start) * eased))
      if (t < 1) requestAnimationFrame(step)
    }
    const id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [value])

  return (
    <motion.div
      className={clsx(
        'rounded-3xl border border-white/20 dark:border-white/10',
        'backdrop-blur-xl bg-white/10 dark:bg-black/10',
        'shadow-soft dark:shadow-soft-dark p-6',
        'transition-shadow duration-300 hover:shadow-glow-cyan/50 dark:hover:shadow-glow-cyan/30',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.03, y: -4 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
            {displayValue}
            {suffix}
          </p>
          {trend != null && trendValue != null && (
            <p
              className={clsx(
                'mt-1 text-sm font-medium',
                trend === 'up' && 'text-emerald-500',
                trend === 'down' && 'text-red-500',
                trend === 'neutral' && 'text-slate-500 dark:text-slate-400'
              )}
            >
              {trend === 'up' && '↑ '}
              {trend === 'down' && '↓ '}
              {trendValue}
            </p>
          )}
        </div>
        <div className="rounded-2xl bg-neon-cyan/10 dark:bg-neon-cyan/20 p-3">
          <Icon className="h-6 w-6 text-neon-cyan" strokeWidth={2} />
        </div>
      </div>
    </motion.div>
  )
}
