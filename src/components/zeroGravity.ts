// A tiny physics loop: discs that drift, bump into each other, and can be
// picked up and thrown. In "sorted" mode, springs pull them into place.
export type Target = { x: number; y: number }

type Body = { x: number; y: number; vx: number; vy: number; phase: number }

export function createZeroGravity(host: HTMLElement, elements: HTMLElement[], still: boolean) {
  let width = host.clientWidth
  let height = host.clientHeight
  let radius = elements[0].offsetWidth / 2
  let targets: Target[] | null = null
  let running = false
  let frame = 0
  let last = 0
  let time = 0
  let held = -1
  let hand = { x: 0, y: 0, vx: 0, vy: 0, at: 0 }

  // Start on a loose grid so nothing overlaps.
  const cols = Math.max(1, Math.round(Math.sqrt((elements.length * width) / height)))
  const rows = Math.ceil(elements.length / cols)
  const bodies: Body[] = elements.map((_, i) => ({
    x: ((i % cols) + 0.5) * (width / cols),
    y: (Math.floor(i / cols) + 0.5) * (height / rows),
    vx: Math.cos(i * 2.4) * 40,
    vy: Math.sin(i * 2.4) * 40,
    phase: i * 1.7,
  }))

  const paint = () => {
    bodies.forEach((b, i) => {
      elements[i].style.transform = `translate(${b.x - radius}px, ${b.y - radius}px)`
    })
  }

  const step = (dt: number) => {
    time += dt
    bodies.forEach((b, i) => {
      if (i === held) {
        b.x = hand.x
        b.y = hand.y
        return
      }
      if (targets) {
        const t = targets[i]
        b.vx += ((t.x - b.x) * 60 - b.vx * 13) * dt
        b.vy += ((t.y - b.y) * 60 - b.vy * 13) * dt
      } else {
        // A slow current keeps things moving once a throw has worn off.
        b.vx += Math.cos(time * 0.3 + b.phase) * 14 * dt
        b.vy += Math.sin(time * 0.37 + b.phase * 1.3) * 14 * dt
        const speed = Math.hypot(b.vx, b.vy)
        const drag = speed > 45 ? 1.1 : 0.12
        b.vx -= b.vx * drag * dt
        b.vy -= b.vy * drag * dt
      }
      b.x += b.vx * dt
      b.y += b.vy * dt
      if (targets) return
      if (b.x < radius) { b.x = radius; b.vx = Math.abs(b.vx) * 0.85 }
      if (b.x > width - radius) { b.x = width - radius; b.vx = -Math.abs(b.vx) * 0.85 }
      if (b.y < radius) { b.y = radius; b.vy = Math.abs(b.vy) * 0.85 }
      if (b.y > height - radius) { b.y = height - radius; b.vy = -Math.abs(b.vy) * 0.85 }
    })
    if (targets) return

    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i]
        const b = bodies[j]
        const dx = b.x - a.x
        const dy = b.y - a.y
        const gap = Math.hypot(dx, dy) || 0.01
        const overlap = radius * 2 + 2 - gap
        if (overlap <= 0) continue
        const nx = dx / gap
        const ny = dy / gap
        const shareA = i === held ? 0 : j === held ? 1 : 0.5
        a.x -= nx * overlap * shareA
        a.y -= ny * overlap * shareA
        b.x += nx * overlap * (1 - shareA)
        b.y += ny * overlap * (1 - shareA)
        const push = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny
        if (push <= 0) continue
        const force = push * 0.95
        if (i !== held) { a.vx -= nx * force; a.vy -= ny * force }
        if (j !== held) { b.vx += nx * force; b.vy += ny * force }
      }
    }
  }

  const loop = (now: number) => {
    const dt = Math.min(0.032, (now - last) / 1000)
    last = now
    step(dt / 2)
    step(dt / 2)
    paint()
    frame = requestAnimationFrame(loop)
  }

  const settle = () => {
    if (!still || !targets) return
    targets.forEach((t, i) => Object.assign(bodies[i], t))
    paint()
  }

  const local = (e: PointerEvent) => {
    const box = host.getBoundingClientRect()
    return {
      x: Math.min(width - radius, Math.max(radius, e.clientX - box.left)),
      y: Math.min(height - radius, Math.max(radius, e.clientY - box.top)),
    }
  }

  paint()

  return {
    setTargets(next: Target[] | null) {
      targets = next
      settle()
    },
    resize() {
      width = host.clientWidth
      height = host.clientHeight
      radius = elements[0].offsetWidth / 2
      bodies.forEach((b) => {
        b.x = Math.min(width - radius, Math.max(radius, b.x))
        b.y = Math.min(height - radius, Math.max(radius, b.y))
      })
      paint()
    },
    grab(index: number, e: PointerEvent) {
      if (targets || still) return
      held = index
      hand = { ...local(e), vx: 0, vy: 0, at: e.timeStamp }
    },
    drag(e: PointerEvent) {
      if (held < 0) return
      const next = local(e)
      const dt = Math.max(1, e.timeStamp - hand.at) / 1000
      const blend = 0.5
      hand = {
        ...next,
        vx: hand.vx * blend + ((next.x - hand.x) / dt) * (1 - blend),
        vy: hand.vy * blend + ((next.y - hand.y) / dt) * (1 - blend),
        at: e.timeStamp,
      }
    },
    release(e: PointerEvent) {
      if (held < 0) return
      const resting = e.timeStamp - hand.at > 90
      const limit = (v: number) => (resting ? 0 : Math.max(-1400, Math.min(1400, v)))
      bodies[held].vx = limit(hand.vx)
      bodies[held].vy = limit(hand.vy)
      held = -1
    },
    setRunning(next: boolean) {
      if (still || next === running) return
      running = next
      cancelAnimationFrame(frame)
      if (running) {
        last = performance.now()
        frame = requestAnimationFrame(loop)
      }
    },
    dispose() {
      cancelAnimationFrame(frame)
    },
  }
}

export type ZeroGravity = ReturnType<typeof createZeroGravity>
