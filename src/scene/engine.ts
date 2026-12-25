import {
  BufferAttribute, BufferGeometry, CatmullRomCurve3, CustomBlending, CylinderGeometry, DoubleSide,
  Group, InstancedMesh, LatheGeometry, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, OneFactor, PlaneGeometry, RingGeometry, ShaderMaterial, TubeGeometry, Vector2, Vector3,
  SrcAlphaFactor, ZeroFactor,
} from 'three'
import type { Model } from './types'

const BLADES = 20
const HUB = 0.3
const TIP = 1.5

// One wide-chord fan blade: twisted from hub to tip, swept, and slightly curved.
function bladeGeometry() {
  const rows = 26
  const cols = 10
  const points: number[] = []
  const index: number[] = []
  for (let i = 0; i <= rows; i++) {
    const t = i / rows
    const radius = HUB * 0.8 + (TIP - HUB * 0.8) * t
    const stagger = 0.45 + 0.75 * Math.pow(t, 0.8)
    const chord = 0.36 + 0.3 * Math.sin(t * 2.5) - 0.1 * t
    const sweep = 0.16 * Math.sin(t * Math.PI * 1.15) - 0.16 * t * t
    for (let j = 0; j <= cols; j++) {
      const s = j / cols - 0.5
      const along = s * chord + sweep
      const camber = 0.07 * (1 - 4 * s * s) * (1 - 0.6 * t)
      const x = along * Math.sin(stagger) + camber * Math.cos(stagger)
      const z = along * Math.cos(stagger) - camber * Math.sin(stagger)
      // Wrap the blade around the axis so the tip follows the casing.
      const angle = x / Math.max(radius, 0.55)
      points.push(Math.sin(angle) * radius, Math.cos(angle) * radius, z)
      if (i < rows && j < cols) {
        const a = i * (cols + 1) + j
        const b = a + cols + 1
        index.push(a, b, a + 1, b, b + 1, a + 1)
      }
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(points), 3))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return geometry
}

function streaks(count: number) {
  const position = new Float32Array(count * 6)
  const seeds = Array.from({ length: count }, () => ({
    angle: Math.random() * Math.PI * 2,
    radius: 0.25 + Math.random() * 1.2,
    offset: Math.random(),
  }))
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(position, 3))
  const material = new LineBasicMaterial({
    color: '#dfe6ff', transparent: true, opacity: 0, depthWrite: false,
    blending: CustomBlending, blendSrc: SrcAlphaFactor, blendDst: OneFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor,
  })
  const lines = new LineSegments(geometry, material)
  lines.frustumCulled = false

  let travel = 0
  const place = (k: number, seed: (typeof seeds)[number], progress: number) => {
    // Air converges on the intake as it gets closer.
    const spread = 1 + 1.1 * (1 - progress) ** 2
    const swirl = seed.angle + (1 - progress) * 0.35
    position[k] = Math.cos(swirl) * seed.radius * spread
    position[k + 1] = Math.sin(swirl) * seed.radius * spread
    position[k + 2] = 3.6 * (1 - progress) + 0.1
  }
  const update = (dt: number, thrust: number) => {
    travel += dt * (0.12 + thrust * 1.7)
    const length = 0.02 + thrust * 0.16
    seeds.forEach((seed, i) => {
      const head = (seed.offset + travel) % 1
      place(i * 6, seed, head)
      place(i * 6 + 3, seed, Math.max(0, head - length))
    })
    geometry.attributes.position.needsUpdate = true
    material.opacity = 0.05 + thrust * 0.5
  }
  return { lines, update }
}

// Aerospace: a turbofan. Power is the throttle.
export function createEngine(small: boolean): Model {
  const engine = new Group()

  const titanium = new MeshStandardMaterial({
    color: '#c3c8d8', metalness: 1, roughness: 0.27, side: DoubleSide,
  })
  const dark = new MeshStandardMaterial({ color: '#15172f', metalness: 0.7, roughness: 0.55, side: DoubleSide })
  const chrome = new MeshStandardMaterial({ color: '#f2f3fa', metalness: 1, roughness: 0.09, side: DoubleSide })
  const paint = new MeshStandardMaterial({ color: '#3b3ba8', metalness: 0.35, roughness: 0.3, side: DoubleSide })

  // Polished intake lip, painted cowl, and the dark duct behind it.
  const lip = Array.from({ length: 33 }, (_, i) => {
    const a = (i / 32) * Math.PI
    return new Vector2(1.69 - Math.cos(a) * 0.15, 0.5 + Math.sin(a) * 0.24)
  })
  engine.add(new Mesh(new LatheGeometry(lip, 128).rotateX(Math.PI / 2), chrome))
  const cowl = [[1.84, 0.5], [1.93, 0.1], [1.97, -0.5], [1.95, -1.2], [1.85, -1.9]].map(([r, z]) => new Vector2(r, z))
  engine.add(new Mesh(new LatheGeometry(cowl, 128).rotateX(Math.PI / 2), paint))
  const duct = [[1.54, 0.5], [1.52, 0], [1.53, -0.5], [1.5, -1.4]].map(([r, z]) => new Vector2(r, z))
  engine.add(new Mesh(new LatheGeometry(duct, 96).rotateX(Math.PI / 2), dark))
  const back = new Mesh(new RingGeometry(0, 1.52, 64), new MeshBasicMaterial({ color: '#070820' }))
  back.position.z = -1
  engine.add(back)

  // Fixed vanes that show in the gaps between the blades.
  const vanes = new InstancedMesh(new PlaneGeometry(0.025, 1.2), dark, 40)
  const dummy = new Object3D()
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2
    dummy.position.set(Math.sin(a) * 0.9, Math.cos(a) * 0.9, -0.8)
    dummy.rotation.set(0, 0, -a)
    dummy.updateMatrix()
    vanes.setMatrixAt(i, dummy.matrix)
  }
  engine.add(vanes)

  const rotor = new Group()
  engine.add(rotor)
  const blades = new InstancedMesh(bladeGeometry(), titanium, BLADES)
  for (let i = 0; i < BLADES; i++) {
    dummy.position.set(0, 0, 0)
    dummy.rotation.set(0, 0, (i / BLADES) * Math.PI * 2)
    dummy.updateMatrix()
    blades.setMatrixAt(i, dummy.matrix)
  }
  rotor.add(blades)

  // Spinner with the white spiral that ground crews look for.
  const coneRadius = (t: number) => 0.4 * Math.pow(t, 0.72)
  const coneZ = (t: number) => 0.78 - t * 0.72
  const cone = Array.from({ length: 25 }, (_, i) => new Vector2(coneRadius(i / 24), coneZ(i / 24)))
  rotor.add(new Mesh(
    new LatheGeometry(cone, 64).rotateX(Math.PI / 2),
    new MeshStandardMaterial({ color: '#20224d', metalness: 0.75, roughness: 0.28, side: DoubleSide }),
  ))
  const hub = new Mesh(new CylinderGeometry(0.4, 0.4, 0.8, 48, 1, true), dark)
  hub.rotation.x = Math.PI / 2
  hub.position.z = -0.33
  rotor.add(hub)
  const spiral = new CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => {
    const t = 0.05 + (i / 39) * 0.75
    const a = (i / 39) * Math.PI * 2.4
    return new Vector3(Math.cos(a) * coneRadius(t), Math.sin(a) * coneRadius(t), coneZ(t))
  }))
  rotor.add(new Mesh(new TubeGeometry(spiral, 90, 0.02, 6), new MeshBasicMaterial({ color: '#ffffff' })))

  // At speed the blades melt into a disc, as they do to the eye.
  const blur = new Mesh(
    new RingGeometry(0.38, 1.5, 96, 1),
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { amount: { value: 0 } },
      vertexShader: 'varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: `uniform float amount; varying vec2 p;
        void main(){
          float r = length(p), a = atan(p.y, p.x);
          float sheen = pow(.5 + .5 * cos(a * 2. - 1.2), 3.) * .75 + pow(.5 + .5 * cos(a - 4.2), 6.) * .5;
          float rings = .96 + .03 * sin(r * 41.) + .02 * sin(r * 97.);
          vec3 c = mix(vec3(.2,.2,.48), vec3(.95,.86,.95), sheen) * rings;
          c = mix(c, vec3(1.,.72,.42), smoothstep(1.32,1.5,r) * .6);
          gl_FragColor = vec4(c, amount * .8);
        }`,
    }),
  )
  blur.position.z = 0.3
  engine.add(blur)

  const air = streaks(small ? 70 : 130)
  engine.add(air.lines)

  return {
    group: engine,
    tilt: [0.06, -0.42],
    update(dt, power) {
      rotor.rotation.z -= dt * (0.3 + 22 * power * power)
      const melt = Math.min(1, Math.max(0, (power - 0.45) / 0.4))
      titanium.opacity = 1 - melt * 0.7
      titanium.transparent = melt > 0
      titanium.depthWrite = melt < 0.5
      blur.visible = melt > 0
      blur.material.uniforms.amount.value = melt
      air.update(dt, power)
    },
  }
}
