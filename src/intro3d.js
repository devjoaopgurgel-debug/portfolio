import * as T from "three";
import { sculptureGeometry, metalMaterial } from "./sculpture.js";

// Opening scene: a galaxy of silver dust spirals inward and settles on the
// surface of the metal sculpture, the metal condenses out of it, and the
// camera finally flies through the ring.
export function createIntro(canvas, { small, calm }) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: !small,
    alpha: false,
    powerPreference: "high-performance",
  });
  const dpr = Math.min(devicePixelRatio || 1, small ? 1.6 : 2);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 1);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(26, 1, 0.05, 80);
  const group = new T.Group();
  scene.add(group);

  const geom = sculptureGeometry(small ? 84 : 116, small ? 76 : 104);
  const metal = metalMaterial();
  metal.transparent = true;
  metal.uniforms.uOpacity.value = 0;
  const mesh = new T.Mesh(geom, metal);
  group.add(mesh);

  // Particles: targets sampled from the visible faces of the sheets.
  const src = geom.attributes.position.array;
  const ao = geom.attributes.ao.array;
  const count = small ? 7000 : 16000;
  const target = new Float32Array(count * 3);
  const start = new Float32Array(count * 3);
  const rand = new Float32Array(count);
  const total = ao.length;
  for (let i = 0; i < count; i++) {
    let k;
    do k = (Math.random() * total) | 0;
    while (ao[k] < 0.4 && Math.random() < 0.85);
    target.set([src[k * 3], src[k * 3 + 1], src[k * 3 + 2]], i * 3);
    // A wide, slightly tilted disc of dust around the camera axis.
    const r = 1.5 + Math.pow(Math.random(), 0.8) * 11;
    const a = Math.random() * Math.PI * 2;
    start.set(
      [
        Math.cos(a) * r,
        Math.sin(a) * r * 0.62 + (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 9 - 2,
      ],
      i * 3,
    );
    rand[i] = Math.random();
  }
  const pg = new T.BufferGeometry();
  pg.setAttribute("position", new T.BufferAttribute(target, 3));
  pg.setAttribute("aStart", new T.BufferAttribute(start, 3));
  pg.setAttribute("aRand", new T.BufferAttribute(rand, 1));
  const dust = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: {
      uGather: { value: 0 },
      uFade: { value: 1 },
      uTime: { value: 0 },
      uScale: { value: 1 },
    },
    vertexShader: `attribute vec3 aStart;attribute float aRand;
    uniform float uGather,uTime,uScale;varying float vA;varying float vBlue;
    void main(){
      float d=aRand*.38;
      float g=clamp((uGather-d)/(1.-d),0.,1.);
      g=1.-pow(1.-g,3.);
      float ang=(1.-g)*(3.2+aRand*2.4);
      float c=cos(ang),s=sin(ang);
      vec3 st=aStart;
      st.xy=mat2(c,-s,s,c)*st.xy;
      vec3 p=mix(st,position,g);
      p+=(1.-g)*vec3(sin(uTime*1.3+aRand*40.),cos(uTime*1.1+aRand*30.),0.)*.12;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      float tw=.65+.35*sin(uTime*6.+aRand*80.);
      gl_PointSize=uScale*(1.2+aRand*aRand*2.6)*(1.+(1.-g)*1.3)/max(.4,-mv.z)*30.;
      vA=(.75+.05*g)*tw;
      vBlue=step(.86,aRand);
    }`,
    fragmentShader: `uniform float uFade;varying float vA;varying float vBlue;
    void main(){
      float d=length(gl_PointCoord-.5);
      float a=smoothstep(.5,.0,d);
      vec3 col=mix(vec3(.86,.9,.97),vec3(.36,.62,1.),vBlue);
      gl_FragColor=vec4(col*a*vA*uFade,1.);
    }`,
  });
  const points = new T.Points(pg, dust);
  points.frustumCulled = false;
  group.add(points);

  // A faint ring of light behind the sculpture to give the metal something
  // blue to catch.
  const halo = new T.Mesh(
    new T.RingGeometry(2.2, 6.5, 96),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { uA: { value: 0 } },
      vertexShader: `varying vec2 vU;void main(){vU=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float uA;varying vec2 vU;void main(){float r=length(vU);float a=exp(-pow((r-3.1)/1.1,2.));gl_FragColor=vec4(vec3(.07,.15,.36)*a*uA,1.);}`,
    }),
  );
  halo.position.z = -3;
  scene.add(halo);

  function resize() {
    const w = innerWidth,
      h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the sculpture comfortably inside narrow portrait screens.
    camera.userData.fit = w / h < 0.8 ? 1.65 : 1;
    camera.updateProjectionMatrix();
    dust.uniforms.uScale.value = (h * dpr) / 900;
  }
  resize();

  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const easeIn = (t) => t * t * t;
  const inOut = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  // Timeline in seconds.
  const S = calm
    ? { gather: 2.2, metal: [1.6, 2.6], push: [9, 10], end: 3.4 }
    : { gather: 2.5, metal: [1.9, 3.0], push: [3.75, 4.75], end: 4.75 };

  // Once the name shows, the metal steps back so the letters stay readable.
  const nameAt = calm ? 1.7 : S.push[0] - 1;
  let mx = 0,
    my = 0;
  addEventListener("pointermove", (e) => {
    mx = e.clientX / innerWidth - 0.5;
    my = e.clientY / innerHeight - 0.5;
  });

  return {
    duration: S.end,
    pushAt: S.push[0],
    nameAt,
    resize,
    render(t) {
      const fit = camera.userData.fit;
      const g = clamp(t / S.gather);
      const m = ease(clamp((t - S.metal[0]) / (S.metal[1] - S.metal[0])));
      const p = clamp((t - S.push[0]) / (S.push[1] - S.push[0]));
      dust.uniforms.uGather.value = g;
      dust.uniforms.uTime.value = t;
      dust.uniforms.uFade.value = 1 - m * 0.82;
      metal.uniforms.uOpacity.value = m;
      metal.uniforms.uGlow.value = 0.35;
      const dim = inOut(clamp((t - nameAt + 0.25) / 0.8));
      metal.uniforms.uLight.value = 1 - 0.74 * dim * (1 - p);
      halo.material.uniforms.uA.value = m * (1 - p) * 0.9;

      // The loop slowly turns to face the camera, then holds still.
      const settle = inOut(clamp(t / (S.gather + 0.8)));
      group.rotation.x = (1 - settle) * 0.9 + my * 0.12;
      group.rotation.y = (1 - settle) * -0.6 + mx * 0.18;
      group.rotation.z = -0.8 + t * 0.22;

      // Dolly in while gathering, then dive through the hole in the middle.
      const z0 = 30 * fit,
        z1 = 15.5 * fit;
      let z = z0 + (z1 - z0) * ease(clamp(t / (S.gather + 0.9)));
      if (p > 0) z = z1 + (-3 - z1) * Math.pow(p, 2.2);
      camera.position.set(mx * 0.4 * (1 - p), -my * 0.3 * (1 - p), z);
      camera.fov = 26 + easeIn(p) * 14;
      camera.updateProjectionMatrix();
      camera.lookAt(0, 0, -10);
      renderer.render(scene, camera);
    },
    dispose() {
      geom.dispose();
      pg.dispose();
      metal.dispose();
      dust.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
    },
  };
}
