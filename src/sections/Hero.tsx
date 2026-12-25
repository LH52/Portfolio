import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import Code from '../components/Code'
import HeroName from '../components/HeroName'
import Scene from '../components/Scene'
import TypedRole from '../components/TypedRole'
import { roles } from '../data/content'
import { industries, type Industry } from '../data/industries'
import './Hero.css'

type Props = { industry: Industry; onIndustry: (industry: Industry) => void }

export default function Hero({ industry, onIndustry }: Props) {
  const [power, setPower] = useState(30)
  const tabs = useRef<HTMLDivElement>(null)
  const index = industries.findIndex((i) => i.id === industry)
  const file = industries[index]

  const moveTab = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (index + step + industries.length) % industries.length
    onIndustry(industries[next].id)
    tabs.current?.querySelectorAll('button')[next].focus()
  }

  const style = { '--power': power / 100, '--accent': `var(--${industry})` } as CSSProperties

  return (
    <section id="home" className="hero" style={style}>
      <Scene industry={industry} power={power / 100} />

      <div className="hero-text">
        <HeroName industry={industry} power={power / 100} />
        <p className="hero-role">I am a <TypedRole words={roles} /></p>
        <div className="hero-actions">
          <a className="button button-solid" href="#projects">Try my projects</a>
          <a className="button" href="#contact">Contact me</a>
        </div>
      </div>

      <div className="editor">
        <div className="editor-tabs" role="tablist" aria-label="Industries I have worked in" ref={tabs} onKeyDown={moveTab}>
          {industries.map((i) => (
            <button
              key={i.id}
              type="button"
              role="tab"
              id={`tab-${i.id}`}
              aria-selected={i.id === industry}
              aria-controls="editor-file"
              tabIndex={i.id === industry ? 0 : -1}
              onClick={(e) => {
                onIndustry(i.id)
                e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
              }}
            >
              {i.tab}
            </button>
          ))}
        </div>
        <div className="editor-file" id="editor-file" role="tabpanel" aria-labelledby={`tab-${industry}`}>
          <pre><Code text={`// ${file.where}\n${file.code} = ${(power / 100).toFixed(2)}`} /></pre>
          <input
            type="range"
            min="0"
            max="100"
            value={power}
            aria-label={file.control}
            aria-valuetext={`${power}%`}
            onChange={(e) => setPower(Number(e.target.value))}
          />
        </div>
      </div>
    </section>
  )
}