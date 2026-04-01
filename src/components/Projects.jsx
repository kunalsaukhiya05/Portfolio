import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const PROJECTS = [
  {
    title: 'Clinical Heart Disease Risk Prediction',
    problem: 'Early identification of heart disease risk using clinical data.',
    approach: 'ML pipeline with preprocessing, feature engineering. Trained Logistic Regression, Random Forest, and XGBoost models.',
    result: 'High accuracy with robust evaluation metrics. Deployed Flask API for real-time predictions.',
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'Flask', 'Pandas'],
    github: 'https://github.com/kunalsaukhiya05/Clinical-Heart-Disease-Risk-Prediction-System',
    live: '#',
  },
  {
    title: 'Salary Prediction Dashboard',
    problem: 'Accurate salary estimation based on experience, role, and other factors.',
    approach: 'Regression model with Scikit-learn. Extensive preprocessing and hyperparameter tuning.',
    result: 'Achieved R² = 0.87. Built interactive Streamlit dashboard for real-time use.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
    github: 'https://github.com/kunalsaukhiya05/salary-prediction-dashboard',
    live: '#',
  },
  {
    title: 'Newsbite Website',
    problem: 'Need for a fast, categorized news aggregation platform.',
    approach: 'Built with React.js using external news API. Implemented category filtering, search, and pagination.',
    result: 'Optimized API calls for fast load times. Clean, responsive UI across devices.',
    tech: ['React.js', 'REST API', 'CSS', 'JavaScript'],
    github: 'https://github.com/kunalsaukhiya05',
    live: '#',
  },
]

/**
 * All projects grid with clean card UI and Problem → Approach → Result structure
 */
export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <SectionWrapper id="projects">
      <div className="section-container">
        <h2 className="section-title neon-text">All Projects</h2>
        <p className="section-subtitle mt-4 mb-12">
          A collection of projects showcasing my technical skills.
        </p>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card gradient-border p-6 flex flex-col h-full group"
            >
              {/* Title */}
              <h3
                className="text-base font-bold text-text-primary mb-4 group-hover:text-neon-cyan transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {project.title}
              </h3>

              {/* Problem / Approach / Result */}
              <div className="space-y-3 flex-1 mb-5">
                <div>
                  <span className="text-[10px] font-bold text-neon-cyan uppercase tracking-widest">Problem</span>
                  <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{project.problem}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-neon-purple uppercase tracking-widest">Approach</span>
                  <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{project.approach}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-neon-pink uppercase tracking-widest">Result</span>
                  <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{project.result}</p>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-[10px] rounded bg-dark-600/50 text-text-muted border border-glass-border"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Links */}
              <div className="flex gap-2 mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-dark-600/50 border border-glass-border text-text-secondary hover:text-neon-cyan hover:border-neon-cyan/30 transition-all"
                >
                  <FiGithub className="w-3.5 h-3.5" /> Code
                </a>
                {project.live !== '#' && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan hover:bg-neon-cyan/20 transition-all"
                  >
                    <FiExternalLink className="w-3.5 h-3.5" /> Live
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
