import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useMedia'
import type { Industry } from '../data/industries'
import type { Stage } from '../scene/stage'

export default function Scene({ industry, power }: { industry: Industry; power: number }) {
  const host = useRef<HTMLDivElement>(null)
  const stage = useRef<Stage | null>(null)
  const latest = useRef({ industry, power })
  const still = useReducedMotion()

  useEffect(() => {
    latest.current = { industry, power }
    stage.current?.setPower(power)
    stage.current?.show(industry)
  }, [industry, power])

  useEffect(() => {
    const element = host.current
    if (!element) return
    let cancelled = false
    let visible = true

    // Only animate while the scene is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      stage.current?.setRunning(visible)
    })
    const point = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      stage.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
    }

    // Three.js is large, so it loads after the text is already readable.
    import('../scene/stage')
      .then(({ createStage }) => {
        if (cancelled) return
        stage.current = createStage(element, still)
        stage.current.setPower(latest.current.power)
        stage.current.show(latest.current.industry)
        stage.current.setRunning(visible)
        element.classList.add('is-ready')
      })
      .catch(() => {
        // No WebGL on this device. The page still works without the scene.
      })

    observer.observe(element)
    window.addEventListener('pointermove', point)
    return () => {
      cancelled = true
      observer.disconnect()
      window.removeEventListener('pointermove', point)
      stage.current?.dispose()
      stage.current = null
      element.classList.remove('is-ready')
    }
  }, [still])

  return <div ref={host} className="hero-scene" aria-hidden="true" />
}
