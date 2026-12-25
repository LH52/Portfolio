import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import Plane from './Plane'
import './Nav.css'

const items = ['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact']

export default function Nav({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const left = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  const list = (
    <ul>
      {items.map((item) => {
        const id = item.toLowerCase()
        return (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>
              {item}
            </a>
          </li>
        )
      })}
    </ul>
  )

  return (
    <header className="nav">
      <div className="nav-row">
        <a className="nav-name" href="#home" onClick={() => setOpen(false)}>Louay Helou</a>
        <nav className="nav-links" aria-label="Main">{list}</nav>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div className="nav-progress" aria-hidden="true">
        <motion.div className="nav-trail" style={{ scaleX: scrollYProgress }} />
        <motion.div className="nav-plane" style={{ left }}>
          <Plane />
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="nav-sheet"
            aria-label="Main"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
          >
            {list}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
