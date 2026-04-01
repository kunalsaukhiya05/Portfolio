import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import {
  SiPython, SiCplusplus, SiMysql, SiMongodb,
  SiReact, SiFlask, SiStreamlit, SiDocker,
  SiGit, SiGithub, SiLinux, SiJupyter,
  SiNumpy, SiPandas, SiScikitlearn,
} from 'react-icons/si'
import { VscCode } from 'react-icons/vsc'
import { FiDatabase, FiCode, FiCpu, FiLayers, FiTool, FiServer } from 'react-icons/fi'
import { DiJava } from 'react-icons/di'

const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    icon: FiCode,
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'C++', icon: SiCplusplus },
      { name: 'Java', icon: DiJava },
      { name: 'SQL', icon: FiDatabase },
    ],
  },
  {
    title: 'ML & Data Science',
    icon: FiCpu,
    skills: [
      { name: 'Regression' },
      { name: 'Classification' },
      { name: 'Feature Engineering' },
      { name: 'XGBoost' },
      { name: 'Model Evaluation' },
      { name: 'Scikit-learn', icon: SiScikitlearn },
      { name: 'Hyperparameter Tuning' },
      { name: 'Cross Validation' },
    ],
  },
  {
    title: 'Libraries',
    icon: FiLayers,
    skills: [
      { name: 'NumPy', icon: SiNumpy },
      { name: 'Pandas', icon: SiPandas },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
    ],
  },
  {
    title: 'Web & Deployment',
    icon: FiServer,
    skills: [
      { name: 'React.js', icon: SiReact },
      { name: 'Flask', icon: SiFlask },
      { name: 'Streamlit', icon: SiStreamlit },
      { name: 'REST APIs' },
      { name: 'Docker', icon: SiDocker },
      { name: 'Azure (Basic)' },
    ],
  },
  {
    title: 'Databases',
    icon: FiDatabase,
    skills: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    title: 'Tools',
    icon: FiTool,
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Jupyter', icon: SiJupyter },
      { name: 'Linux', icon: SiLinux },
      { name: 'VS Code', icon: VscCode },
    ],
  },
]

/**
 * Skills section with categorized badges and hover glow effects
 */
export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <SectionWrapper id="skills">
      <div className="section-container">
        <h2 className="section-title neon-text">Skills & Technologies</h2>
        <p className="section-subtitle mt-4 mb-12">
          Technologies and tools I work with to build intelligent solutions.
        </p>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: catIdx * 0.08 }}
              className="glass-card p-6"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4">
                <category.icon className="w-5 h-5 text-neon-cyan" />
                <h3
                  className="text-sm font-semibold text-text-primary uppercase tracking-wider"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {category.title}
                </h3>
              </div>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full bg-dark-600/50 text-text-secondary border border-glass-border hover:border-neon-cyan/30 hover:text-neon-cyan hover:bg-neon-cyan/5 transition-all duration-200 cursor-default"
                  >
                    {skill.icon && <skill.icon className="w-3 h-3" />}
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
