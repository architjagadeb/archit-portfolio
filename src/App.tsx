import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import ProjectPage from './components/ProjectPage'
import CredentialsSection from './components/CredentialsSection'
import ContactSection from './components/ContactSection'
import AskArchitModal from './components/AskArchitModal'
import FloatingChatButton from './components/FloatingChatButton'
import CustomCursor from './components/CustomCursor'
import { PROJECTS } from './data/projects'
import { useSmoothScroll } from './hooks/useSmoothScroll'

type ThemeMode = 'dark' | 'light'

// Renamed when light became the default, so an old automatic 'dark' is not reused.
const THEME_KEY = 'site-theme'

const slug = window.location.pathname.match(/^\/work\/([^/]+)\/?$/)?.[1]
const project = PROJECTS.find((p) => p.slug === slug)

function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(THEME_KEY) as ThemeMode | null
      if (saved === 'dark' || saved === 'light') return saved
    }
    return 'light'
  })

  const [isChatOpen, setIsChatOpen] = useState(false)
  const [hasChatButtonInView, setHasChatButtonInView] = useState(true)
  useSmoothScroll(isChatOpen)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  // The hero and Contact have their own chat buttons, so the floating one hides there.
  useEffect(() => {
    const inView = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target)
        else inView.delete(entry.target)
      }
      setHasChatButtonInView(inView.size > 0)
    })
    for (const id of ['hero', 'contact']) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  // The page is still empty when the browser tries to scroll, so finish the job here:
  // go to the section in a link like /#work, or back to where the visitor left off.
  useEffect(() => {
    const key = `scroll:${window.location.pathname}`
    const savePosition = () => sessionStorage.setItem(key, String(window.scrollY))
    window.addEventListener('pagehide', savePosition)

    const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    const id = window.location.hash.slice(1)
    if (entry && entry.type !== 'navigate') {
      window.scrollTo({ top: Number(sessionStorage.getItem(key)), behavior: 'instant' })
    } else if (id) {
      const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
      jump()
      document.fonts.ready.then(jump)
    }
    return () => window.removeEventListener('pagehide', savePosition)
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  if (project) {
    return (
      <div id="top" className="min-h-screen w-full max-w-full overflow-x-clip bg-canvas text-ink transition-colors duration-200">
        <Header theme={theme} onToggleTheme={toggleTheme} isProjectPage />
        <ProjectPage project={project} />
      </div>
    )
  }

  return (
    <div id="top" className="min-h-screen w-full max-w-full overflow-x-clip bg-canvas text-ink transition-colors duration-200">
      {/* Desktop Custom Cursor (Disabled on mobile/touch/reduced-motion) */}
      <CustomCursor />

      {/* Slim Editorial Header */}
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Sections (with pt-16 offset for fixed navbar) */}
      <main className="pt-16">
        <HeroSection onOpenChat={() => setIsChatOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CredentialsSection />
      </main>

      {/* Editorial Footer */}
      <ContactSection onOpenChat={() => setIsChatOpen(true)} />

      {/* Persistent Floating Chatbot Entry Point */}
      <FloatingChatButton
        isOpen={isChatOpen || hasChatButtonInView}
        onClick={() => setIsChatOpen(true)}
      />

      {/* Ask Archit Chatbot Drawer (FastAPI + Groq backed) */}
      <AskArchitModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </div>
  )
}

export default App
