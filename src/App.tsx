import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Sky from './components/Sky'
import Nav from './components/Nav'
import StatusBar from './components/StatusBar'
import CommandPalette from './components/CommandPalette'
import { useActiveSection } from './hooks/useActiveSection'
import type { Industry } from './data/industries'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Education from './sections/Education'
import Contact from './sections/Contact'

export default function App() {
  const [industry, setIndustry] = useState<Industry>('aerospace')
  const [searching, setSearching] = useState(false)
  const active = useActiveSection()
  const openSearch = useCallback(() => setSearching(true), [])
  const closeSearch = useCallback(() => setSearching(false), [])

  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearching((open) => !open)
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#about">Skip to content</a>
      <Sky />
      <Nav active={active} />
      <main>
        <Hero industry={industry} onIndustry={setIndustry} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <StatusBar active={active} onSearch={openSearch} />
      {searching && <CommandPalette onClose={closeSearch} onIndustry={setIndustry} />}
    </MotionConfig>
  )
}
