import './ambience.js'
import './scene.js'
const $ = (s) => document.querySelector(s)
const menu = $('#menu'),
  nav = $('#links')
function toggle(open) {
  menu.setAttribute('aria-expanded', open)
  nav.classList.toggle('open', open)
}
menu.onclick = () => toggle(!nav.classList.contains('open'))
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) toggle(false)
})
document.addEventListener('focusin', (e) => {
  if (!menu.contains(e.target) && !nav.contains(e.target)) toggle(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false)
    menu.focus()
  }
})

const photos = import.meta.glob('./portraits/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
for (const [name, src] of Object.entries(photos).sort().slice(0, 2)) {
  const img = new Image()
  img.src = src
  img.alt = name.includes('branca')
    ? 'João Pedro de óculos e camiseta branca'
    : 'João Pedro de camisa preta'
  img.loading = 'lazy'
  $('.portraits').append(img)
}

const cards = [...document.querySelectorAll('.gallery article')]
const dialog = $('dialog')
let index = 0
function view(i) {
  index = (i + cards.length) % cards.length
  const item = cards[index],
    image = item.querySelector('img')
  $('dialog img').src = image.src
  $('dialog img').alt = image.alt
  $('#title').textContent = item.querySelector('h3').textContent
}
cards.forEach((card, i) => {
  card.querySelector('button').onclick = () => {
    view(i)
    dialog.showModal()
  }
})
$('#prev').onclick = () => view(index - 1)
$('#next').onclick = () => view(index + 1)
$('dialog button').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close()
}
dialog.onkeydown = (e) => {
  if (e.key === 'ArrowLeft') view(index - 1)
  if (e.key === 'ArrowRight') view(index + 1)
}
let start
dialog.ontouchstart = (e) => {
  start = e.touches[0].clientX
}
dialog.ontouchend = (e) => {
  const dx = e.changedTouches[0].clientX - start
  if (Math.abs(dx) > 60) view(index - Math.sign(dx))
}

const share = $('#share')
share.onclick = async () => {
  const url = $('link[rel=canonical]').href
  try {
    if (navigator.share) return await navigator.share({ title: document.title, url })
    await navigator.clipboard.writeText(url)
    share.textContent = 'Link copiado'
    setTimeout(() => (share.textContent = 'Compartilhar'), 2300)
  } catch (e) {
    if (e.name !== 'AbortError') window.prompt('Copie o link do portfólio', url)
  }
}
