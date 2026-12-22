import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-cream paper-grain text-navy py-24 sm:py-32 border-y border-navy/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          number="03"
          eyebrow="Capabilities"
          title="Technical Skills"
          description="Core languages, machine learning frameworks, generative AI tooling, and web technologies I work with."
          tone="light"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-navy/15">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`py-10 ${
                idx < skillGroups.length - 1
                  ? 'border-b md:border-b-0 md:border-r border-navy/15 md:pr-8 lg:pr-10'
                  : ''
              } ${idx > 0 ? 'md:pl-8 lg:pl-10' : ''}`}
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
                {group.number}
              </span>
              <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-navy">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">
                {group.description}
              </p>

              <ul className="mt-8 divide-y divide-navy/10">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="py-3 flex items-center justify-between text-sm sm:text-base font-medium text-navy/90 transition-colors hover:text-accent"
                  >
                    <span>{item}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-accent/60" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
