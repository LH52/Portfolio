import {
  CylinderGeometry, DoubleSide, Group, LatheGeometry, Mesh, MeshStandardMaterial, RepeatWrapping, SphereGeometry,
  SRGBColorSpace, CanvasTexture, Vector2,
} from 'three'
import type { Model } from './types'

function stripes() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#fdf6f4'
  ctx.fillRect(0, 0, 512, 512)
  // Slanted by exactly one tile, so the pattern has no seam.
  const band = (offset: number, width: number, color: string) => {
    ctx.fillStyle = color
    for (const shift of [-512, 0, 512]) {
      ctx.beginPath()
      ctx.moveTo(0, offset + shift)
      ctx.lineTo(512, offset + shift - 512)
      ctx.lineTo(512, offset + shift - 512 + width)
      ctx.lineTo(0, offset + shift + width)
      ctx.fill()
    }
  }
  band(40, 118, '#e2436b')
  band(296, 118, '#3a35b0')
  const texture = new CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.repeat.set(1, 1.15)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

// Grooming: a barber pole. Power is how fast it turns.
export function createBarberPole(): Model {
  const group = new Group()
  const texture = stripes()
  const pole = new Mesh(new CylinderGeometry(0.62, 0.62, 2.5, 96, 1, true), new MeshStandardMaterial({ map: texture, metalness: 0.05, roughness: 0.12 }))
  group.add(pole)
  const glass = new Mesh(
    new CylinderGeometry(0.72, 0.72, 2.5, 96, 1, true),
    new MeshStandardMaterial({ color: '#ffffff', metalness: 0.4, roughness: 0.03, transparent: true, opacity: 0.16, depthWrite: false }),
  )
  group.add(glass)

  const chrome = new MeshStandardMaterial({ color: '#f2f3fa', metalness: 1, roughness: 0.1, side: DoubleSide })
  const cap = [[0, 0.62], [0.2, 0.6], [0.34, 0.5], [0.4, 0.36], [0.62, 0.3], [0.8, 0.22], [0.84, 0.12], [0.8, 0.02], [0.72, 0]]
  for (const side of [1, -1]) {
    const mesh = new Mesh(new LatheGeometry(cap.map(([r, y]) => new Vector2(r, y)), 96), chrome)
    mesh.position.y = side * 1.25
    mesh.scale.y = side
    group.add(mesh)
    const ball = new Mesh(new SphereGeometry(side > 0 ? 0.3 : 0.17, 40, 40), chrome)
    ball.position.y = side * (side > 0 ? 2.08 : 1.96)
    group.add(ball)
  }
  group.rotation.z = -0.14
  group.scale.setScalar(0.8)

  return {
    group,
    tilt: [0.08, -0.3],
    update(dt, power) {
      texture.offset.y -= dt * (0.08 + power * 1.5)
    },
  }
}
