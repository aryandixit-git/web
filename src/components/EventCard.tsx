import { motion } from 'framer-motion'
import { Calendar, MapPin, Users } from 'lucide-react'
import clsx from 'clsx'

type EventCardProps = {
  title: string
  date: string
  venue: string
  capacity: number
  registered: number
  status: 'upcoming' | 'open' | 'closed' | 'full'
  society: string
  className?: string
}

const statusConfig = {
  upcoming: { label: 'Upcoming', pulse: false, className: 'bg-slate-500/20 text-slate-400' },
  open: { label: 'Open', pulse: true, className: 'bg-emerald-500/20 text-emerald-400' },
  closed: { label: 'Closed', pulse: false, className: 'bg-amber-500/20 text-amber-400' },
  full: { label: 'Full', pulse: true, className: 'bg-red-500/20 text-red-400' },
}

export default function EventCard({
  title,
  date,
  venue,
  capacity,
  registered,
  status,
  society,
  className,
}: EventCardProps) {
  const config = statusConfig[status]
  const pct = capacity > 0 ? Math.min(100, (registered / capacity) * 100) : 0

  return (
    <motion.div
      className={clsx(
        'rounded-3xl border border-white/20 dark:border-white/10',
        'backdrop-blur-xl bg-white/10 dark:bg-black/10',
        'shadow-soft dark:shadow-soft-dark overflow-hidden',
        'transition-shadow duration-300',
        'hover:shadow-glow-purple/40 dark:hover:shadow-glow-purple/30',
        'hover:border-neon-purple/30',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              {title}
            </h3>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              {society}
            </p>
          </div>
          <span
            className={clsx(
              'shrink-0 rounded-2xl px-3 py-1 text-xs font-medium',
              config.className,
              config.pulse && 'animate-pulse'
            )}
          >
            {config.label}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-neon-cyan" />
            {date}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-neon-purple" />
            {venue}
          </span>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <Users className="h-4 w-4" />
              Capacity
            </span>
            <span className="font-medium text-slate-700 dark:text-slate-200">
              {registered} / {capacity}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20 dark:bg-black/20">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
