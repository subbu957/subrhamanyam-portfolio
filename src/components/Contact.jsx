import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react'
import { profile } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Contact({ onOpenResume }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)
  const [notice, setNotice] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback ignored safely
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`)
    const body = encodeURIComponent(
      `Hi Subrahmanyam,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setNotice('Opening your email client with your message pre-filled.')
    setTimeout(() => setNotice(''), 5000)
  }

  return (
    <section
      id="contact"
      className="bg-navy navy-grid text-cream py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5">
            <SectionHeading
              number="06"
              eyebrow="Contact"
              title={
                <>
                  Let&rsquo;s start a <em className="italic text-accent">conversation</em>.
                </>
              }
              description="Open to AI/ML Engineer and Full-Stack Developer internships, collaborations, and entry-level opportunities."
              className="mb-10"
            />

            <div className="divide-y divide-cream/15 border-t border-cream/15">
              {/* Email */}
              <div className="py-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block truncate text-base sm:text-lg text-cream hover:text-accent transition-colors"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 flex items-center gap-1.5 border border-cream/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/85 hover:border-accent hover:text-accent transition-colors focus-ring"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* GitHub */}
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group py-5 flex items-center justify-between gap-4 hover:text-accent transition-colors focus-ring"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    GitHub
                  </p>
                  <p className="mt-1 text-base sm:text-lg flex items-center gap-2 text-cream group-hover:text-accent transition-colors">
                    <Github size={16} />
                    <span>{profile.githubUser}</span>
                  </p>
                </div>
                <ArrowUpRight size={18} className="text-steel group-hover:text-accent transition-colors" />
              </a>

              {/* LinkedIn */}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group py-5 flex items-center justify-between gap-4 hover:text-accent transition-colors focus-ring"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    LinkedIn
                  </p>
                  <p className="mt-1 text-base sm:text-lg flex items-center gap-2 text-cream group-hover:text-accent transition-colors">
                    <Linkedin size={16} />
                    <span>Subrahmanyam Bhattaram</span>
                  </p>
                </div>
                <ArrowUpRight size={18} className="text-steel group-hover:text-accent transition-colors" />
              </a>

              {/* Resume quick link */}
              <div className="py-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    Curriculum Vitae
                  </p>
                  <button
                    onClick={onOpenResume}
                    className="mt-1 editorial-link text-base sm:text-lg text-cream hover:text-accent transition-colors focus-ring"
                  >
                    Preview or Download Resume
                  </button>
                </div>
                <Mail size={16} className="text-steel" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-navy-deep border border-cream/15 p-7 sm:p-10 lg:p-12"
            aria-label="Contact Form"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-8">
              Send a Message
            </p>

            <div className="space-y-8">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-steel mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="w-full bg-transparent border-b border-cream/25 py-3 text-base text-cream placeholder:text-steel/45 focus:border-accent focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-steel mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="w-full bg-transparent border-b border-cream/25 py-3 text-base text-cream placeholder:text-steel/45 focus:border-accent focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-steel mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="w-full resize-none bg-transparent border-b border-cream/25 py-3 text-base text-cream placeholder:text-steel/45 focus:border-accent focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-3 bg-accent px-8 py-4 font-mono text-xs uppercase tracking-[0.18em] text-cream font-bold transition-colors hover:bg-accent-hover focus-ring"
                >
                  <span>Send Message</span>
                  <Send size={14} />
                </button>

                {notice && (
                  <p className="font-mono text-xs text-accent" role="status">
                    {notice}
                  </p>
                )}
              </div>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
