import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'

export default function FloatingChatbot() {
  const [open, setOpen] = useState(false)

  return (
    <>
    <div className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center md:bottom-8 md:right-8 md:h-16 md:w-16">
      {/* Outer ring pulse - behind button */}
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-neon-cyan pointer-events-none"
        initial={false}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        aria-hidden
      />
      {/* Button with gentle bounce */}
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-glow-cyan backdrop-blur-xl dark:border-white/10 dark:bg-black/10 hover:shadow-glow-cyan-lg focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
        aria-label={open ? 'Close chatbot' : 'Open AI chatbot'}
        initial={false}
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <MessageCircle className="h-7 w-7 text-neon-cyan md:h-8 md:w-8" strokeWidth={2} />
      </motion.button>
    </div>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-md overflow-hidden rounded-3xl border border-white/20 bg-white/95 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95 md:bottom-28 md:right-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                AI Assistant
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-2xl p-1.5 text-slate-500 hover:bg-white/10 hover:text-slate-700 dark:hover:text-slate-200"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-64 overflow-auto p-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Ask me about societies, events, or recommendations. I can help you find the right fit!
              </p>
            </div>
            <div className="border-t border-white/10 p-3">
              <input
                type="text"
                placeholder="Type your question..."
                className="w-full rounded-2xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-neon-cyan/50 focus:outline-none focus:ring-2 focus:ring-neon-cyan/20 dark:border-white/10 dark:bg-black/10 dark:text-slate-200"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
