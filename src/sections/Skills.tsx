import { useEffect, useMemo, useRef, useState } from 'react'
import { groups, skills } from '../data/skills'
import { createZeroGravity, type ZeroGravity } from '../components/zeroGravity'
import { useMedia, useReducedMotion } from '../hooks/useMedia'
import './Skills.css'

const HEADING = 46
const GROUP_GAP = 22

// Where every disc and heading goes when the skills are sorted.
function arrange(width: number, size: number) {
  const gap = 10
  const cols = Math.max(1, Math.floor((width + gap) / (size + gap)))
  const targets = skills.map(() => ({ x: 0, y: 0 }))
  const headings: number[] = []
  let y = 0
  for (const group of groups) {
    headings.push(y)
    y += HEADING
    const members = skills.flatMap((s, i) => (s.group === group ? [i] : []))
    members.forEach((index, n) => {
      targets[index] = {
        x: (n % cols) * (size + gap) + size / 2,
        y: y + Math.floor(n / cols) * (size + gap) + size / 2,
      }
    })
    y += Math.ceil(members.length / cols) * (size + gap) - gap + GROUP_GAP
  }
  return { targets, headings, height: y - GROUP_GAP }
}

export default function Skills() {
  const still = useReducedMotion()
  const phone = useMedia('(max-width: 800px)')
  const size = phone ? 72 : 96
  const [wantsSorted, setSorted] = useState(false)
  const sorted = wantsSorted || still
  const [picked, setPicked] = useState(8)
  const [width, setWidth] = useState(0)
  const field = useRef<HTMLUListElement>(null)
  const world = useRef<ZeroGravity | null>(null)
  const layout = useMemo(() => arrange(width || 320, size), [width, size])

  useEffect(() => {
    const host = field.current
    if (!host) return
    const discs = [...host.querySelectorAll<HTMLElement>('.disc')]
    const physics = createZeroGravity(host, discs, still)
    world.current = physics

    const sizes = new ResizeObserver(() => {
      setWidth(host.clientWidth)
      physics.resize()
    })
    const visible = new IntersectionObserver(([entry]) => physics.setRunning(entry.isIntersecting))
    sizes.observe(host)
    visible.observe(host)

    const move = (e: PointerEvent) => physics.drag(e)
    const drop = (e: PointerEvent) => physics.release(e)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', drop)
    window.addEventListener('pointercancel', drop)
    return () => {
      sizes.disconnect()
      visible.disconnect()
      physics.dispose()
      world.current = null
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', drop)
      window.removeEventListener('pointercancel', drop)
    }
  }, [still])

  useEffect(() => {
    world.current?.setTargets(sorted ? layout.targets : null)
  }, [sorted, layout, still])

  const skill = skills[picked]

  return (
    <section id="skills" className="section">
      <div className="skills-head">
        <h2>Skills in zero gravity</h2>
        {!still && (
          <button className="button" type="button" onClick={() => setSorted(!wantsSorted)}>
            {wantsSorted ? 'Let them float' : 'Sort them'}
          </button>
        )}
      </div>

      <div className="skill-detail" aria-live="polite">
        <img src={skill.icon} alt="" width="40" height="40" />
        <p><strong>{skill.name}</strong> {skill.used}</p>
      </div>
      <p className="skills-hint">
        {sorted ? 'Pick a skill to see where I used it.' : 'Pick a skill to see where I used it, or throw one.'}
      </p>

      <div className="skill-space">
        {groups.map((group, i) => (
          <p key={group} className="skill-group" aria-hidden="true" style={{ top: layout.headings[i], opacity: sorted ? 1 : 0 }}>
            {group}
          </p>
        ))}
        <ul ref={field} className={sorted ? 'skill-field' : 'skill-field is-floating'} style={{ height: layout.height }}>
          {skills.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                className="disc"
                aria-pressed={i === picked}
                onClick={() => setPicked(i)}
                onPointerDown={(e) => {
                  if (e.pointerType === 'mouse' && e.button !== 0) return
                  world.current?.grab(i, e.nativeEvent)
                }}
              >
                <img src={s.icon} alt="" draggable="false" />
                <span>{s.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
