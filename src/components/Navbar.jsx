import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../data/portfolioData'

export default function Navbar({ onOpenResume }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = nav.map((n) => n.href.slice(1))
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-navy/95 backdrop-blur-md border-b border-cream/10 py-3.5'
          : 'bg-navy/75 backdrop-blur-sm border-b border-cream/[0.06] py-5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Personal Editorial Monogram Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus-ring"
          aria-label={`${profile.name} — Home`}
        >
          <span className="flex h-9 w-9 items-center justify-center border border-accent/80 font-serif text-base font-bold text-cream transition-colors duration-200 group-hover:bg-accent group-hover:text-navy">
            {profile.monogram}
          </span>
          <span className="hidden sm:block font-mono text-[11px] uppercase tracking-[0.2em] text-cream/90 group-hover:text-accent transition-colors">
            Subrahmanyam
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          <ul className="flex items-center gap-7 lg:gap-9">
            {nav.map((item) => {
              const id = item.href.slice(1)
              const isActive = activeSection === id
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`editorial-link font-mono text-xs uppercase tracking-[0.18em] transition-colors focus-ring ${
                      isActive ? 'text-accent' : 'text-cream/80 hover:text-cream'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <button
            onClick={onOpenResume}
            className="border border-cream/30 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream transition-all duration-200 hover:border-accent hover:bg-accent hover:text-cream focus-ring"
          >
            Resume
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center border border-cream/25 text-cream md:hidden focus-ring transition-colors hover:border-accent hover:text-accent"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-cream/10 bg-navy-deep md:hidden"
          >
            <ul className="flex flex-col divide-y divide-cream/10 px-6 py-4">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-serif text-2xl text-cream hover:text-accent transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-accent">↗</span>
                  </a>
                </li>
              ))}
              <li className="pt-5 pb-2">
                <button
                  onClick={() => {
                    setOpen(false)
                    onOpenResume()
                  }}
                  className="w-full bg-accent py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-cream hover:bg-accent-hover transition-colors"
                >
                  View / Download Resume
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
