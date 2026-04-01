import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * HOC wrapper that adds scroll-triggered fade-in animation to sections
 */
export default function SectionWrapper({ children, id, className = '' }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id={id} ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </section>
  )
}
