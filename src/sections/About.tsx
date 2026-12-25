import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import portrait from '../assets/louay.webp'
import './About.css'

export default function About() {
  const [shade, setShade] = useState(false)
  const pane = useRef<HTMLButtonElement>(null)
  // The shade opens the first time the window scrolls into view.
  const seen = useInView(pane, { amount: 0.6, once: true })

  return (
    <section id="about" className="section about">
      <div className="about-window">
        <button
          ref={pane}
          type="button"
          className="window"
          aria-pressed={shade}
          aria-label={shade ? 'Raise the window shade' : 'Lower the window shade'}
          onClick={() => setShade(!shade)}
        >
          <span className="window-frame"><span className="window-view">
            <span className="cloud cloud-a" />
            <span className="cloud cloud-b" />
            <span className="cloud cloud-c" />
            <img src={portrait} alt="Louay Helou" width="680" height="908" />
            <motion.span
              className="window-shade"
              initial={{ y: '0%' }}
              animate={{ y: seen && !shade ? '-94%' : '0%' }}
              transition={{ duration: 0.9, ease: [0.3, 0, 0.2, 1] }}
            />
          </span></span>
        </button>
      </div>

      <div className="about-text">
        <h2>I automate the work nobody wants to do twice</h2>
        <p>
          I'm a developer in Montreal. I have worked for an aircraft engine maker, a lighting store, a
          game studio and a university, and built an app for barbershops. The industries change, but the job is usually the
          same: find the slow, manual part and build something that does it for people.
        </p>
        <p>
          Right now I do that at Pratt &amp; Whitney Canada, where I automate how my team extracts its data
          and builds its workflows.
        </p>
        <p>
          I have studied computer science at Concordia since 2023, and I start my master's there in January.
          Outside of work, I enter hackathons, build electronics with ESP32 boards, run a small home
          lab and play a lot of games.
        </p>
        <p>I speak English, French and Arabic fluently, and I'm a beginner in Spanish.</p>
      </div>
    </section>
  )
}
