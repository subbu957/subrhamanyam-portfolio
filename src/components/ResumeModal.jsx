import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Printer, X, FileText, Phone, Mail, MapPin } from 'lucide-react'
import { profile, education, certifications } from '../data/portfolioData'

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  const handlePrint = () => {
    const printWindow = window.open(profile.resumeHtmlUrl, '_blank')
    if (printWindow) {
      printWindow.focus()
      setTimeout(() => printWindow.print(), 500)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-deep/85 backdrop-blur-sm"
          />

          {/* Modal Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[92vh] flex flex-col border border-cream/20 bg-navy shadow-editorial-dark overflow-hidden"
          >
            {/* Toolbar */}
            <div className="flex items-center justify-between border-b border-cream/15 bg-navy-deep px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-accent" />
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-semibold text-cream leading-none">
                    Curriculum Vitae
                  </h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                    {profile.fullName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="hidden sm:inline-flex items-center gap-1.5 border border-cream/25 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream hover:border-accent hover:text-accent transition-colors focus-ring"
                >
                  <Printer size={13} />
                  <span>Print</span>
                </button>
                <a
                  href={profile.resumeUrl}
                  download="Subrahmanyam_Bhattaram_Resume.pdf"
                  className="inline-flex items-center gap-1.5 bg-accent px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream font-bold hover:bg-accent-hover transition-colors focus-ring"
                >
                  <Download size={13} />
                  <span>PDF</span>
                </a>
                <button
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="ml-1 flex h-8 w-8 items-center justify-center border border-cream/20 text-cream hover:border-accent hover:text-accent transition-colors focus-ring"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div className="flex-1 overflow-y-auto bg-white p-5 sm:p-10 text-slate-900">
              <div className="max-w-3xl mx-auto font-serif text-[13.5px] leading-relaxed">
                <div className="text-center border-b border-slate-300 pb-4 mb-5">
                  <h1 className="text-2xl sm:text-3xl font-bold text-navy font-serif">
                    {profile.fullName}
                  </h1>
                  <div className="mt-2 flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-slate-700 font-sans">
                    <span className="flex items-center gap-1">
                      <Phone size={12} /> {profile.phone}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Mail size={12} />
                      <a href={`mailto:${profile.email}`} className="hover:underline">
                        {profile.email}
                      </a>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} /> {profile.location}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap justify-center items-center gap-3 text-xs font-sans font-semibold text-accent">
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                      LinkedIn
                    </a>
                    <span className="text-slate-400">|</span>
                    <a href={profile.github} target="_blank" rel="noreferrer" className="hover:underline">
                      GitHub
                    </a>
                    <span className="text-slate-400">|</span>
                    <a href="https://b-tech-student-calculator.vercel.app" target="_blank" rel="noreferrer" className="hover:underline">
                      SGPA Calculator Live Demo
                    </a>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 font-sans italic">
                    Open to: AI/ML Engineer Internships and Entry-Level Roles
                  </p>
                </div>

                {/* Summary */}
                <section className="mb-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-navy border-b border-navy/60 pb-0.5 mb-1.5 font-sans">
                    Summary
                  </h2>
                  <p className="text-xs sm:text-sm text-justify text-slate-800">
                    B.Tech AI &amp; ML student (2023–2027) who builds models and ships working software. Worked on a multi-scale Vision Transformer with Neural Architecture Search for thyroid ultrasound classification, and has interned in Python development and machine learning. Works in Python, TensorFlow and Pandas, and deploys web front ends to Vercel.
                  </p>
                </section>

                {/* Education */}
                <section className="mb-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-navy border-b border-navy/60 pb-0.5 mb-1.5 font-sans">
                    Education
                  </h2>
                  <div className="space-y-2.5">
                    {education.map((edu) => (
                      <div key={edu.institution} className="text-xs sm:text-sm">
                        <div className="flex justify-between font-bold text-slate-900">
                          <span>{edu.institution}</span>
                          <span className="font-normal text-slate-700 text-xs">{edu.location}</span>
                        </div>
                        <div className="flex justify-between italic text-slate-800 text-xs">
                          <span>{edu.degree}</span>
                          <span className="font-sans not-italic text-slate-700">{edu.period}</span>
                        </div>
                        {edu.coursework && (
                          <p className="mt-1 text-xs text-slate-700">
                            • Relevant coursework: {edu.coursework}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Technical Skills */}
                <section className="mb-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-navy border-b border-navy/60 pb-0.5 mb-1.5 font-sans">
                    Technical Skills
                  </h2>
                  <div className="text-xs space-y-1">
                    <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1">
                      <span className="font-bold text-slate-900 font-sans">Languages:</span>
                      <span className="text-slate-800">Python, SQL, JavaScript, C#</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1">
                      <span className="font-bold text-slate-900 font-sans">AI/ML:</span>
                      <span className="text-slate-800">TensorFlow, NumPy, Pandas, Vision Transformers, Neural Architecture Search, Prompt Engineering (IBM certified)</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1">
                      <span className="font-bold text-slate-900 font-sans">Web &amp; Data:</span>
                      <span className="text-slate-800">HTML5, CSS3, Bootstrap, ASP.NET Core, MySQL, MongoDB Atlas, exploring React.js</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1">
                      <span className="font-bold text-slate-900 font-sans">Version Control:</span>
                      <span className="text-slate-800">Git, GitHub</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1">
                      <span className="font-bold text-slate-900 font-sans">Dev Tools:</span>
                      <span className="text-slate-800">VS Code, Jupyter Notebook, Chrome DevTools, Vercel</span>
                    </div>
                  </div>
                </section>

                {/* Experience */}
                <section className="mb-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-navy border-b border-navy/60 pb-0.5 mb-1.5 font-sans">
                    Experience
                  </h2>
                  <div className="space-y-1 text-xs sm:text-sm">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>Machine Learning Intern — Codeveda Technologies</span>
                      <span className="font-sans font-normal text-slate-700 text-xs"></span>
                    </div>
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>Python Developer Intern — Codec Technologies</span>
                      <span className="font-sans font-normal text-slate-700 text-xs">Summer 2025</span>
                    </div>
                  </div>
                </section>

                {/* Projects */}
                <section className="mb-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-navy border-b border-navy/60 pb-0.5 mb-1.5 font-sans">
                    Projects
                  </h2>
                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <div>
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>Multi-Scale ViT with NAS — Thyroid Cancer Diagnosis from Ultrasound</span>
                        <span className="font-sans font-normal text-slate-700 text-xs">Team of 3</span>
                      </div>
                      <ul className="mt-1 list-disc list-inside text-xs text-slate-800 text-justify">
                        <li>Classified thyroid nodules as benign or malignant from ultrasound images with a multi-scale Vision Transformer, using Neural Architecture Search to select the architecture.</li>
                      </ul>
                    </div>
                    <div>
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>Student SGPA/CGPA Calculator — Web Application</span>
                        <span className="font-sans font-normal text-slate-700 text-xs">2025</span>
                      </div>
                      <ul className="mt-1 list-disc list-inside text-xs text-slate-800 text-justify">
                        <li>Built and deployed on Vercel a responsive calculator in HTML5, CSS3 and JavaScript, with DOM event handling, flexbox layout and semantic HTML, tested in Chrome, Firefox and Edge.</li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Certifications */}
                <section className="mb-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-navy border-b border-navy/60 pb-0.5 mb-1.5 font-sans">
                    Certifications
                  </h2>
                  <div className="space-y-1 text-xs">
                    {certifications.map((c) => (
                      <div key={c.name} className="flex justify-between">
                        <span>
                          <strong className="text-slate-900">{c.name}</strong> — {c.issuer}
                        </span>
                        <span className="font-sans text-slate-700">{c.year}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Achievements */}
                <section className="mb-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-navy border-b border-navy/60 pb-0.5 mb-1.5 font-sans">
                    Achievements &amp; Activities
                  </h2>
                  <ul className="list-disc list-inside space-y-0.5 text-xs text-slate-800">
                    <li>Participated in Agentathon 2025 (GDG Hyderabad), a large agentic-AI hackathon</li>
                    <li>Published technical posts on LinkedIn about web and AI technologies</li>
                  </ul>
                </section>

                {/* Known Languages */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-navy border-b border-navy/60 pb-0.5 mb-1.5 font-sans">
                    Known Languages
                  </h2>
                  <p className="text-xs text-slate-800">Telugu, English (Fluent), Hindi</p>
                </section>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
