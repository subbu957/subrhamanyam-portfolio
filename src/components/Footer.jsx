import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { nav, profile } from '../data/portfolioData'

export default function Footer({ onOpenResume }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-navy-deep border-t border-cream/15 text-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-cream/10">
          <div>
            <a
              href="#home"
              className="font-serif text-2xl font-semibold text-cream hover:text-accent transition-colors"
            >
              {profile.name}
            </a>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
              {profile.role} · Class of 2027
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-6 sm:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="editorial-link font-mono text-[11px] uppercase tracking-[0.18em] text-steel hover:text-cream transition-colors focus-ring"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={onOpenResume}
                className="editorial-link font-mono text-[11px] uppercase tracking-[0.18em] text-accent hover:text-cream transition-colors focus-ring"
              >
                Resume
              </button>
            </li>
          </ul>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-steel">
            © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-steel hover:text-accent transition-colors focus-ring"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-steel hover:text-accent transition-colors focus-ring"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-steel hover:text-accent transition-colors focus-ring"
            >
              <Mail size={16} />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 flex h-9 w-9 items-center justify-center border border-cream/20 text-cream hover:border-accent hover:bg-accent transition-colors focus-ring"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
