import { motion } from 'framer-motion'

export default function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  tone = 'dark',
  className = '',
}) {
  const isLight = tone === 'light'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 sm:mb-16 ${className}`}
    >
      <div className="flex items-center gap-3 mb-5">
        <span className="h-[1px] w-8 bg-accent" aria-hidden="true" />
        <span
          className={`font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] ${
            isLight ? 'text-navy/70' : 'text-steel'
          }`}
        >
          {number ? `${number} — ` : ''}
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-editorial leading-[1.06] ${
          isLight ? 'text-navy' : 'text-cream'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-2xl text-base sm:text-lg leading-relaxed ${
            isLight ? 'text-navy/75' : 'text-steel'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}
