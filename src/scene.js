const $ = (s) => document.querySelector(s)
const stage = $('.stage'),
  art = $('.art'),
  canvas = $('#metal')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const root = document.documentElement
const hero = $('.hero')
const clamp = (t) => Math.min(1, Math.max(0, t))
const ease = (t) => t * t * (3 - 2 * t)
let renderer,
  index = 0,
  visible = 0,
  startChange = -Infinity,
  direction = 1
let velocityX = 0,
  velocityY = 0
let drag,
  tx = 0,
  ty = 0,
  x = 0,
  y = 0,
  mx = 0,
  my = 0,
  changed = true
let slowGraphics = false,
  loading = false,
  context
let introStart,
  lastFrame = 0,
  tick = 0,
  running = false

// A sparse field drawn once per viewport, with extra dust near the sculpture.
const sky = document.createElement('canvas')
$('#space').append(sky)
function resize() {
  const scale = Math.min(devicePixelRatio, 1.5)
  const w = (sky.width = hero.clientWidth * scale),
    h = (sky.height = hero.clientHeight * scale)
  const ctx = sky.getContext('2d')
  const mobile = hero.clientWidth <= 760
  const s = stage.clientWidth * scale
  const cx = w * (mobile ? 0.5 : 0.707),
    cy = h * (mobile ? 0.68 : 0.48)
  for (let i = 0; i < 1670; i++) {
    const a = Math.random() * Math.PI * 2
    const r = Math.pow(Math.random(), 0.65) * s * 0.8
    const px = cx + r * Math.cos(a),
      py = cy + r * Math.sin(a)
    const radius = (Math.random() ** 6 * 1.26 + 0.32) * scale
    const blue = Math.random() > 0.41
    ctx.beginPath()
    ctx.fillStyle = blue ? '#4a91ff' : '#dce7ff'
    ctx.globalAlpha =
      (0.21 + Math.random() * 0.77) *
      (1 - clamp(r / s - 0.35) * 1.65) *
      (mobile ? 1 : clamp((px / w - 0.24) * 3))
    if (radius > 1.16 * scale) {
      ctx.shadowBlur = 7 * scale
      ctx.shadowColor = blue ? '#1b6aff' : '#94c7ff'
    }
    ctx.arc(px, py, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
  }
  renderer?.resize()
  requestDraw()
}
function fallback() {
  renderer = null
  canvas.style.backgroundImage = 'url(./art/' + visible + '.webp)'
}
function requestDraw() {
  changed = true
  if (!running) {
    running = true
    requestAnimationFrame(animate)
  }
}
function reset() {
  velocityX = velocityY = tx = ty = mx = my = 0
  if (reduced.matches) x = y = 0
  requestDraw()
}
function select(by) {
  index = (index + by + 4) % 4
  direction = by
  startChange = performance.now()
  $('#number').textContent = '0' + (index + 1)
  $('.counter i').style.transform = 'translateX(' + index * 100 + '%)'
  reset()
}
$('.next').onclick = () => select(1)
$('.prev').onclick = () => select(-1)
hero.addEventListener('pointermove', (e) => {
  if (drag) {
    activate3D()
    const dx = (e.clientX - drag.px) * 0.009,
      dy = (e.clientY - drag.py) * 0.009
    const dt = Math.max(8, e.timeStamp - drag.time)
    ty += dx
    tx += dy
    velocityY = Math.max(-0.006, Math.min(0.006, dx / dt))
    velocityX = Math.max(-0.006, Math.min(0.006, dy / dt))
    drag = { px: e.clientX, py: e.clientY, time: e.timeStamp }
  } else if (!reduced.matches && e.pointerType === 'mouse') {
    my = (e.clientX / innerWidth - 0.5) * 0.32
    mx = (e.clientY / innerHeight - 0.5) * 0.32
  }
  requestDraw()
})
art.onpointerdown = (e) => {
  if (e.button !== 0) return
  art.setPointerCapture(e.pointerId)
  velocityX = velocityY = 0
  drag = { time: e.timeStamp, px: e.clientX, py: e.clientY }
}
art.onlostpointercapture = (e) => {
  if (!drag || e.timeStamp - drag.time > 70 || reduced.matches || slowGraphics) velocityX = velocityY = 0
  drag = null
  requestDraw()
}
art.ondblclick = reset
art.onkeydown = (e) => {
  if (e.key === 'Enter') return reset()
  if (!e.key.startsWith('Arrow')) return
  e.preventDefault()
  activate3D()
  if (e.key === 'ArrowRight') ty += 0.25
  if (e.key === 'ArrowLeft') ty -= 0.25
  if (e.key === 'ArrowUp') tx -= 0.25
  if (e.key === 'ArrowDown') tx += 0.25
  requestDraw()
}

const ctx = $('#particles').getContext('2d', { willReadFrequently: true })
const logo = new Path2D(
  'M15 3H44L34 30Q29 43 16 43H0L4 33H16Q22 33 24 27L29 13H11Z M77 13H59Q52 13 50 19L47 27Q45 33 52 33H62L64 27H54L57 19H78L69 43H49Q31 43 37 26L40 18Q45 3 60 3H80Z',
)
const points = []
for (let j = 0; j < 46; j += 1.12)
  for (let i = 0; i < 80; i += 1.12) {
    if (ctx.isPointInPath(logo, i, j))
      points.push([i - 40, j - 23, Math.random() * Math.PI * 2, Math.random(), Math.random()])
  }
function drawIntro(t) {
  const { width: w, height: h } = ctx.canvas
  const size = Math.min(w * 0.54, h * 0.33)
  const out = ease(clamp((t - 1.68) / 0.58))
  const focus = ease(clamp((t - 0.2) / 1.1))
  ctx.clearRect(0, 0, w, h)
  const scale = (size * (1 + out * 1.7 + t * 0.05)) / 80
  ctx.fillStyle = 'rgba(2,4,10,' + 0.66 * focus * (1 - out) + ')'
  ctx.fillRect(0, 0, w, h)
  for (const [i, j, angle, rad, delay] of points) {
    const fly = 1 - ease(clamp((t - 0.06 - delay * 0.33) / 0.83))
    const a = angle + fly * 1.5 + t * 0.48
    const d = (fly + out) * size * (0.5 + rad * 1.02)
    ctx.fillStyle = delay > 0.7 ? '#639bff' : '#edf5ff'
    ctx.globalAlpha = (0.52 + rad * 0.48) * (1 - out)
    const side = Math.max(1.4, scale * (1.08 - fly * 0.76))
    ctx.fillRect(w / 2 + i * scale + Math.cos(a) * d, h / 2 + j * scale + Math.sin(a) * d, side, side)
  }
  ctx.globalAlpha = 1
  art.style.transform = 'scale(' + (0.55 + 0.32 * focus + 0.35 * out) + ')'
}
function begin() {
  scrollTo({ top: 0, behavior: 'instant' })
  root.classList.add('intro')
  for (const el of document.querySelectorAll('main,header,footer')) el.inert = true
  $('#cinema').focus({ preventScroll: true })
  introStart = performance.now()
  const dpr = Math.min(devicePixelRatio, 1.5, 1450 / innerWidth)
  ctx.canvas.width = innerWidth * dpr
  ctx.canvas.height = innerHeight * dpr
  reset()
}
function finish() {
  if (introStart === undefined) return
  const from = stage.getBoundingClientRect()
  const zoom = art.style.transform
  introStart = undefined
  root.classList.remove('intro')
  art.style.transform = ''
  for (const el of document.querySelectorAll('main,header,footer')) el.inert = false
  try {
    sessionStorage.setItem('jg-visit', '1')
  } catch {}
  const to = stage.getBoundingClientRect()
  if (!reduced.matches) {
    const options = { duration: 850, easing: 'cubic-bezier(.2,.7,.16,1)' }
    stage.animate(
      [{ translate: from.x - to.x + 'px ' + (from.y - to.y) + 'px' }, { translate: '0px 0px' }],
      options,
    )
    art.animate([{ transform: zoom }, { transform: 'scale(1)' }], options)
  }
  requestDraw()
}
$('#skip').onclick = finish
$('#replay').onclick = begin
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') finish()
})
function animate(now) {
  running = false
  let time = introStart === undefined ? null : (now - introStart) / 1000
  if (time !== null && time > 2.24) {
    finish()
    time = null
  }
  const scroll = window.scrollY / hero.clientHeight
  if (scroll > 1 && time === null) return
  if (!running && (time !== null || (!reduced.matches && (!slowGraphics || now - startChange < 780)))) {
    running = true
    requestAnimationFrame(animate)
  }
  const delta = now - lastFrame
  if (!changed && delta < 1000 / 45 && time === null) return
  changed = false
  lastFrame = now
  if (time !== null) drawIntro(time)
  tick += reduced.matches ? 0 : Math.min(delta, 50) / 1000
  if (!drag && !reduced.matches) {
    const elapsed = Math.min(delta, 48)
    const decay = Math.exp(-elapsed / 180)
    tx += velocityX * elapsed
    ty += velocityY * elapsed
    velocityX *= decay
    velocityY *= decay
  }
  const lag = reduced.matches || slowGraphics ? 1 : 1 - Math.exp(-delta * 0.009)
  x += (tx + mx - x) * lag
  y += (ty + my - y) * lag
  const change = reduced.matches ? 1 : clamp((now - startChange) / 710)
  if (change >= 0.5 && visible !== index) {
    visible = index
    stage.classList.toggle('signature', visible === 0)
    if (!renderer) fallback()
  }
  const swap = Math.sin(Math.PI * change) ** 4
  const tScroll = reduced.matches ? 0 : scroll
  const spin = time === null ? 0 : 1 - ease(clamp(time / 2.24))
  const rx = x + 0.105 * Math.sin(tick * 0.46) + spin * 0.8 + tScroll * 0.57
  const ry = y + 0.15 * Math.sin(tick * 0.32) - spin * 1.9 + direction * swap * (change >= 0.5 ? -1 : 1)
  const rz = 0.075 * Math.sin(tick * 0.49) + tScroll * 0.9
  if (renderer) renderer.render(visible, rx, ry, rz, 1 - swap * 0.28, spin, tick)
  else
    canvas.style.transform =
      'rotate(' + (rz + ry * 0.55 + rx * 0.55 + spin * 0.43) + 'rad) scale(' + (1 - swap * 0.28) + ')'
  canvas.style.opacity = 1 - swap
  orbits.style.transform = 'rotate(' + rz * 0.55 + 'rad)'
  art.style.translate = '0 ' + (Math.sin(tick * 1.02) * 1.2 + tScroll * 15) + '%'
}
const orbits = $('.orbits')
window.addEventListener('resize', resize)
window.addEventListener('scroll', requestDraw, { passive: true })
reduced.addEventListener('change', () => {
  finish()
  requestDraw()
})
resize()
stage.classList.add('signature')
fallback()
if (root.classList.contains('intro')) begin()
canvas.addEventListener('webglcontextlost', fallback)
// Avoid a continuous WebGL loop on software rasterizers. The same 3D
// geometry becomes available on demand for dragging and keyboard input.
async function activate3D() {
  if (!context || loading || renderer) return
  loading = true
  try {
    const { createSculpture } = await import('./sculpture.js')
    renderer = createSculpture(canvas, context, slowGraphics)
    requestAnimationFrame(() => {
      if (renderer) canvas.style.backgroundImage = 'none'
    })
    canvas.style.transform = ''
    requestDraw()
  } catch {
    fallback()
  }
}
try {
  context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  const ext = context?.getExtension('WEBGL_debug_renderer_info')
  slowGraphics =
    !!ext &&
    /swiftshader|llvmpipe|software rasterizer/i.test(context.getParameter(ext.UNMASKED_RENDERER_WEBGL))
  if (!slowGraphics && context) activate3D()
  else stage.classList.add('lightweight')
} catch {
  fallback()
}
