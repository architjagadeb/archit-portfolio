import { useEffect, useState } from 'react'
import { Sun, Moon, Menu, X } from 'lucide-react'

interface HeaderProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  /** Project pages show a link back instead of the section menu. */
  isProjectPage?: boolean
}

const RESUME_URL =
  'https://drive.google.com/file/d/1hiaurPUV9jTuqtkydW433p6KH7dF9Jv4/view?usp=sharing'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Toolbox', href: '#toolbox' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
]

export default function Header({ theme, onToggleTheme, isProjectPage = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b-2 bg-canvas transition-colors duration-200 ${
        scrolled || mobileMenuOpen ? 'border-edge' : 'border-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-[62px] flex items-center justify-between">
        <a
          href={isProjectPage ? '/' : '#top'}
          aria-label={isProjectPage ? 'Home' : 'Back to top'}
          className="w-11 h-11 rounded-lg border-2 border-edge bg-pop text-on-pop font-heading font-bold flex items-center justify-center"
        >
          AJ
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          {isProjectPage && (
            <a
              href="/#work"
              aria-label="All projects"
              className="px-2 sm:px-3 py-2.5 text-[15px] font-medium text-ink-muted hover:text-ink transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span className="hidden sm:inline">&nbsp; All projects</span>
            </a>
          )}

          <nav className={`${isProjectPage ? 'hidden' : 'hidden lg:flex'} items-center mr-2 text-[15px] font-medium text-ink-muted`}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 xl:px-3.5 py-2.5 rounded-lg hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="w-10 h-10 rounded-full border-2 border-edge bg-surface text-ink flex items-center justify-center hover:bg-surface-hover transition-colors"
          >
            {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hard-edge [--lift:2px] inline-flex items-center h-10 px-4 rounded-full bg-surface text-ink text-[15px] font-medium"
          >
            Résumé<span className="hidden sm:inline">&nbsp;PDF ↓</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className={`${isProjectPage ? 'hidden' : 'flex lg:hidden'} w-10 h-10 rounded-lg border-2 border-edge bg-surface text-ink items-center justify-center`}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="lg:hidden border-t-2 border-edge bg-canvas px-5 sm:px-8 py-3 flex flex-col text-lg font-medium text-ink">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
