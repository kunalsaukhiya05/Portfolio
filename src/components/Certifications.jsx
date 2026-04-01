import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import { FiAward, FiMonitor } from 'react-icons/fi'

const CERTIFICATIONS = [
  {
    title: 'Tata Imagination Challenge',
    issuer: 'Tata Group',
    icon: FiAward,
  },
  {
    title: 'Microsoft AI Skills Navigator Program',
    issuer: 'Microsoft / Edunet Foundation',
    icon: FiMonitor,
  },
  {
    title: 'Python Crash Course',
    issuer: 'Online Certification',
    icon: FiAward,
  },
  {
    title: 'Hackathon Participation',
    issuer: 'Multiple Events',
    icon: FiAward,
  },
]

/**
 * Certifications section with clean card grid
 */
export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <SectionWrapper id="certifications">
      <div className="section-container">
        <h2 className="section-title neon-text">Certifications</h2>
        <p className="section-subtitle mt-4 mb-12">
          Recognized achievements and completed programs.
        </p>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass-card p-5 text-center group hover:border-neon-cyan/20"
            >
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-dark-600/50 flex items-center justify-center group-hover:bg-neon-cyan/10 transition-colors">
                <cert.icon className="w-5 h-5 text-text-muted group-hover:text-neon-cyan transition-colors" />
              </div>
              <h3
                className="text-sm font-semibold text-text-primary mb-1"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {cert.title}
              </h3>
              <p className="text-xs text-text-muted">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
