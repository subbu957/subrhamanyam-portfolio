import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { projects } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-navy navy-grid text-cream py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 sm:mb-20">
          <SectionHeading
            number="02"
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Practical work spanning AI automation agents, medical image classification, and responsive web development."
            className="mb-0"
          />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-steel shrink-0">
            {String(projects.length).padStart(2, '0')} Projects
          </span>
        </div>

        {/* Alternating editorial showcase cards */}
        <div className="space-y-16 sm:space-y-24">
          {projects.map((project, idx) => {
            const reversed = idx % 2 === 1
            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-cream/15 pt-10 sm:pt-12"
              >
                {/* Large Project Visual */}
                <div
                  className={`lg:col-span-7 overflow-hidden border border-cream/15 bg-navy-deep ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                {/* Editorial Details */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em]">
                      <span className="text-accent font-bold">
                        Project {project.index}
                      </span>
                      <span className="text-steel">{project.year}</span>
                    </div>

                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
                      {project.category}
                    </p>

                    <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-editorial leading-[1.12] text-cream group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>

                    {project.subtitle && (
                      <p className="mt-2 font-serif italic text-lg text-cream/80">
                        {project.subtitle}
                      </p>
                    )}

                    <p className="mt-5 text-base leading-relaxed text-steel">
                      {project.description}
                    </p>

                    {/* Stack tags */}
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="border border-cream/15 px-3 py-1 font-mono text-[11px] text-cream/80"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Working Links */}
                  <div className="mt-8 pt-6 border-t border-cream/10 flex flex-wrap items-center gap-6">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cream font-bold transition-colors hover:bg-accent-hover focus-ring"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/85 hover:text-accent transition-colors focus-ring"
                    >
                      <Github size={14} />
                      <span>View on GitHub</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
