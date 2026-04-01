import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import { FiBriefcase } from 'react-icons/fi'

const EXPERIENCES = [
  {
    role: 'Machine Learning Intern',
    company: 'Cynbit Technologies',
    period: '2024',
    highlights: [
      'Built salary prediction ML system with end-to-end pipeline',
      'Implemented data preprocessing, feature engineering, and model evaluation',
      'Achieved R² = 0.87 on regression model',
    ],
  },
  {
    role: 'Front-End Developer Intern',
    company: 'InternPe',
    period: '2024',
    highlights: [
      'Developed responsive news website using React.js',
      'Improved page load time from 5s to 2s (60% faster)',
      'Implemented optimized API calls and component architecture',
    ],
  },
  {
    role: 'AI Skills Intern',
    company: 'Edunet Foundation (Microsoft AI Program)',
    period: '2024',
    highlights: [
      'Trained on AI, Cloud Computing, and Generative AI concepts',
      'Completed Microsoft AI Skills Navigator certification',
      'Applied AI concepts in hands-on projects',
    ],
  },
]

/**
 * Experience section with clean vertical timeline UI
 */
export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <SectionWrapper id="experience">
      <div className="section-container">
        <h2 className="section-title neon-text">Experience</h2>
        <p className="section-subtitle mt-4 mb-12">
          Professional internships and roles that shaped my career.
        </p>

        <div ref={ref} className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-neon-cyan/30 via-neon-purple/20 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.15 }}
                className="flex gap-5"
              >
                {/* Timeline dot */}
                <div className="hidden sm:flex flex-col items-center pt-1.5">
                  <div className="w-[10px] h-[10px] rounded-full bg-neon-cyan/50 border-2 border-neon-cyan/80 flex-shrink-0" />
                </div>

                {/* Content card */}
                <div className="glass-card gradient-border p-6 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                    <div>
                      <h3
                        className="text-base font-bold text-text-primary"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {exp.role}
                      </h3>
                      <p className="text-sm text-neon-cyan/70">{exp.company}</p>
                    </div>
                    <span
                      className="text-xs text-text-muted px-3 py-1 rounded-full bg-dark-600/50 border border-glass-border w-fit"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-1.5">
                    {exp.highlights.map((h, idx) => (
                      <li key={idx} className="text-xs text-text-secondary leading-relaxed flex gap-2">
                        <span className="text-neon-cyan/50 mt-0.5">▹</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
