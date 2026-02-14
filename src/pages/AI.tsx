import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import GlassCard from '@/components/GlassCard'
import FloatingChatbot from '@/components/FloatingChatbot'

export default function AI() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100 md:text-3xl">
          AI Recommendations
        </h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Get personalized society and event suggestions
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <GlassCard className="relative overflow-hidden" hover={false}>
          {/* Sparkle animation */}
          <motion.span
            className="absolute right-8 top-8 text-4xl opacity-80"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 15, -10, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            aria-hidden
          >
            ✨
          </motion.span>
          <motion.span
            className="absolute right-20 top-16 text-2xl opacity-60"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5,
            }}
            aria-hidden
          >
            ✨
          </motion.span>
          <motion.span
            className="absolute right-12 top-24 text-xl opacity-50"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
            aria-hidden
          >
            ✨
          </motion.span>

          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20">
              <Sparkles className="h-7 w-7 text-neon-cyan" strokeWidth={2} />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                Personalized for you
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Based on your interests and past activity, we recommend checking out Tech Society
                events and the Design Hub. Open the chatbot below to ask for more suggestions or
                get answers about any society or event.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-2xl bg-neon-cyan/10 px-3 py-1.5 text-sm font-medium text-neon-cyan">
                  Tech Society
                </span>
                <span className="rounded-2xl bg-neon-purple/10 px-3 py-1.5 text-sm font-medium text-neon-purple">
                  Design Hub
                </span>
                <span className="rounded-2xl bg-white/10 px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                  Literary Society
                </span>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <FloatingChatbot />
    </div>
  )
}
