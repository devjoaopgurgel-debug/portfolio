import './scene.js'
import './content.js'

const $ = (s) => document.querySelector(s)
const menu = $('#menu'),
  nav = $('nav')
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}
menu.onclick = () => setMenu(!nav.classList.contains('open'))
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('header')) setMenu(false)
})

// Ambient sound is synthesized locally and only starts after a gesture.
let audio,
  volume,
  enabled = false,
  timeout
const sound = $('#sound')
function startAudio() {
  audio = new AudioContext()
  volume = audio.createGain()
  volume.gain.value = 0
  volume.connect(audio.destination)
  ;[110, 164.81, 220, 277.18, 329.63, 440.5].forEach((hz, i) => {
    const tone = audio.createOscillator(),
      lfo = audio.createOscillator()
    const pad = audio.createGain(),
      swell = audio.createGain()
    tone.frequency.value = hz
    lfo.frequency.value = 0.04 + i * 0.013
    pad.gain.value = 0.09 / (i + 1)
    swell.gain.value = pad.gain.value * 0.87
    lfo.connect(swell).connect(pad.gain)
    tone.connect(pad).connect(volume)
    lfo.start()
    tone.start()
  })
}
async function updateAudio() {
  clearTimeout(timeout)
  const play = enabled && !document.hidden
  if (play) await audio.resume()
  volume.gain.setTargetAtTime(play ? 0.66 : 0, audio.currentTime, play ? 0.45 : 0.09)
  if (!play) timeout = setTimeout(() => audio.suspend(), 550)
}
sound.onclick = () => {
  if (!audio) startAudio()
  enabled = !enabled
  $('#status').textContent = enabled ? 'on' : 'off'
  sound.setAttribute('aria-pressed', String(enabled))
  updateAudio()
}
document.addEventListener('visibilitychange', () => {
  if (audio) updateAudio()
})

// Scroll drives the globe rotation and the active chapter.
const globe = $('#globe'),
  ctx = globe.getContext('2d')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
function drawGlobe(angle) {
  const size = Math.round(globe.clientWidth * Math.min(2, devicePixelRatio))
  if (size !== globe.width) globe.width = globe.height = size
  ctx.setTransform(size / 500, 0, 0, size / 500, size / 2, size / 2)
  ctx.clearRect(-250, -250, 500, 500)
  ctx.rotate(-0.4)
  for (let i = 1; i < 64; i++) {
    const lat = (Math.PI * i) / 64,
      r = 207 * Math.sin(lat)
    const steps = Math.round(r * 0.72)
    for (let j = 0; j < steps; j++) {
      const lon = angle + (j / steps) * Math.PI * 2
      const z = Math.cos(lon)
      if (z < 0) continue
      const y = 207 * Math.cos(lat) + 13 * Math.sin(lon * 4 + lat * 6) * Math.sin(lat)
      const x = r * Math.sin(lon)
      ctx.globalAlpha = 0.22 + 0.7 * Math.min(1, (x * x + y * y) / 39000)
      ctx.fillStyle = Math.sin(3 * lon + lat * 9) > 0.4 ? '#acc7ff' : '#2f7bff'
      ctx.beginPath()
      ctx.arc(x, y, 1.1 + z * 0.7, 0, Math.PI * 2)
      ctx.fill()
    }
  }
}
const sections = [...document.querySelectorAll('main section')]
const links = [...nav.children]
let active = -1,
  pending = false
function onScroll() {
  pending = false
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const index = bottom
    ? sections.length - 1
    : sections.findLastIndex((el) => el.getBoundingClientRect().top <= innerHeight * 0.36)
  if (index !== active && index !== -1) {
    links[active]?.removeAttribute('aria-current')
    links[index].setAttribute('aria-current', 'location')
    active = index
  }
  $('header').classList.toggle('stuck', scrollY > 60)
  const pos = globe.getBoundingClientRect()
  if (
    globe.width !== Math.round(globe.clientWidth * Math.min(2, devicePixelRatio)) ||
    (pos.top <= innerHeight && pos.bottom >= 0)
  )
    drawGlobe(motion.matches ? 0 : (pos.top / innerHeight) * 2)
}
function schedule() {
  if (!pending) requestAnimationFrame(onScroll)
  pending = true
}
addEventListener('scroll', schedule, { passive: true })
addEventListener('resize', schedule)
onScroll()
