import { motion } from 'framer-motion'
import EventCard from '@/components/EventCard'

const EVENTS = [
  {
    id: 1,
    title: 'Tech Talk: AI in 2025',
    date: 'Feb 15, 4:00 PM',
    venue: 'Main Auditorium',
    capacity: 200,
    registered: 156,
    status: 'open' as const,
    society: 'Tech Society',
  },
  {
    id: 2,
    title: 'Music Fest Auditions',
    date: 'Feb 16, 10:00 AM',
    venue: 'Music Room',
    capacity: 50,
    registered: 50,
    status: 'full' as const,
    society: 'Music Club',
  },
  {
    id: 3,
    title: 'Football Finals',
    date: 'Feb 18, 3:00 PM',
    venue: 'College Ground',
    capacity: 500,
    registered: 320,
    status: 'open' as const,
    society: 'Sports Council',
  },
  {
    id: 4,
    title: 'Poetry Slam',
    date: 'Feb 20, 6:00 PM',
    venue: 'Amphitheatre',
    capacity: 80,
    registered: 45,
    status: 'open' as const,
    society: 'Literary Society',
  },
  {
    id: 5,
    title: 'Design Workshop',
    date: 'Feb 22, 2:00 PM',
    venue: 'Lab 3',
    capacity: 30,
    registered: 30,
    status: 'closed' as const,
    society: 'Design Hub',
  },
  {
    id: 6,
    title: 'Drama Night',
    date: 'Feb 25, 7:00 PM',
    venue: 'Main Stage',
    capacity: 300,
    registered: 0,
    status: 'upcoming' as const,
    society: 'Drama & Arts',
  },
]

export default function Events() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100 md:text-3xl">
          Events
        </h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Discover and register for upcoming events
        </p>
      </div>

      <motion.div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.06 } },
          hidden: {},
        }}
      >
        {EVENTS.map((event) => (
          <motion.div
            key={event.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4 }}
          >
            <EventCard
              title={event.title}
              date={event.date}
              venue={event.venue}
              capacity={event.capacity}
              registered={event.registered}
              status={event.status}
              society={event.society}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
