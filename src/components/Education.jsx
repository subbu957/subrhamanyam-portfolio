import { motion } from 'framer-motion'
import { education } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section
      id="education"
      className="bg-cream paper-grain text-navy py-24 sm:py-32 border-y border-navy/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          number="05"
          eyebrow="Academic Background"
          title="Education"
          tone="light"
        />

        <div className="border-t border-navy/15">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.institution}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-b border-navy/15 ${
                edu.primary ? 'py-10 sm:py-14' : 'py-7'
              }`}
            >
              <div className="md:col-span-3">
                <span
                  className={`font-mono text-xs uppercase tracking-[0.18em] ${
                    edu.primary ? 'text-accent font-bold' : 'text-navy/60'
                  }`}
                >
                  {edu.period}
                </span>
                <p className="mt-1 text-xs text-navy/60">{edu.location}</p>
              </div>

              <div className="md:col-span-9">
                <h3
                  className={`font-serif font-semibold text-navy ${
                    edu.primary ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'
                  }`}
                >
                  {edu.institution}
                </h3>
                <p
                  className={`mt-1.5 ${
                    edu.primary ? 'text-lg text-navy/85 font-medium' : 'text-sm sm:text-base text-navy/75'
                  }`}
                >
                  {edu.degree}
                </p>
                {edu.coursework && (
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-navy/65">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-navy/80 mr-2">
                      Relevant Coursework:
                    </span>
                    {edu.coursework}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
