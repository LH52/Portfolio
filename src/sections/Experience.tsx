import { useRef, type CSSProperties } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import Plane from '../components/Plane'
import { jobs } from '../data/content'
import './Experience.css'

export default function Experience() {
  const route = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: route, offset: ['start 55%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })
  const top = useTransform(progress, [0, 1], ['0%', '100%'])

  return (
    <section id="experience" className="section">
      <h2>Experience</h2>

      <div className="route" ref={route}>
        <div className="route-line" aria-hidden="true">
          <motion.div className="route-flown" style={{ scaleY: progress }} />
          <motion.div className="route-plane" style={{ top }}><Plane /></motion.div>
        </div>

        <ol>
        {jobs.map((job) => (
          <li key={job.company} className={job.current ? 'stop stop-current' : 'stop'} style={{ '--accent': `var(--${job.industry})` } as CSSProperties}>
            <span className="stop-branch" aria-hidden="true" />
            <div className="stop-side">
              <div className="stop-logo">
                <img src={job.logo} alt={`${job.company} logo`} />
              </div>
              <p className="stop-dates">{job.dates}</p>
              <p className="stop-place">{job.location}</p>
              <p className="stop-ref mono">{job.branch}</p>
            </div>
            <div className="stop-main">
              <h3>{job.role}</h3>
              <p className="stop-company">{job.company}</p>
              <ul className="stop-points">
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <ul className="tags" aria-label="Skills used">
                {job.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
          </li>
        ))}
        </ol>
      </div>
    </section>
  )
}
