import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ResumeModal from './components/ResumeModal'

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false)

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-navy text-cream selection:bg-accent selection:text-cream">
      {/* Accessible skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-cream"
      >
        Skip to main content
      </a>

      <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

      <main id="main-content">
        <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Contact onOpenResume={() => setIsResumeModalOpen(true)} />
      </main>

      <Footer onOpenResume={() => setIsResumeModalOpen(true)} />

      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  )
}
