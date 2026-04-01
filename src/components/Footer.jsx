import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'

/**
 * Minimal footer with social links and copyright
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-glass-border bg-dark-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span
              className="text-lg font-bold neon-text"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              KS
            </span>
            <span className="text-xs text-text-muted">
              © {year} Kunal Saukhiya
            </span>
          </div>

          {/* Built with */}
          <p className="text-xs text-text-muted flex items-center gap-1">
            Built with <FiHeart className="w-3 h-3 text-neon-pink" /> using React & Tailwind
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/kunalsaukhiya05"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-neon-cyan transition-colors"
              aria-label="GitHub"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/kunalsaukhiya05/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-neon-cyan transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:hgkunal@gmail.com"
              className="text-text-muted hover:text-neon-cyan transition-colors"
              aria-label="Email"
            >
              <FiMail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
