import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi'

const FEATURED = [
  {
    title: 'Clinical Heart Disease Risk Prediction',
    tagline: 'ML-powered diagnostic system with real-time Flask API',
    problem: 'Heart disease is a leading cause of mortality. Early risk prediction can save lives but requires reliable, data-driven approaches.',
    approach: 'Built an end-to-end ML pipeline with preprocessing, feature engineering, and evaluated Logistic Regression, Random Forest, and XGBoost models.',
    result: 'Achieved high accuracy with robust precision, recall, and F1-score. Deployed as a Flask REST API for real-time predictions.',
    metrics: ['Logistic Reg + RF + XGBoost', 'Flask API Deployed', 'End-to-End Pipeline'],
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'Flask', 'Pandas'],
    github: 'https://github.com/kunalsaukhiya05/Clinical-Heart-Disease-Risk-Prediction-System',
    live: '#',
    color: 'from-neon-cyan/10 to-neon-blue/10',
    borderColor: 'hover:border-neon-cyan/40',
  },
  {
    title: 'Salary Prediction Dashboard',
    tagline: 'Regression-based prediction with interactive Streamlit UI',
    problem: 'Predicting salaries based on multiple factors helps both employers and job seekers make informed decisions.',
    approach: 'Built a regression model using Scikit-learn with extensive preprocessing, feature engineering, and hyperparameter tuning.',
    result: 'Achieved R² = 0.87 with an interactive Streamlit dashboard for user-friendly predictions.',
    metrics: ['R² = 0.87', 'Streamlit Dashboard', 'Real-time Predictions'],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
    github: 'https://github.com/kunalsaukhiya05/salary-prediction-dashboard',
    live: '#',
    color: 'from-neon-purple/10 to-neon-pink/10',
    borderColor: 'hover:border-neon-purple/40',
  },
]

/**
 * Featured projects section — highlights top 2 projects in larger cards
 */
export default function FeaturedProjects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <SectionWrapper id="featured-projects">
      <div className="section-container">
        <h2 className="section-title neon-text">Featured Projects</h2>
        <p className="section-subtitle mt-4 mb-12">
          My most impactful work — showcasing end-to-end ML and full-stack solutions.
        </p>

        <div ref={ref} className="space-y-8">
          {FEATURED.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`glass-card gradient-border p-6 sm:p-8 ${project.borderColor}`}
            >
              <div className="grid md:grid-cols-[1fr,auto] gap-6">
                <div>
                  {/* Title */}
                  <h3
                    className="text-xl font-bold text-text-primary mb-1"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm text-neon-cyan/70 mb-5" style={{ fontFamily: 'var(--font-mono)' }}>
                    {project.tagline}
                  </p>

                  {/* Problem / Approach / Result */}
                  <div className="space-y-3 mb-5">
                    <div>
                      <span className="text-xs font-semibold text-neon-cyan uppercase tracking-wider">Problem</span>
                      <p className="text-sm text-text-secondary mt-1 leading-relaxed">{project.problem}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-neon-purple uppercase tracking-wider">Approach</span>
                      <p className="text-sm text-text-secondary mt-1 leading-relaxed">{project.approach}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-neon-pink uppercase tracking-wider">Result</span>
                      <p className="text-sm text-text-secondary mt-1 leading-relaxed">{project.result}</p>
                    </div>
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-xs rounded-md bg-dark-600/50 text-text-muted border border-glass-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-dark-600/50 border border-glass-border text-text-secondary hover:text-neon-cyan hover:border-neon-cyan/30 transition-all"
                    >
                      <FiGithub className="w-4 h-4" /> GitHub
                    </a>
                    {project.live !== '#' && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan hover:bg-neon-cyan/20 transition-all"
                      >
                        <FiExternalLink className="w-4 h-4" /> Live Demo
                      </a>
                    )}
                  </div>
                </div>

                {/* Metrics sidebar */}
                <div className="hidden md:flex flex-col gap-3 min-w-[180px]">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric}
                      className={`px-4 py-3 rounded-xl bg-gradient-to-br ${project.color} border border-glass-border text-center`}
                    >
                      <span className="text-sm font-semibold text-text-primary">{metric}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
