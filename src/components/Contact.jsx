import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from './SectionWrapper'
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'

const CONTACT_INFO = [
  { icon: FiPhone, label: '+91 7878820517', href: 'tel:+917878820517' },
  { icon: FiMail, label: 'hgkunal@gmail.com', href: 'mailto:hgkunal@gmail.com' },
  { icon: FiMapPin, label: 'Jaipur, Rajasthan', href: null },
]

const SOCIAL_LINKS = [
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com/kunalsaukhiya05' },
  { icon: FiLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/kunalsaukhiya05/' },
]

/**
 * Contact section with validated form and social links
 * Uses EmailJS for client-side email (replace placeholders with your keys)
 */
export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const formRef = useRef(null)

  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // 'success' | 'error' | null
  const [sending, setSending] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSending(true)
    setStatus(null)

    try {
      /* EmailJS Integration
       * Replace these with your actual EmailJS credentials:
       * 1. Sign up at https://www.emailjs.com
       * 2. Create a service, template, and get your public key
       */
      const emailjs = await import('@emailjs/browser')
      await emailjs.sendForm(
        'YOUR_SERVICE_ID',      // Replace with your EmailJS Service ID
        'YOUR_TEMPLATE_ID',     // Replace with your EmailJS Template ID
        formRef.current,
        'YOUR_PUBLIC_KEY'       // Replace with your EmailJS Public Key
      )
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (err) {
      console.error('Email send failed:', err)
      setStatus('error')
    } finally {
      setSending(false)
    }
  }

  return (
    <SectionWrapper id="contact">
      <div className="section-container">
        <h2 className="section-title neon-text">Get In Touch</h2>
        <p className="section-subtitle mt-4 mb-12">
          Have a question or want to collaborate? I&apos;d love to hear from you.
        </p>

        <div ref={ref} className="grid lg:grid-cols-[1fr,1.2fr] gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              {CONTACT_INFO.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-dark-600/50 border border-glass-border">
                    <item.icon className="w-4 h-4 text-neon-cyan" />
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-text-secondary hover:text-neon-cyan transition-colors"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-sm text-text-secondary">{item.label}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-glass-border">
              <p className="text-xs text-text-muted uppercase tracking-widest mb-3">Connect with me</p>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg glass-card hover:text-neon-cyan hover:border-neon-cyan/20 transition-all"
                    aria-label={link.label}
                  >
                    <link.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="contact-name" className="block text-xs text-text-muted uppercase tracking-wider mb-2">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={`w-full px-4 py-3 rounded-lg bg-dark-700/50 border ${
                    errors.name ? 'border-red-500/50' : 'border-glass-border'
                  } text-text-primary text-sm placeholder:text-text-muted/50 focus:outline-none focus:border-neon-cyan/40 transition-colors`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <FiAlertCircle className="w-3 h-3" /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="contact-email" className="block text-xs text-text-muted uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={`w-full px-4 py-3 rounded-lg bg-dark-700/50 border ${
                    errors.email ? 'border-red-500/50' : 'border-glass-border'
                  } text-text-primary text-sm placeholder:text-text-muted/50 focus:outline-none focus:border-neon-cyan/40 transition-colors`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <FiAlertCircle className="w-3 h-3" /> {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs text-text-muted uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about your project or question..."
                  className={`w-full px-4 py-3 rounded-lg bg-dark-700/50 border ${
                    errors.message ? 'border-red-500/50' : 'border-glass-border'
                  } text-text-primary text-sm placeholder:text-text-muted/50 focus:outline-none focus:border-neon-cyan/40 transition-colors resize-none`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <FiAlertCircle className="w-3 h-3" /> {errors.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={sending}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 text-neon-cyan font-medium text-sm hover:border-neon-cyan/60 hover:shadow-[0_0_20px_rgba(0,229,255,0.1)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                {sending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-neon-cyan/30 border-t-neon-cyan rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>

              {/* Status Message */}
              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-green-400 flex items-center gap-2 justify-center"
                >
                  <FiCheckCircle /> Message sent successfully!
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-400 flex items-center gap-2 justify-center"
                >
                  <FiAlertCircle /> Failed to send. Please try again or email directly.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
