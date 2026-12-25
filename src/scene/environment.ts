import {
  BackSide, Color, DoubleSide, Mesh, MeshBasicMaterial, PlaneGeometry, PMREMGenerator, Scene, ShaderMaterial,
  SphereGeometry, type WebGLRenderer,
} from 'three'

// The metal reflects this: a small sunrise with a few bright studio panels.
export function environment(renderer: WebGLRenderer) {
  const scene = new Scene()
  const sky = new Mesh(
    new SphereGeometry(20, 32, 32),
    new ShaderMaterial({
      side: BackSide,
      vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: `varying vec3 p;
        void main(){
          float h = normalize(p).y;
          vec3 c = mix(vec3(1.6,.75,.2), vec3(.8,.14,.32), smoothstep(-.7,-.1,h));
          c = mix(c, vec3(.12,.1,.5), smoothstep(-.1,.35,h));
          c = mix(c, vec3(.03,.05,.25), smoothstep(.35,1.,h));
          gl_FragColor = vec4(c,1.);
        }`,
    }),
  )
  scene.add(sky)
  const panel = (x: number, y: number, z: number, w: number, h: number, color: string, power: number) => {
    const mesh = new Mesh(
      new PlaneGeometry(w, h),
      new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: DoubleSide }),
    )
    mesh.position.set(x, y, z)
    mesh.lookAt(0, 0, 0)
    scene.add(mesh)
  }
  panel(-7, 8, 7, 7, 5, '#ffffff', 9)
  panel(9, 1, 6, 2.5, 9, '#ff9ad0', 6)
  panel(-10, -3, 3, 2, 8, '#8fa8ff', 6)
  panel(2, -9, 6, 9, 3, '#ffcc70', 7)

  const generator = new PMREMGenerator(renderer)
  const texture = generator.fromScene(scene, 0.02).texture
  generator.dispose()
  return texture
}
