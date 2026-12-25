import {
  CatmullRomCurve3, Color, CustomBlending, CylinderGeometry, DoubleSide, OneFactor, ZeroFactor, Group, LatheGeometry, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, TubeGeometry, Vector2, Vector3,
} from 'three'
import type { Model } from './types'

function bulb(scale: number, cord: number) {
  const group = new Group()
  // The pivot is the ceiling, so the whole pendant can swing.
  const lamp = new Group()
  lamp.position.y = -cord
  lamp.scale.setScalar(scale)
  group.add(lamp)

  const cable = new Mesh(new CylinderGeometry(0.018, 0.018, cord, 8), new MeshStandardMaterial({ color: '#17183a', roughness: 0.8 }))
  cable.position.y = -cord / 2
  group.add(cable)

  const brass = new MeshStandardMaterial({ color: '#cfae7c', metalness: 0.9, roughness: 0.34, side: DoubleSide })
  const socket = [[0, 0.42], [0.1, 0.42], [0.13, 0.34], [0.25, 0.3], [0.27, 0.12], [0.24, 0.08], [0.27, 0.04], [0.24, 0], [0.26, -0.06], [0.22, -0.1]]
  lamp.add(new Mesh(new LatheGeometry(socket.map(([r, y]) => new Vector2(r, y)), 48), brass))

  const outline = new CatmullRomCurve3(
    [[0.22, -0.08], [0.26, -0.28], [0.5, -0.62], [0.68, -1], [0.62, -1.38], [0.34, -1.63], [0.001, -1.7]].map(([r, y]) => new Vector3(r, y, 0)),
  ).getPoints(40)
  const glass = new Mesh(
    new LatheGeometry(outline.map((p) => new Vector2(Math.max(0, p.x), p.y)), 64),
    new MeshStandardMaterial({ color: '#ffe7c4', metalness: 0.2, roughness: 0.04, transparent: true, opacity: 0.24, side: DoubleSide, depthWrite: false }),
  )
  glass.renderOrder = 2
  lamp.add(glass)

  const coil: Vector3[] = []
  for (let i = 0; i <= 120; i++) {
    const t = i / 120
    const zigzag = Math.abs(((t * 6) % 2) - 1)
    const a = t * Math.PI * 2
    coil.push(new Vector3(Math.cos(a) * 0.24, -0.5 - zigzag * 0.72, Math.sin(a) * 0.24))
  }
  const filament = new MeshBasicMaterial({ color: '#ffb347' })
  lamp.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(coil), 300, 0.016, 6), filament))
  const post = new Mesh(new CylinderGeometry(0.03, 0.05, 0.6, 12), brass)
  post.position.y = -0.35
  lamp.add(post)

  const glow = new Mesh(
    new PlaneGeometry(4.4, 4.4),
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      // Adds light without covering the sky behind the canvas.
      blending: CustomBlending,
      blendSrc: OneFactor,
      blendDst: OneFactor,
      blendSrcAlpha: ZeroFactor,
      blendDstAlpha: OneFactor,
      uniforms: { power: { value: 0 } },
      vertexShader: 'varying vec2 u; void main(){ u = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: `uniform float power; varying vec2 u;
        void main(){
          float d = length(u) * 2.;
          float a = pow(max(0., 1. - d), 2.6) * .85 + pow(max(0., 1. - d * 3.2), 2.) * .9;
          gl_FragColor = vec4(vec3(1., .62, .2) * a * power, 1.);
        }`,
    }),
  )
  glow.position.set(0, -0.95, 0.2)
  lamp.add(glow)
  return { group, filament, glow }
}

// Lighting: three pendant bulbs. Power is the dimmer.
export function createLamp(): Model {
  const group = new Group()
  const bulbs = [bulb(1.18, 1.75), bulb(0.74, 1.3), bulb(0.62, 2.95)]
  const places = [[0.1, 0.3], [-1.35, -0.5], [1.4, -0.3]]
  bulbs.forEach((b, i) => {
    b.group.position.set(places[i][0], 2.75, places[i][1])
    group.add(b.group)
  })
  const cold = new Color('#5b2a12')
  const hot = new Color('#fff0cf').multiplyScalar(3)
  let time = 0

  return {
    group,
    tilt: [0.02, -0.15],
    update(dt, power) {
      time += dt
      bulbs.forEach((b, i) => {
        b.group.rotation.z = Math.sin(time * 0.9 + i * 1.8) * 0.035
        b.group.rotation.x = Math.cos(time * 0.7 + i * 2.3) * 0.025
        const level = Math.pow(power, 0.8)
        b.filament.color.copy(cold).lerp(hot, level)
        b.glow.material.uniforms.power.value = level * 0.7
      })
    },
  }
}
