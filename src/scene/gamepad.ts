import { Color, Group, InstancedMesh, MeshStandardMaterial, Object3D } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { Model } from './types'

// One letter per cube: b body, d d-pad, s stick, and four buttons.
const pixels = [
  '...bbb.....bbb...',
  '..bbbbbbbbbbbbb..',
  '.bbbdbbbbbbb1bbb.',
  '.bbdddbbbbb4b2bb.',
  'bbbbdbbbbbbb3bbbb',
  'bbbbbbssbssbbbbbb',
  'bbbbbbssbssbbbbbb',
  'bbbbbb.....bbbbbb',
  'bbbbb.......bbbbb',
  '.bbb.........bbb.',
]
const colors: Record<string, string> = {
  b: '#1d1c63', d: '#ffffff', s: '#7a63ff', 1: '#ffab1a', 2: '#ff2f74', 3: '#12b5ff', 4: '#38d977',
}

// Games: a controller made of cubes. Power makes it break apart and dance.
export function createGamepad(): Model {
  const group = new Group()
  const size = 0.2
  const cubes = pixels.flatMap((row, y) =>
    [...row].flatMap((kind, x) =>
      kind === '.' ? [] : [0, 1].map((layer) => ({ x: (x - 8) * size, y: (4.5 - y) * size, layer, kind })),
    ),
  )
  const mesh = new InstancedMesh(
    new RoundedBoxGeometry(size * 0.94, size * 0.94, size * 0.94, 2, 0.025),
    new MeshStandardMaterial({ metalness: 0.1, roughness: 0.32, envMapIntensity: 0.8 }),
    cubes.length,
  )
  const base = cubes.map((c) => new Color(colors[c.kind]))
  const tint = new Color()
  base.forEach((c, i) => mesh.setColorAt(i, c))
  mesh.frustumCulled = false
  group.add(mesh)

  const dummy = new Object3D()
  const buttons = ['1', '2', '3', '4']
  let time = 0
  return {
    group,
    tilt: [-0.28, -0.42],
    update(dt, power) {
      time += dt * (0.7 + power * 3.2)
      const burst = Math.pow(power, 2) * 0.65
      const pressed = Math.floor(time * 1.6) % 4
      cubes.forEach((c, i) => {
        const wave = Math.sin(time * 1.7 - Math.hypot(c.x, c.y) * 2.4)
        const spread = 1 + burst * (0.35 + 0.2 * wave)
        const raised = c.kind !== 'b' && c.layer === 1 ? 0.1 : 0
        const isPressed = c.kind === buttons[pressed]
        dummy.position.set(
          c.x * spread,
          c.y * spread,
          (c.layer - 0.5) * size + raised - (isPressed ? 0.08 : 0) + wave * (0.02 + burst * 0.75) * (c.layer ? 1 : -0.4),
        )
        dummy.rotation.set(wave * burst * 0.9, burst * Math.sin(time + i) * 0.8, 0)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
        mesh.setColorAt(i, tint.copy(base[i]).multiplyScalar(isPressed ? 2.4 : 1))
      })
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      group.position.y = Math.sin(time * 0.6) * 0.05
    },
  }
}
