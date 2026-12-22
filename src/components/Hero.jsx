import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolioData'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero({ onOpenResume }) {
  return (
    <section
      id="home"
      className="relative bg-navy navy-grid text-cream pt-32 sm:pt-36 lg:pt-40 pb-14 sm:pb-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top editorial meta strip */}
        <motion.div
          {...fadeUp(0)}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-cream/15 pb-5 mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-cream/85">
              AI Engineer &amp; Full-Stack Developer
            </span>
          </div>
          <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-steel">
            {profile.availability} · Nellore, IN
          </span>
        </motion.div>

        {/* Main 12-col editorial hero layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.h1
              {...fadeUp(0.08)}
              className="font-serif text-[2.75rem] sm:text-6xl md:text-7xl xl:text-[5.25rem] font-semibold tracking-editorial leading-[1.03] text-cream"
            >
              Building <em className="font-serif italic text-accent font-medium">Intelligent</em> Experiences Through Technology.
            </motion.h1>

            <motion.p
              {...fadeUp(0.18)}
              className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-steel font-light"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...fadeUp(0.28)}
              className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-3 bg-accent px-7 py-4 font-mono text-xs uppercase tracking-[0.18em] text-cream font-bold transition-colors duration-200 hover:bg-accent-hover focus-ring"
              >
                <span>Explore Projects</span>
                <ArrowDownRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href={profile.resumeUrl}
                download="Subrahmanyam_Bhattaram_Resume.pdf"
                onClick={(e) => {
                  // Allow both preview and download if user prefers; native download works directly
                }}
                className="group inline-flex items-center justify-center gap-3 border border-cream/35 px-7 py-4 font-mono text-xs uppercase tracking-[0.18em] text-cream transition-all duration-200 hover:border-cream hover:bg-cream hover:text-navy focus-ring"
              >
                <Download size={15} />
                <span>Download Resume</span>
              </a>

              <button
                onClick={onOpenResume}
                className="editorial-link self-center sm:self-auto px-2 py-2 font-mono text-xs uppercase tracking-[0.18em] text-steel hover:text-cream transition-colors focus-ring"
              >
                Preview CV ↗
              </button>
            </motion.div>
          </div>

          {/* Right column: Editorial portrait plate */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 max-w-sm lg:max-w-none w-full mx-auto lg:mx-0"
          >
            <figure className="border border-cream/15 bg-navy-deep p-3">
              <div className="aspect-[4/5] w-full overflow-hidden bg-navy-soft">
                <img
                  src={profile.photo}
                  alt={profile.fullName}
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex items-center justify-between pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                <span>{profile.name}</span>
                <span className="text-accent">B.Tech ’27</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Bottom editorial index & social bar */}
        <motion.div
          {...fadeUp(0.38)}
          className="mt-16 sm:mt-20 pt-6 border-t border-cream/15 flex flex-wrap items-center justify-between gap-6"
        >
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-cream/80 hover:text-accent transition-colors focus-ring"
            >
              <Github size={14} />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-cream/80 hover:text-accent transition-colors focus-ring"
            >
              <Linkedin size={14} />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-cream/80 hover:text-accent transition-colors focus-ring"
            >
              <Mail size={14} />
              <span className="hidden sm:inline">{profile.email}</span>
              <span className="sm:hidden">Email</span>
            </a>
          </div>

          <a
            href="#about"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel hover:text-cream transition-colors focus-ring"
          >
            Scroll to explore ↓
          </a>
        </motion.div>
      </div>
    </section>
  )
}
