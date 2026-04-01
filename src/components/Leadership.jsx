import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import { FiAward, FiUsers, FiFlag, FiStar } from 'react-icons/fi'

const ACTIVITIES = [
  {
    icon: FiStar,
    title: '500+ DSA Problems Solved',
    desc: 'Consistent problem-solving across LeetCode, GeeksforGeeks, and other platforms.',
    highlight: true,
  },
  {
    icon: FiAward,
    title: 'Flipkart GRiD Participant',
    desc: 'Secured Top 30% in Flipkart GRiD — a national level engineering competition.',
  },
  {
    icon: FiFlag,
    title: 'Eureka Zonal Coordinator',
    desc: 'Coordinated zonal round with 100+ participants. Managed logistics and team operations.',
  },
  {
    icon: FiUsers,
    title: 'E-Cell SKIT — Documentation Coordinator',
    desc: 'Managed documentation, reports, and event coordination for the Entrepreneurship Cell.',
  },
  {
    icon: FiFlag,
    title: 'Campus Ambassador',
    desc: 'IIT Bombay E-Cell · IIT Delhi TRYST · IIT Madras Finance Club · LetsUpgrade (Gold)',
  },
]

/**
 * Leadership & Activities section with achievement cards
 */
export default function Leadership() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <SectionWrapper id="leadership">
      <div className="section-container">
        <h2 className="section-title neon-text">Leadership & Activities</h2>
        <p className="section-subtitle mt-4 mb-12">
          Beyond code — leadership roles, competitions, and community involvement.
        </p>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACTIVITIES.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`glass-card gradient-border p-5 group ${
                item.highlight ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${item.highlight ? 'bg-neon-cyan/10' : 'bg-dark-600/50'} flex-shrink-0`}>
                  <item.icon className={`w-5 h-5 ${item.highlight ? 'text-neon-cyan' : 'text-text-muted'}`} />
                </div>
                <div>
                  <h3
                    className="text-sm font-semibold text-text-primary mb-1 group-hover:text-neon-cyan transition-colors"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
