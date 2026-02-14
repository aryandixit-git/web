import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import clsx from 'clsx'

type SocietyCardProps = {
  name: string
  description: string
  members: number
  category: string
  image?: string
  className?: string
}

function useTilt() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springConfig = { damping: 25, stiffness: 300 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), springConfig)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig)
  return { x, y, rotateX, rotateY }
}

export default function SocietyCard({
  name,
  description,
  members,
  category,
  className,
}: SocietyCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  const { x, y, rotateX, rotateY } = useTilt()

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
    setHover(false)
  }

  return (
    <motion.div
      ref={ref}
      className={clsx(
        'rounded-3xl border border-white/20 dark:border-white/10',
        'backdrop-blur-xl bg-white/10 dark:bg-black/10',
        'shadow-soft dark:shadow-soft-dark overflow-hidden',
        'cursor-pointer select-none',
        'transition-shadow duration-300',
        hover && 'shadow-glow-cyan/40 dark:shadow-glow-cyan/30',
        className
      )}
      style={{
        perspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03, y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <motion.div
        className="relative p-6"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          z: 0,
        }}
      >
        <div
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10 opacity-0 transition-opacity duration-300"
          style={{ transform: 'translateZ(0)' }}
          aria-hidden
        />
        <div className="relative" style={{ transform: 'translateZ(24px)' }}>
          <span
            className="inline-block rounded-2xl bg-neon-cyan/20 px-3 py-1 text-xs font-medium text-neon-cyan"
            style={{ transform: 'translateZ(24px)' }}
          >
            {category}
          </span>
          <h3 className="mt-3 text-xl font-bold text-slate-800 dark:text-slate-100" style={{ transform: 'translateZ(24px)' }}>
            {name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400" style={{ transform: 'translateZ(24px)' }}>
            {description}
          </p>
          <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400" style={{ transform: 'translateZ(24px)' }}>
            {members} members
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
