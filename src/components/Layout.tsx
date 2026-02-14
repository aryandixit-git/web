import { type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import { useLayout } from '@/context/LayoutContext'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import clsx from 'clsx'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

const SIDEBAR_WIDTH = 260
const SIDEBAR_COLLAPSED_WIDTH = 72

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation()
  const { sidebarCollapsed } = useLayout()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const marginLeft = isDesktop ? (sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH) : 0

  return (
    <div className="min-h-screen">
      <Sidebar />
      <div
        className="transition-[margin-left] duration-300"
        style={{ marginLeft }}
      >
        <Navbar />
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={clsx(
              'p-4 pb-24 md:p-6 md:pb-8',
              'min-h-[calc(100vh-4rem)]'
            )}
          >
            {children}
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  )
}
