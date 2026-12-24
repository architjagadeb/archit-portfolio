import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import CredentialsSection from './components/CredentialsSection'
import ContactSection from './components/ContactSection'
import AskArchitModal from './components/AskArchitModal'
import FloatingChatButton from './components/FloatingChatButton'
import CustomCursor from './components/CustomCursor'
import { useSmoothScroll } from './hooks/useSmoothScroll'

type ThemeMode = 'dark' | 'light'

// Renamed when light became the default, so an old automatic 'dark' is not reused.
const THEME_KEY = 'site-theme'

function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(THEME_KEY) as ThemeMode | null
      if (saved === 'dark' || saved === 'light') return saved
    }
    return 'light'
  })

  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isHeroInView, setIsHeroInView] = useState(true)
  useSmoothScroll(isChatOpen)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  // The hero has its own chat button, so the floating one waits until it scrolls away.
  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) =>
      setIsHeroInView(entry.isIntersecting)
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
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
      <ContactSection />

      {/* Persistent Floating Chatbot Entry Point */}
      <FloatingChatButton
        isOpen={isChatOpen || isHeroInView}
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
