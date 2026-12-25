import {
  ACESFilmicToneMapping, Group, LineSegments, Mesh, PerspectiveCamera, Scene, Texture, WebGLRenderer,
} from 'three'
import type { Industry } from '../data/industries'
import { createBarberPole } from './barberPole'
import { createEngine } from './engine'
import { environment } from './environment'
import { createGamepad } from './gamepad'
import { createLamp } from './lamp'
import { createTree } from './tree'
import type { Model } from './types'

const builders: Record<Industry, (small: boolean) => Model> = {
  aerospace: createEngine,
  lighting: createLamp,
  games: createGamepad,
  education: createTree,
  grooming: createBarberPole,
}

export type Stage = {
  show: (industry: Industry) => void
  setPower: (value: number) => void
  setPointer: (x: number, y: number) => void
  setRunning: (running: boolean) => void
  dispose: () => void
}

// Renders one model at a time and swaps between them. Each model is built the
// first time someone asks for it.
export function createStage(host: HTMLElement, still: boolean): Stage {
  const small = window.innerWidth < 800
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.75 : 2))
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  host.append(renderer.domElement)

  const scene = new Scene()
  scene.environment = environment(renderer)
  const camera = new PerspectiveCamera(30, 1, 0.1, 50)
  camera.position.z = 8.4
  const pivot = new Group()
  scene.add(pivot)

  const models: Partial<Record<Industry, Model>> = {}
  let current: Model | null = null
  let next: Model | null = null
  let grown = 0

  let target = 0.3
  let power = 0
  let running = false
  let frame = 0
  let last = 0
  const aim = { x: 0, y: 0 }
  const look = { x: 0, y: 0 }

  const swap = () => {
    if (current) pivot.remove(current.group)
    current = next
    next = null
    if (current) pivot.add(current.group)
  }

  const draw = (dt: number) => {
    // The old model shrinks and spins away, then the new one spins in.
    if (next) {
      grown = Math.max(0, grown - dt * 5)
      if (grown === 0 || !current) swap()
    } else if (grown < 1) {
      grown = Math.min(1, grown + dt * 2.2)
    }
    power += (target - power) * Math.min(1, dt * 2)
    look.x += (aim.x - look.x) * Math.min(1, dt * 4)
    look.y += (aim.y - look.y) * Math.min(1, dt * 4)
    if (current) {
      const eased = 1 - (1 - grown) ** 3
      pivot.scale.setScalar(Math.max(0.001, eased))
      pivot.rotation.set(current.tilt[0] + look.y * 0.16, current.tilt[1] + look.x * 0.22 + (1 - eased) * (next ? 1.6 : -1.6), 0)
      current.update(dt, power)
    }
    renderer.render(scene, camera)
  }

  const loop = (now: number) => {
    draw(Math.min(0.05, Math.max(0, (now - last) / 1000)))
    last = now
    frame = requestAnimationFrame(loop)
  }

  // With reduced motion there is no loop, so jump to the finished picture.
  const settle = () => {
    if (next) swap()
    grown = 1
    power = target
    draw(0)
  }

  const resize = () => {
    const width = host.clientWidth
    const height = host.clientHeight
    if (!width || !height) return
    renderer.setSize(width, height)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    if (still) settle()
    else if (!running) renderer.render(scene, camera)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)

  return {
    show(industry) {
      const model = (models[industry] ??= builders[industry](small))
      if (model === current) next = null
      else next = model
      if (still) settle()
    },
    setPower(value) {
      target = value
      if (still) settle()
    },
    setPointer(x, y) {
      aim.x = x
      aim.y = y
    },
    setRunning(value) {
      if (still || value === running) return
      running = value
      cancelAnimationFrame(frame)
      if (running) {
        last = performance.now()
        frame = requestAnimationFrame(loop)
      }
    },
    dispose() {
      cancelAnimationFrame(frame)
      observer.disconnect()
      for (const model of Object.values(models)) {
        model.group.traverse((o) => {
          if (!(o instanceof Mesh || o instanceof LineSegments)) return
          o.geometry.dispose()
          for (const material of [o.material].flat()) {
            if ('map' in material && material.map instanceof Texture) material.map.dispose()
            material.dispose()
          }
        })
      }
      scene.environment?.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    },
  }
}
