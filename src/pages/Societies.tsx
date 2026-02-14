import { motion } from 'framer-motion'
import SocietyCard from '@/components/SocietyCard'

const SOCIETIES = [
  {
    id: 1,
    name: 'Tech Society',
    description: 'Coding workshops, hackathons, and industry talks for aspiring developers and engineers.',
    members: 320,
    category: 'Tech',
  },
  {
    id: 2,
    name: 'Music Club',
    description: 'Jam sessions, concerts, and music production. All instruments and genres welcome.',
    members: 156,
    category: 'Cultural',
  },
  {
    id: 3,
    name: 'Drama & Arts',
    description: 'Theatre productions, open mics, and visual arts exhibitions throughout the year.',
    members: 98,
    category: 'Cultural',
  },
  {
    id: 4,
    name: 'Sports Council',
    description: 'Football, cricket, basketball and more. Inter-college tournaments and casual play.',
    members: 442,
    category: 'Sports',
  },
  {
    id: 5,
    name: 'Literary Society',
    description: 'Poetry slams, book clubs, creative writing and debate competitions.',
    members: 87,
    category: 'Academic',
  },
  {
    id: 6,
    name: 'Design Hub',
    description: 'UI/UX, graphic design, and branding. Portfolio reviews and design sprints.',
    members: 134,
    category: 'Tech',
  },
]

export default function Societies() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100 md:text-3xl">
          Societies
        </h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Browse and join college societies
        </p>
      </div>

      <motion.div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.08 } },
          hidden: {},
        }}
      >
        {SOCIETIES.map((society) => (
          <motion.div
            key={society.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4 }}
          >
            <SocietyCard
              name={society.name}
              description={society.description}
              members={society.members}
              category={society.category}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
