import { useRef } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import './StatusBar.css'

const files: Record<string, string> = {
  home: 'index.ts',
  about: 'about.md',
  experience: 'git log',
  projects: 'projects/',
  skills: 'skills.json',
  education: 'education.md',
  contact: 'contact.http',
}
const mac = /Mac|iPhone|iPad/.test(navigator.userAgent)

export default function StatusBar({ active, onSearch }: { active: string; onSearch: () => void }) {
  const altitude = useRef<HTMLSpanElement>(null)
  const { scrollYProgress } = useScroll()

  // Written straight to the page so scrolling doesn't re-render anything.
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (altitude.current) altitude.current.textContent = (Math.round((p * 41000) / 100) * 100).toLocaleString('en-CA')
  })

  return (
    <footer className="status">
      <span className="status-branch">
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M4 5.500v5M12 5.500c0 3-8 1.500-8 5M4 5.500a1.750 1.750 0 1 0 0-3.500 1.750 1.750 0 0 0 0 3.500Zm8 0A1.750 1.750 0 1 0 12 2a1.750 1.750 0 0 0 0 3.500ZM4 14a1.750 1.750 0 1 0 0-3.500A1.750 1.750 0 0 0 4 14Z" />
        </svg>
        main
      </span>
      <span>{files[active]}</span>
      <span className="status-altitude" aria-hidden="true">Alt <span ref={altitude}>0</span> ft</span>
      <button type="button" onClick={onSearch}>
        Go to<kbd>{mac ? '⌘K' : 'Ctrl K'}</kbd>
      </button>
    </footer>
  )
}
