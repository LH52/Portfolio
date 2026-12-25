import { Color, CylinderGeometry, Group, Mesh, MeshStandardMaterial, SphereGeometry, Vector3 } from 'three'
import type { Model } from './types'

// Teaching: a binary tree being searched level by level, the way it is
// taught in class. Power is how fast the search runs.
export function createTree(): Model {
  const group = new Group()
  const levels = 4
  const sphere = new SphereGeometry(0.2, 40, 40)
  const off = new Color('#c9cdf2')
  const on = new Color('#ffcc70')
  const positions: Vector3[] = []
  const nodes: Mesh<SphereGeometry, MeshStandardMaterial>[] = []
  const edges: Mesh<CylinderGeometry, MeshStandardMaterial>[] = []

  for (let level = 0; level < levels; level++) {
    const count = 2 ** level
    for (let i = 0; i < count; i++) {
      const spread = 3.7
      const x = ((i + 0.5) / count - 0.5) * spread
      const at = new Vector3(x, 1.55 - level * 1.02, Math.sin(i * 2.1 + level) * 0.28 * level * 0.6)
      const node = new Mesh(sphere, new MeshStandardMaterial({ color: off, metalness: 0.85, roughness: 0.16, emissive: '#ff9a3c', emissiveIntensity: 0 }))
      node.position.copy(at)
      positions.push(at)
      nodes.push(node)
      group.add(node)
      if (level === 0) continue
      const parent = positions[Math.floor((positions.length - 2) / 2)]
      const direction = at.clone().sub(parent)
      const edge = new Mesh(new CylinderGeometry(0.035, 0.035, direction.length(), 10), new MeshStandardMaterial({ color: '#8d8fe0', metalness: 0.6, roughness: 0.3 }))
      edge.position.copy(parent).addScaledVector(direction, 0.5)
      edge.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), direction.normalize())
      edges.push(edge)
      group.add(edge)
    }
  }

  group.scale.setScalar(0.84)
  let step = 0
  let time = 0
  return {
    group,
    tilt: [0.04, -0.3],
    update(dt, power) {
      time += dt
      step = (step + dt * (0.8 + power * 9)) % (nodes.length + 3)
      nodes.forEach((node, i) => {
        const visited = step > i
        const heat = visited ? Math.max(0.25, 1 - (step - i) * 0.3) : 0
        const m = node.material
        m.color.copy(off).lerp(on, visited ? 1 : 0)
        m.emissiveIntensity += (heat * 0.9 - m.emissiveIntensity) * Math.min(1, dt * 12)
        const size = 1 + (visited ? Math.max(0, 0.55 - (step - i) * 0.55) : 0) + (i === 0 ? 0.25 : 0)
        node.scale.setScalar(size)
        if (i > 0) edges[i - 1].material.color.set(visited ? '#ffcc70' : '#8d8fe0')
      })
      group.rotation.y = Math.sin(time * 0.4) * 0.28
    },
  }
}
