import { motion } from 'framer-motion'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import StatCard from '@/components/StatCard'
import GlassCard from '@/components/GlassCard'
import { Users, Calendar, TrendingUp, Activity } from 'lucide-react'

const STATS = [
  { title: 'Total Societies', value: 24, icon: Users, trend: 'up' as const, trendValue: '+3 this month' },
  { title: 'Upcoming Events', value: 12, icon: Calendar, trend: 'neutral' as const, trendValue: 'This week' },
  { title: 'Active Members', value: 1842, icon: TrendingUp, trend: 'up' as const, trendValue: '+12%' },
]

const LINE_DATA = [
  { name: 'Mon', members: 120, events: 4 },
  { name: 'Tue', members: 198, events: 6 },
  { name: 'Wed', members: 240, events: 8 },
  { name: 'Thu', members: 278, events: 7 },
  { name: 'Fri', members: 320, events: 12 },
  { name: 'Sat', members: 290, events: 10 },
  { name: 'Sun', members: 312, events: 9 },
]

const PIE_DATA = [
  { name: 'Tech', value: 35, color: '#00f5ff' },
  { name: 'Cultural', value: 25, color: '#a855f7' },
  { name: 'Sports', value: 20, color: '#22c55e' },
  { name: 'Academic', value: 20, color: '#f59e0b' },
]

const RECENT_ACTIVITY = [
  { id: 1, text: 'Tech Society added new event "Hack Night"', time: '5m ago' },
  { id: 2, text: 'Music Club membership reached 120', time: '1h ago' },
  { id: 3, text: 'Sports Day event registration closed', time: '2h ago' },
  { id: 4, text: 'New society "Design Hub" created', time: '5h ago' },
]

const UPCOMING_EVENTS = [
  { id: 1, title: 'Tech Talk: AI in 2025', date: 'Tomorrow, 4pm', society: 'Tech Society' },
  { id: 2, title: 'Music Fest Auditions', date: 'Feb 16, 10am', society: 'Music Club' },
  { id: 3, title: 'Football Finals', date: 'Feb 18, 3pm', society: 'Sports' },
]

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100 md:text-3xl">
          Dashboard
        </h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Overview of your college societies and events
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <GlassCard className="h-[320px] flex flex-col" hover={false}>
            <h2 className="mb-4 text-lg font-semibold text-slate-800 dark:text-slate-100">
              Activity Overview
            </h2>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={LINE_DATA}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                  <XAxis dataKey="name" className="text-xs" stroke="currentColor" />
                  <YAxis className="text-xs" stroke="currentColor" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '1rem',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'rgba(255,255,255,0.95)',
                    }}
                    labelStyle={{ color: '#0f172a' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="members"
                    stroke="#00f5ff"
                    strokeWidth={2}
                    dot={{ fill: '#00f5ff', r: 4 }}
                    name="Members"
                  />
                  <Line
                    type="monotone"
                    dataKey="events"
                    stroke="#a855f7"
                    strokeWidth={2}
                    dot={{ fill: '#a855f7', r: 4 }}
                    name="Events"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
        >
          <GlassCard className="h-[320px] flex flex-col" hover={false}>
            <h2 className="mb-4 text-lg font-semibold text-slate-800 dark:text-slate-100">
              Societies by Category
            </h2>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={PIE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {PIE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '1rem',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'rgba(255,255,255,0.95)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <GlassCard hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-5 w-5 text-neon-cyan" />
              <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                Recent Activity
              </h2>
            </div>
            <ul className="space-y-3">
              {RECENT_ACTIVITY.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm dark:bg-black/5"
                >
                  <span className="text-slate-700 dark:text-slate-200">{item.text}</span>
                  <span className="shrink-0 text-xs text-slate-500">{item.time}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.4 }}
        >
          <GlassCard hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-neon-purple" />
              <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                Upcoming Events
              </h2>
            </div>
            <ul className="space-y-3">
              {UPCOMING_EVENTS.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 dark:bg-black/5"
                >
                  <p className="font-medium text-slate-800 dark:text-slate-100">{item.title}</p>
                  <p className="text-sm text-slate-500">{item.date} · {item.society}</p>
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}
