import { useRef } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiGithub, FiLinkedin, FiArrowDown } from 'react-icons/fi'
import ParticlesBg from './ParticlesBg'

/**
 * Hero section with profile photo, typing animation, and particle background
 */
export default function Hero() {
  const heroRef = useRef(null)

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Particle Background - lightweight */}
      <ParticlesBg />

      {/* Subtle gradient overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-72 h-72 bg-neon-cyan/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-72 h-72 bg-neon-purple/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-20 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Greeting */}
            <motion.p
              className="text-text-secondary text-sm tracking-widest uppercase mb-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Hello, I&apos;m
            </motion.p>

            {/* Name */}
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Kunal{' '}
              <span className="neon-text">Saukhiya</span>
            </motion.h1>

            {/* Typing Animation */}
            <motion.div
              className="text-lg sm:text-xl text-text-secondary mb-6 h-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <TypeAnimation
                sequence={[
                  'AI & Machine Learning Enthusiast',
                  2500,
                  'Full Stack Developer',
                  2000,
                  'Problem Solver | 500+ DSA',
                  2000,
                  'Building Intelligent Solutions',
                  2500,
                ]}
                wrapper="span"
                speed={40}
                repeat={Infinity}
                className="text-neon-cyan/80"
                style={{ fontFamily: 'var(--font-mono)' }}
              />
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-text-secondary text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              I design and build data-driven, scalable solutions using Machine Learning,
              Web Development, and strong problem-solving skills. Currently a Pre Final year
              CSE student at SKIT Jaipur with CGPA 9.2.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 text-neon-cyan font-medium hover:border-neon-cyan/60 hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] transition-all duration-300 cursor-pointer"
              >
                View Projects
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 rounded-full border border-glass-border text-text-secondary hover:text-text-primary hover:border-text-muted transition-all duration-300 cursor-pointer"
              >
                Contact Me
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex gap-4 mt-8 justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <a
                href="https://github.com/kunalsaukhiya05"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full glass-card hover:text-neon-cyan transition-colors"
                aria-label="GitHub"
              >
                <FiGithub className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/kunalsaukhiya05/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full glass-card hover:text-neon-cyan transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
            </motion.div>
          </motion.div>

          {/* Profile Photo */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
          >
            <div className="relative group">
              {/* Glow effect behind photo */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Rotating Gradient ring */}
              <div className="rotating-gradient-ring w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full transition-all duration-500 hover:scale-105">
                <div className="w-full h-full rounded-full overflow-hidden bg-dark-800 border-2 border-dark-600 relative z-10">
                  <img
                    src="/images/profile.jpg"
                    alt="Kunal Saukhiya"
                    className="w-full h-full object-cover object-top relative z-10"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Decorative dots */}
              <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-neon-cyan/40 animate-[glow-pulse_2s_ease-in-out_infinite]" />
              <div className="absolute -bottom-1 -left-3 w-3 h-3 rounded-full bg-neon-purple/40 animate-[glow-pulse_2s_ease-in-out_infinite_0.5s]" />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown className="w-5 h-5 text-text-muted" />
        </motion.div>
      </div>
    </section>
  )
}
