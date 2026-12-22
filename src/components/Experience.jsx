import { motion } from 'framer-motion'
import { experience, certifications, activities } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-navy navy-grid text-cream py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          number="04"
          eyebrow="Experience"
          title="Internships & Practical Work"
          description="Hands-on internships in Python development and machine learning alongside academic research."
        />

        {/* Editorial hairline rows */}
        <div className="border-t border-cream/15">
          {experience.map((item, idx) => (
            <motion.article
              key={item.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10 sm:py-12 border-b border-cream/15 items-start"
            >
              <div className="md:col-span-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
                  {item.index}
                </span>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-steel">
                  {item.period}
                </p>
              </div>

              <div className="md:col-span-5">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-cream">
                  {item.role}
                </h3>
                <p className="mt-1 font-serif italic text-lg text-cream/80">
                  {item.company}
                </p>
              </div>

              <div className="md:col-span-4">
                <p className="text-sm sm:text-base leading-relaxed text-steel">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-cream/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Supporting row: Certifications & Activities */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 pt-4">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-6">
              Certifications
            </h3>
            <ul className="divide-y divide-cream/10 border-t border-cream/10">
              {certifications.map((cert) => (
                <li key={cert.name} className="py-4 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-sm sm:text-base font-medium text-cream">{cert.name}</p>
                    <p className="text-xs text-steel mt-0.5">{cert.issuer}</p>
                  </div>
                  <span className="font-mono text-xs text-steel shrink-0">{cert.year}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-6">
              Activities
            </h3>
            <ul className="divide-y divide-cream/10 border-t border-cream/10">
              {activities.map((activity) => (
                <li key={activity} className="py-4 text-sm sm:text-base leading-relaxed text-cream/85">
                  {activity}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
