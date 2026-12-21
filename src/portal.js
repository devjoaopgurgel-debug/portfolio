// Perspective tunnel. All gates share one machined face, drawn once offscreen.
const pi = Math.PI
const tau = 2 * pi
const ramp = (t, a, b) => {
  const f = Math.max(0, Math.min(1, (t - a) / (b - a)))
  return f * f * (3 - 2 * f)
}
function makeGate() {
  const layer = document.createElement('canvas')
  layer.width = layer.height = 1200
  const g = layer.getContext('2d')
  g.translate(600, 600)
  const metal = g.createLinearGradient(-300, -420, 300, 420)
  ;[
    '#b1d9ff',
    '#0c1428',
    '#344578',
    '#bad9ff',
    '#051132',
    '#243968',
    '#f9fdff',
    '#355294',
    '#030711',
    '#92cdff',
  ].forEach((color, i) => metal.addColorStop(i / 9, color))
  function arc(r, width, color, start = 0, stop = tau) {
    g.beginPath()
    g.arc(0, 0, r, start, stop)
    g.lineWidth = width
    g.strokeStyle = color
    g.stroke()
  }
  arc(510, 69, '#020611')
  arc(510, 66, metal)
  arc(515, 48, '#060c1c')
  arc(513, 21, '#101f38')
  arc(513, 16, '#030818')
  arc(483, 2, '#bfdfff')
  for (let i = 0; i < 180; i++) {
    const a = (tau * i) / 180
    arc(513, i % 5 ? 10 : 24, i % 5 ? '#2c4780' : '#b7dcff', a, a + 0.006)
  }
  for (let i = 0; i < 6; i++) {
    let a = (i * pi) / 3
    arc(496, 5, '#4f9eff', a, a + 0.69)
    arc(540, 2, '#538dfc', a + 0.72, a + 1)
    arc(563, 1.8, '#517aca', a + 0.34, a + 1.14)
    arc(470, 10, '#2973ff', a + 0.084, a + 1)
    arc(470, 5, '#d6faff', a + 0.084, a + 1)
  }
  g.shadowColor = '#005aff'
  g.shadowBlur = 39
  arc(470, 4, '#69beff')
  arc(465, 2, '#639fff')
  return layer
}
function makeFlare() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  for (const [offset, color] of [
    [0, '#ffffff'],
    [0.04, '#b5e7ff'],
    [0.14, '#4597ffb0'],
    [0.42, '#1f65fb4f'],
    [1, '#0947ef00'],
  ])
    grad.addColorStop(offset, color)
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  return c
}
const mark = new Path2D(
  'M15 3H44L34 30Q29 43 16 43H0L4 33H16Q22 33 24 27L29 13H11Z M77 13H59Q52 13 50 19L47 27Q45 33 52 33H62L64 27H54L57 19H78L69 43H49Q31 43 37 26L40 18Q45 3 60 3H80Z',
)
export const duration = 3.25
export function createPortal(canvas) {
  const ctx = canvas.getContext('2d')
  const gate = makeGate(),
    light = makeFlare()
  const title = document.querySelector('.intro-name')
  const points = []
  const gap = innerWidth < 650 ? 1.28 : 1
  for (let j = 0; j < 46; j += gap)
    for (let i = 0; i < 80; i += gap) {
      if (ctx.isPointInPath(mark, i, j))
        points.push([i - 40, j - 23, Math.random() * tau, Math.random(), Math.random()])
    }
  function resize() {
    const dpr = Math.min(devicePixelRatio, 1.75, 1620 / Math.max(innerWidth, innerHeight))
    canvas.width = innerWidth * dpr
    canvas.height = innerHeight * dpr
  }
  function draw(t) {
    const w = canvas.width,
      h = canvas.height
    const s = Math.min(w, h)
    const fly = ramp(t, -0.35, 2.23)
    const reveal = ramp(t, 1.72, 2.32)
    const gateOut = 1 - ramp(t, 1.6, 2.17)
    const flare = Math.exp(-((t - 1.98) ** 2) * 46)
    const cx = w * 0.5,
      cy = h * (0.5 - 0.053 * ramp(t, 1.38, 2.34))
    const bend = s * 0.132 * (1 - ramp(t, 0, 1.45))
    const dx = bend * Math.cos(t * 3),
      dy = bend * Math.sin(t * 3) * 0.63
    ctx.clearRect(0, 0, w, h)
    ctx.save()
    ctx.globalAlpha = 1 - reveal
    ctx.fillStyle = '#01030a'
    ctx.fillRect(0, 0, w, h)
    ctx.translate(cx, cy)
    ctx.globalAlpha *= 0.57
    ctx.drawImage(light, -s * 1.2, -s * 1.2, s * 2.4, s * 2.4)
    if (gateOut > 0) {
      // The camera follows a bend and accelerates through the nearest rings.
      for (let i = 7; i >= 0; i--) {
        const z = 1.13 + i * 0.9 - 6.17 * fly
        if (z < 0.23) continue
        const r = (s * 1.05) / z
        const tilt = (dx / s) * 2.8
        ctx.save()
        ctx.translate((dx * 1.7) / z, (dy * 1.9) / z)
        ctx.scale(1 - 0.14 * Math.abs(tilt), 1)
        ctx.rotate((i % 2 ? -1 : 1) * (0.21 * t + fly * 1.35) + i * 0.57)
        ctx.globalAlpha = gateOut * Math.min(1, 1.55 / z)
        ctx.drawImage(gate, -r, -r, r * 2, r * 2)
        ctx.globalCompositeOperation = 'lighter'
        ctx.drawImage(light, -r * 0.38, r * 0.41, r * 0.76, r * 0.76)
        ctx.drawImage(light, -r * 0.24, -r * 1.02, r * 0.48, r * 0.48)
        ctx.restore()
      }
    }
    ctx.globalCompositeOperation = 'lighter'
    const size = s * (0.058 + 0.37 * ramp(t, 0.48, 1.88) + 0.095 * reveal)
    const step = size / 80
    const alpha = 1 - ramp(t, 1.79, 2.1)
    if (alpha > 0) {
      for (const [i, j, a, rad, delay] of points) {
        const drift = 1 - ramp(t, 0.21 + 0.54 * delay, 1.25 + 0.28 * delay)
        const depth = 1 / (0.28 + rad * 1.8)
        const angle = a + drift * 1.26 + t * 0.49
        const distance = s * drift * (0.095 + 0.495 * delay) * depth
        const x = i * step + Math.cos(angle) * distance
        const y = j * step + Math.sin(angle) * distance
        const side =
          (step * gap * (1 - drift) * 0.9 + drift * (0.6 + depth * 1.1)) * (0.78 + delay * 0.28)
        ctx.fillStyle = delay > 0.38 ? '#e3f4ff' : '#3e8aff'
        ctx.globalAlpha = alpha * (0.48 + 0.51 * rad)
        ctx.fillRect(x, y, side, side)
        if (rad < 0.048) ctx.drawImage(light, x - side * 5, y - side * 5, side * 10, side * 10)
      }
    }
    // A single light sweep bridges the luminous particles and the solid chrome.
    ctx.globalAlpha = flare * 0.5
    ctx.drawImage(light, -s * 0.9, -s * 0.9, s * 1.8, s * 1.8)
    ctx.drawImage(light, -w, -s * 0.032, 2 * w, s * 0.064)
    ctx.restore()
    title.style.opacity = ramp(t, 1.97, 2.4) * (1 - ramp(t, 2.92, duration))
    title.style.transform = 'translateY(' + 14 * (1 - ramp(t, 1.95, 2.45)) + 'px)'
    title.style.letterSpacing = 0.28 - 0.14 * ramp(t, 1.97, 2.8) + 'em'
    return 0.42 + 0.4 * ramp(t, 1.5, 2.58) + 0.04 * ramp(t, 2.55, duration)
  }
  return { resize, draw }
}
