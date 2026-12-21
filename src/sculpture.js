import * as THREE from 'three'

const { sin, cos, PI, pow, abs, sign } = Math
const TAU = PI * 2
const V = THREE.Vector3
const curve = [
  (t) => new V(1.28 * sin(t) + 2.08 * sin(2 * t), 1.28 * cos(t) - 2.08 * cos(2 * t), -1.28 * sin(3 * t)),
  (t) => new V(2.84 * cos(t), 1.68 * sin(2 * t), 1.28 * sin(t)),
  (t) => new V(2.2 * cos(t), 2.2 * sin(t), 1.26 * sin(3 * t)),
]

// Sweep a rounded rectangular metal band along each closed curve.
function makeBand(id, compact) {
  const length = compact ? 256 : 400
  const sides = compact ? 64 : 96
  const at = curve[id],
    vertices = [],
    indices = [],
    uv = []
  const rounded = (x) => sign(x) * pow(abs(x), 0.52)
  const up = new V(0, 0, 1)
  for (let i = 0; i < length; i++) {
    const t = (i / length) * TAU
    const c = at(t)
    const tangent = at(t + 0.001)
      .sub(at(t - 0.001))
      .normalize()
    const roll = [0.58 * cos(3 * t + 0.9) + 0.12, 0.82 * cos(2 * t) + 0.26, t * 2][id]
    const a = up.clone().cross(tangent).normalize().applyAxisAngle(tangent, roll)
    const b = tangent.clone().cross(a)
    for (let j = 0; j < sides; j++) {
      const s = (j / sides) * TAU
      const x = rounded(cos(s)) * [0.76, 0.83, 1][id]
      const y = rounded(sin(s)) * [0.59, 0.6, 0.46][id]
      const p = c.clone().addScaledVector(a, x).addScaledVector(b, y)
      vertices.push(...p.toArray())
      uv.push(sin(s), cos(s))
      const k = i * sides + j,
        l = i * sides + ((j + 1) % sides)
      indices.push(
        k,
        l,
        (k + sides) % (length * sides),
        l,
        (l + sides) % (length * sides),
        (k + sides) % (length * sides),
      )
    }
  }
  const g = new THREE.BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.computeVertexNormals()

  // Estimate contact shadows from the solid angle of the other loops.
  const samples = Array.from({ length: 88 }, (_, i) => at((i / 88) * TAU))
  const shadows = [],
    n = new V(),
    p = new V(),
    d = new V()
  for (let i = 0; i < vertices.length / 3; i++) {
    p.fromBufferAttribute(g.attributes.position, i)
    n.fromBufferAttribute(g.attributes.normal, i)
    let occ = 0
    for (const sample of samples) {
      d.subVectors(sample, p)
      const dist2 = d.lengthSq()
      occ += Math.max(0, d.dot(n)) / (dist2 * dist2 + 0.01)
    }
    shadows.push(0.08 + 0.92 * Math.exp(-occ * 0.86))
  }
  g.setAttribute('light', new THREE.Float32BufferAttribute(shadows, 1))
  if (id !== 0) g.center()
  return g
}

// A pair of machined rings with a luminous central channel.
function makeRing(radius, width, depth, material) {
  const w = width / 2,
    d = depth / 2
  const section = [
    [-w, -d * 0.73],
    [-w * 0.77, -d],
    [w * 0.78, -d],
    [w, -d * 0.68],
    [w, -d * 0.19],
    [w * 0.9, -d * 0.12],
    [w * 0.9, d * 0.12],
    [w, d * 0.19],
    [w, d * 0.72],
    [w * 0.78, d],
    [w * 0.46, d],
    [w * 0.36, d * 0.9],
    [w * 0.28, d * 0.9],
    [w * 0.18, d],
    [-w * 0.72, d],
    [-w, d * 0.7],
    [-w, -d * 0.73],
  ]
  const path = section.map(([dr, z]) => new THREE.Vector2(radius + dr, z))
  const geo = new THREE.LatheGeometry(path, 240)
  geo.rotateX(PI / 2)
  return new THREE.Mesh(geo, material)
}

function makeSignature() {
  const group = new THREE.Group()
  const j = new THREE.Shape()
  j.moveTo(15, 3)
    .lineTo(44, 3)
    .lineTo(34, 30)
    .quadraticCurveTo(29, 43, 16, 43)
    .lineTo(0, 43)
    .lineTo(4, 33)
    .lineTo(16, 33)
    .quadraticCurveTo(22, 33, 24, 27)
    .lineTo(29, 13)
    .lineTo(11, 13)
    .closePath()
  const g = new THREE.Shape()
  g.moveTo(77, 13)
    .lineTo(59, 13)
    .quadraticCurveTo(52, 13, 50, 19)
    .lineTo(47, 27)
    .quadraticCurveTo(45, 33, 52, 33)
    .lineTo(62, 33)
    .lineTo(64, 27)
    .lineTo(54, 27)
    .lineTo(57, 19)
    .lineTo(78, 19)
    .lineTo(69, 43)
    .lineTo(49, 43)
    .quadraticCurveTo(31, 43, 37, 26)
    .lineTo(40, 18)
    .quadraticCurveTo(45, 3, 60, 3)
    .lineTo(80, 3)
    .closePath()
  const letters = new THREE.ExtrudeGeometry([j, g], {
    depth: 10,
    bevelEnabled: true,
    bevelSegments: 7,
    bevelSize: 1.15,
    bevelThickness: 1.55,
    curveSegments: 18,
  })
  letters.center()
  letters.rotateX(PI)
  letters.scale(0.068, 0.076, 0.105)
  const logo = new THREE.Mesh(letters, materialFor(1))
  const outside = makeRing(4.02, 0.43, 0.66, materialFor(2))
  const inside = makeRing(3.55, 0.25, 0.44, materialFor(3))
  group.add(outside, inside, logo)
  return {
    group,
    update(time, spin) {
      logo.rotation.set(-0.13 + 0.1 * sin(time * 0.51), -0.23 + 0.11 * sin(time * 0.53), 0.055)
      outside.rotation.set(
        0.5 + 0.24 * sin(time * 0.51) + spin,
        0.44 + 0.22 * sin(time * 0.37),
        time * 0.045,
      )
      inside.rotation.set(
        -0.44 + 0.23 * sin(time * 0.3),
        0.72 + 0.24 * sin(time * 0.45) - spin,
        -time * 0.065,
      )
      for (const obj of [logo, outside, inside]) obj.material.uniforms.clock.value = time
    },
  }
}

function materialFor(mode) {
  return new THREE.ShaderMaterial({ ...metal, uniforms: { kind: { value: mode }, clock: { value: 0 } } })
}

const metal = {
  vertexShader: `
    attribute float light;
    varying vec3 vN, vEye;
    varying vec2 vUV;
    varying float ao;
    varying vec3 localPos;
    uniform int kind;
    uniform float clock;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*p;
      vN=normalMatrix*normal; vEye=-p.xyz;
      vUV=uv; ao=kind==0?light:1.; localPos=position;
    }
  `,
  fragmentShader: `
    varying vec3 vN,vEye;
    varying vec2 vUV;
    varying float ao;
    varying vec3 localPos;
    uniform int kind;
    uniform float clock;
    float panel(float x, float w, float blur) {
      return 1.-smoothstep(w-blur,w+blur,abs(x));
    }
    float noise(vec2 p){
      vec3 q=fract(vec3(p.xyx)*.1031);
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    vec3 studio(vec3 r) {
      float x = r.x, y = r.y, z = r.z;
      float h = y + .24*x - .13*z;
      float v = x - .42*y + .16*z;
      float k = z + .37*y + .4*x;
      vec3 blue = vec3(.012,.23,1.);
      float luminance = .035+.065*(y*.5+.5);
      luminance += panel(h-.51,.27,.16)*(.33-.24*x);
      luminance += panel(h-.67,.082,.057)*(.75-.36*z);
      luminance += panel(h-.89,.018,.018)*.54;
      luminance += panel(v+.79,.097,.1)*(.82+.72*y);
      luminance += panel(k+.62,.16,.125)*(.49-.42*y);
      luminance += panel(k+.46,.025,.022)*.41;
      luminance += panel(h+.5,.15,.15)*(.21+.2*z);
      luminance += panel(v-.75,.15,.12)*(.32+.23*z);
      luminance += panel(v-.62,.018,.02)*.49;
      luminance *= 1.-.83*panel(k-.39,.14,.09);
      vec3 col=vec3(.90,.95,1.)*luminance;
      col+=blue*panel(h+.85,.075,.071)*(.64+.51*x);
      col+=blue*panel(v+.4,.047,.05)*smoothstep(.0,.5,-z);
      col+=vec3(.13,.45,1.)*panel(h+.92,.018,.019);
      col+=blue*panel(v-1.,.095,.09)*.75;
      return col;
    }
    void main() {
      vec3 n=normalize(vN), eye=normalize(vEye);
      float edge = 1.-max(dot(eye,n),0.);
      vec3 r=reflect(-eye,n);
      vec3 c=studio(r);
      if(kind==0){
      float u=abs(vUV.y);
      float seam=panel(u-.83,.018,.009);
      float trim=panel(u-.89,.005,.006);
      c*=1.-.82*seam-.64*trim;
      c+=vec3(.68,.82,1.)*panel(u-.805,.005,.006)*.59;
      c+=vec3(.03,.3,1.)*panel(u-.829,.007,.006)*smoothstep(-.6,.8,r.x);
      } else if(kind==1) {
        float a=localPos.x*.105+localPos.y*.35+.05*sin(clock*.67);
        float face=smoothstep(.655,.686,abs(localPos.z));
        float sheen=.70+.32*sin(a*5.)+.16*panel(a+.33,.12,.14);
        vec3 silver=mix(vec3(.73,.82,.97),vec3(1.),.5+.5*sin(2.6*a))*sheen;
        c=mix(c,silver,face*.94);
        c+=vec3(.015,.23,1.)*panel(localPos.z,.045,.035);
        c+=vec3(.15,.3,.7)*panel(localPos.z+.09,.009,.009);
      } else {
        float a=atan(localPos.x,localPos.y);
        float radius=length(localPos.xy);
        float u=radius-(kind==2?4.02:3.55);
        float ticks=abs(fract(a*28.64789+.5)-.5);
        float marks=abs(fract(a*2.864789+.5)-.5);
        vec3 led=vec3(.035,.38,1.25);
        float side=panel(localPos.z,.049,.024);
        float strip=panel(u-.064,.012,.012);
        c*=kind==2?.82:.75;
        c+=led*(side+strip*.6)*(.8+.28*sin(4.*a+clock*.72));
        if(kind==2 && abs(localPos.z)>.25 && u<.025){
          float tick=panel(ticks,.051,.045)*panel(u+.061,.046,.01);
          c=mix(c,vec3(.025,.033,.055),tick);
          c+=vec3(.53,.76,1.)*panel(marks,.011,.008);
        }
        c+=led*panel(marks,.012,.009)*side;
      }
      c+=vec3(.6,.75,1.)*pow(edge,4.);
      c=pow(c, vec3(1.22))*ao;
      c+=vec3(.02,.15,.54)*pow(edge,2.)*(1.-ao);
      c+=.037*(noise(gl_FragCoord.xy)-.5)*(.25+min(1.,c.b));
      gl_FragColor=vec4(c,1.);
    }
  `,
}

export function createSculpture(canvas, context, slow) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 100)
  const compact = slow || matchMedia('(max-width: 760px)').matches
  const geometries = []
  const signature = makeSignature()
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), materialFor(0))
  scene.add(mesh, signature.group)
  const angles = [
    [-0.09, -0.4, -0.34],
    [-0.27, 0.24, 0.57],
    [0.7, -0.22, -0.45],
  ]
  function resize() {
    const size = canvas.clientWidth
    renderer.setPixelRatio(Math.min(devicePixelRatio, compact ? 2 : 1.7, (slow ? 680 : 1280) / size))
    renderer.setSize(size, size, false)
  }
  resize()
  let index = -1
  return {
    resize,
    render(id, x, y, z, zoom, distance, time = 0) {
      signature.group.visible = id === 0
      mesh.visible = id !== 0
      if (id === 0) {
        signature.group.rotation.set(x, y, z)
        signature.update(time, distance)
      } else {
        id--
        if (id !== index) {
          mesh.geometry = geometries[id] ??= makeBand(id, compact)
          index = id
        }
        const base = angles[id]
        mesh.rotation.set(base[0] + x, base[1] + y, base[2] + z)
        zoom *= id === 0 ? 0.96 : 1.1
      }
      camera.position.z = 17 + distance * 3
      camera.zoom = zoom
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    },
  }
}
