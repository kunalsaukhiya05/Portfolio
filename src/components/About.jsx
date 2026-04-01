import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import { FiTarget, FiUsers, FiMessageCircle, FiZap } from 'react-icons/fi'

const STRENGTHS = [
  { icon: FiTarget, title: 'Problem Solving', desc: 'Solved 500+ DSA problems across platforms' },
  { icon: FiZap, title: 'Leadership', desc: 'Led teams and coordinated events with 100+ participants' },
  { icon: FiMessageCircle, title: 'Communication', desc: 'Clear technical communication & documentation' },
  { icon: FiUsers, title: 'Team Collaboration', desc: 'Effective cross-functional teamwork in projects' },
]

/**
 * About section with bio and strength cards
 */
export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <SectionWrapper id="about">
      <div className="section-container">
        {/* Section Header */}
        <h2 className="section-title neon-text">About Me</h2>
        <p className="section-subtitle mt-4 mb-12">
          Get to know my background, interests, and what drives me.
        </p>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className="space-y-5">
            <p className="text-text-secondary leading-relaxed text-[15px]">
              I&apos;m a <span className="text-text-primary font-medium">B.Tech Computer Science</span> student
              at Swami Keshvanand Institute of Technology (SKIT), Jaipur with a strong academic record
              of <span className="text-neon-cyan font-semibold">CGPA 9.2</span>.
            </p>
            <p className="text-text-secondary leading-relaxed text-[15px]">
              My passion lies at the intersection of <span className="text-text-primary font-medium">Machine Learning</span>,
              {' '}<span className="text-text-primary font-medium">Data Analysis</span>, and
              {' '}<span className="text-text-primary font-medium">Software Development</span>. I enjoy building
              solutions that are not only technically sound but also impactful in real-world scenarios.
            </p>
            <p className="text-text-secondary leading-relaxed text-[15px]">
              I have a strong foundation in Data Structures & Algorithms, Object-Oriented Programming,
              DBMS, Operating Systems, and Computer Networks — forming the backbone of my engineering skillset.
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-4 pt-4">
              {[
                { value: '9.2', label: 'CGPA' },
                { value: '500+', label: 'DSA Solved' },
                { value: '3+', label: 'Internships' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card px-5 py-3 text-center"
                >
                  <div className="text-xl font-bold neon-text" style={{ fontFamily: 'var(--font-heading)' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths Grid */}
          <div ref={ref} className="grid sm:grid-cols-2 gap-4">
            {STRENGTHS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card gradient-border p-5 group"
              >
                <item.icon className="w-6 h-6 text-neon-cyan mb-3 group-hover:scale-110 transition-transform" />
                <h3
                  className="text-sm font-semibold text-text-primary mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {item.title}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
