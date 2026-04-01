import { motion } from 'framer-motion'

/**
 * Premium loading animation with "KS" monogram
 * Shown for 2 seconds on initial page load
 */
export default function Loader() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-dark-900">
      {/* Animated rings */}
      <motion.div
        className="absolute w-32 h-32 rounded-full border border-neon-cyan/20"
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-20 h-20 rounded-full border border-neon-purple/30"
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.15, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      />

      {/* Monogram */}
      <motion.div
        className="relative z-10 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <span
          className="text-5xl font-bold font-heading tracking-tight neon-text"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          KS
        </span>
      </motion.div>

      {/* Loading bar */}
      <motion.div
        className="absolute bottom-1/3 w-48 h-0.5 bg-dark-700 rounded-full overflow-hidden"
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, var(--color-neon-cyan), var(--color-neon-purple))' }}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
      </motion.div>
    </div>
  )
}
