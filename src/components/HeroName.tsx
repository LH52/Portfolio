import { Fragment, useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useMedia'
import type { Industry } from '../data/industries'
import './HeroName.css'

const lines = ['Louay', 'Helou']
const letterCount = lines.join('').length

type Props = { industry: Industry; power: number }

// Your name reacts to the slider in a way that fits each industry:
//   aerospace  stretches wider and heavier with thrust (CSS)
//   lighting   goes from switched off to glowing (CSS)
//   games      letters jump like characters, higher and faster with energy
//   education  a search visits one letter at a time, faster with speed
//   grooming   barber pole stripes run through the letters
export default function HeroName({ industry, power }: Props) {
  const heading = useRef<HTMLHeadingElement>(null)
  const latest = useRef(power)
  const still = useReducedMotion()

  useEffect(() => {
    latest.current = power
  }, [power])

  useEffect(() => {
    const element = heading.current
    const moving = industry === 'games' || industry === 'education' || industry === 'grooming'
    if (!element || !moving || still) return
    const letters = [...element.querySelectorAll<HTMLElement>('.letter')]
    let frame = 0
    let last = performance.now()
    let phase = 0
    let height = latest.current

    const draw = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000))
      last = now
      const speed = latest.current

      if (industry === 'games') {
        phase += dt * (2.5 + speed * 6)
        height += (speed - height) * Math.min(1, dt * 6)
        letters.forEach((letter, i) => {
          const jump = Math.max(0, Math.sin(phase - i * 0.65))
          const tilt = Math.cos(phase - i * 0.65) * height * 5
          letter.style.transform = `translateY(${-jump * height * 0.3}em) rotate(${jump ? tilt : 0}deg)`
        })
      } else if (industry === 'education') {
        // Same pace as the search running through the 3D tree.
        phase = (phase + dt * (0.8 + speed * 9)) % (letterCount + 3)
        letters.forEach((letter, i) => {
          letter.dataset.search = phase < i ? 'waiting' : phase < i + 1 ? 'current' : 'visited'
        })
      } else {
        phase = (phase + dt * speed * 1.6) % 1
        element.style.setProperty('--stripe', phase.toFixed(4))
      }
      frame = requestAnimationFrame(draw)
    }

    // Nothing to animate while the name is off screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      last = performance.now()
      frame = requestAnimationFrame(draw)
    })
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.style.removeProperty('--stripe')
      letters.forEach((letter) => {
        letter.style.transform = ''
        delete letter.dataset.search
      })
    }
  }, [industry, still])

  return (
    <h1 ref={heading} className={`hero-name name-${industry}`} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {[...line].map((letter, j) => (
            <span key={j} className="letter" aria-hidden="true">{letter}</span>
          ))}
        </Fragment>
      ))}
    </h1>
  )
}