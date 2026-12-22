import { motion } from 'framer-motion'
import { profile } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section
      id="about"
      className="bg-cream paper-grain text-navy py-24 sm:py-32 border-y border-navy/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Heading */}
          <div className="lg:col-span-5">
            <SectionHeading
              number="01"
              eyebrow="About"
              title={
                <>
                  Curiosity grounded in <em className="italic text-accent">engineering</em>.
                </>
              }
              tone="light"
              className="mb-0"
            />
          </div>

          {/* Right Column: Narrative + Hairline Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="space-y-6 text-base sm:text-lg leading-[1.8] text-navy/85">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Clean hairline key-value index (no fake stats!) */}
            <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 border-t border-navy/15">
              {profile.focusAreas.map((item) => (
                <div
                  key={item.label}
                  className="py-5 sm:pr-6 border-b border-navy/15"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-navy/55">
                    {item.label}
                  </dt>
                  <dd className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-navy">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-navy/55">
                Languages:
              </span>
              {profile.languages.map((lang) => (
                <span key={lang} className="text-sm font-medium text-navy/80">
                  {lang}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
