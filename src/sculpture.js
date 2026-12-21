import * as T from "three";

// A stack of brushed metal sheets. The long axis of every cross section turns
// continuously around the same curved spine, forming a single closed loop.
export function sculptureGeometry(n = 116, steps = 104) {
  const { sin, cos, PI } = Math;
  const p = [],
    ix = [],
    occlusion = [];
  const point = (t) => {
    const r = 1.75 + 0.16 * cos(3 * t + 0.3);
    return new T.Vector3(r * cos(t), r * sin(t), 0.56 * sin(3 * t - 0.6));
  };
  for (let i = 0; i < n; i++) {
    const t = (i * 2 * PI) / n,
      c = point(t);
    const tangent = point(t + 0.001)
      .sub(point(t - 0.001))
      .normalize();
    const v = new T.Vector3(0, 0, 1)
      .cross(tangent)
      .normalize()
      .applyAxisAngle(tangent, 1.5 * t + 0.52);
    const w = tangent.clone().cross(v);
    const base = p.length / 3;
    for (let j = 0; j < steps; j++) {
      const angle = (j * 2 * PI) / steps;
      const rect = (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.77);
      const x = rect(cos(angle)) * 1.26,
        y = rect(sin(angle)) * 0.6;
      const around = v.clone().multiplyScalar(x).addScaledVector(w, y);
      const half = 0.025 * (1 + around.dot(c) * 0.195);
      for (const [radius, depth, shade] of [
        [0.06, -1, 0.045],
        [0.87, -1, 0.17],
        [0.98, -1, 0.48],
        [1, -0.62, 0.93],
        [1, 0.62, 0.93],
        [0.98, 1, 0.48],
        [0.87, 1, 0.17],
        [0.06, 1, 0.045],
      ]) {
        p.push(
          ...c
            .clone()
            .addScaledVector(around, radius)
            .addScaledVector(tangent, depth * half)
            .toArray(),
        );
        occlusion.push(shade);
      }
      for (let k = 0; k < 7; k++) {
        const a = base + j * 8 + k,
          b = base + ((j + 1) % steps) * 8 + k;
        ix.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
  }
  const geom = new T.BufferGeometry();
  geom.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  geom.setAttribute("ao", new T.Float32BufferAttribute(occlusion, 1));
  geom.setIndex(ix);
  geom.computeVertexNormals();
  geom.center();
  return geom;
}

// Brushed silver with painted studio reflections. The intro fades it in with
// uOpacity and adds a blue rim light with uGlow.
export function metalMaterial() {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      uOpacity: { value: 1 },
      uGlow: { value: 0 },
      uLight: { value: 1 },
    },
    vertexShader: `attribute float ao;varying float shadow; varying vec3 N,V;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*p;
      V=-p.xyz; N=normalMatrix*normal; shadow=ao;
    }`,
    fragmentShader: `varying vec3 N,V;varying float shadow;uniform float uOpacity,uGlow,uLight;
    float stripe(float x,float w,float b){return 1.-smoothstep(w-b,w+b,abs(x));}
    void main(){
      vec3 n=normalize(N), v=normalize(V),r=reflect(-v,n);
      float edge=1.-abs(dot(n,v));
      float a=r.y+.29*r.x+.19*r.z;
      float b=r.x-.4*r.y-.12*r.z;
      float c=r.z+.29*r.y;
      float level=.15+.17*r.y+.14*r.z;
      level+=.87*stripe(a-.64,.32,.23)+.63*stripe(a-.69,.088,.078);
      level+=.68*stripe(b+.72,.18,.14)+.72*stripe(b-.62,.17,.18);
      level+=.48*stripe(c+.79,.1,.1)+.25*stripe(c+.42,.06,.04);
      level+=.99*stripe(a+.65,.14,.13)+.44*stripe(a+.72,.04,.04);
      level*=1.-.85*stripe(c-.12,.24,.15);
      vec3 silver=vec3(.92,.955,1.)*max(.13,level);
      silver+=vec3(.94,.64,.39)*stripe(b+.3,.13,.12)*(.55-.45*r.y);
      silver+=vec3(.65,.53,.39)*stripe(a+.91,.10,.09);
      silver+=vec3(.3,.27,.23)*pow(edge,2.);
      silver+=vec3(.3,.55,1.)*pow(edge,2.5)*uGlow;
      gl_FragColor=vec4((silver*shadow+vec3(.015))*uLight,uOpacity);
    }`,
  });
}

export function sculpture(canvas, context) {
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(26, 1, 0.1, 40);
  camera.position.z = 14.4;
  const mesh = new T.Mesh(sculptureGeometry(), metalMaterial());
  scene.add(mesh);
  function resize() {
    const size = Math.min(
      canvas.clientWidth * Math.min(devicePixelRatio, 1.8),
      1200,
    );
    renderer.setSize(size, size, false);
  }
  resize();
  return {
    resize,
    render(x, y, z, drift = 0) {
      camera.position.z = 14.4 + Math.min(1, drift * 1.65) * 2.9;
      mesh.rotation.set(x, y, z);
      renderer.render(scene, camera);
    },
  };
}
