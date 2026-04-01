import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import { FiBookOpen, FiCpu, FiServer } from 'react-icons/fi'

const LEARNING = [
  {
    icon: FiBookOpen,
    title: 'DSA in Python',
    desc: 'Deepening problem-solving skills with advanced data structures and algorithms using Python.',
    progress: 70,
  },
  {
    icon: FiCpu,
    title: 'Machine Learning',
    desc: 'Exploring advanced ML concepts — deep learning, NLP, and model deployment at scale.',
    progress: 60,
  },
  {
    icon: FiServer,
    title: 'Backend Development',
    desc: 'Learning Node.js, Express, and building scalable REST APIs and microservices.',
    progress: 40,
  },
]

/**
 * Currently Learning section with progress indicators
 */
export default function CurrentlyLearning() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <SectionWrapper id="learning">
      <div className="section-container">
        <h2 className="section-title neon-text">Currently Learning</h2>
        <p className="section-subtitle mt-4 mb-12">
          Always growing — here&apos;s what I&apos;m currently focused on.
        </p>

        <div ref={ref} className="grid sm:grid-cols-3 gap-6">
          {LEARNING.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card gradient-border p-6 group"
            >
              <item.icon className="w-8 h-8 text-neon-cyan mb-4 group-hover:scale-110 transition-transform" />
              <h3
                className="text-base font-semibold text-text-primary mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {item.title}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">
                {item.desc}
              </p>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-dark-600 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, var(--color-neon-cyan), var(--color-neon-purple))' }}
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${item.progress}%` } : {}}
                  transition={{ duration: 1, delay: i * 0.15 + 0.3, ease: 'easeOut' }}
                />
              </div>
              <p className="text-[10px] text-text-muted mt-2">{item.progress}% complete</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
