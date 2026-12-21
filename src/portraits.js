// Only the pre-cropped image files are published. The 3D monogram remains
// available when neither portrait is present.
const portraits = import.meta.glob('./portraits/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})
const files = Object.entries(portraits).sort(([a], [b]) => a.localeCompare(b))
const frame = document.querySelector('.profile-graphic')
export function mountPortraits(images) {
  if (!images.length) return
  frame.classList.add('portraits')
  frame.removeAttribute('aria-hidden')
  frame.querySelector('img')?.remove()
  const stack = document.createElement('div')
  stack.className = 'photos'
  const primary = document.createElement('img')
  const flip = document.createElement('button')
  flip.type = 'button'
  flip.setAttribute('aria-label', 'Alternar retratos de João Pedro')
  const alternate = document.createElement('img')
  alternate.alt = ''
  flip.append(alternate)
  const marker = document.createElement('span')
  marker.setAttribute('aria-hidden', 'true')
  marker.textContent = '⇄'
  flip.append(marker)
  let index = 0
  function show() {
    primary.src = images[index].src
    primary.alt = images[index].alt
    if (images.length > 1) alternate.src = images[1 - index].src
  }
  flip.onclick = () => {
    index = 1 - index
    show()
  }
  show()
  stack.append(primary)
  if (images.length > 1) stack.append(flip)
  frame.append(stack)
}
mountPortraits(
  files
    .slice(0, 2)
    .map(([name, src]) => ({
      src,
      alt: name.includes('branca')
        ? 'João Pedro de óculos e camiseta branca, sorrindo'
        : 'João Pedro de camisa preta diante de uma persiana de bambu',
    })),
)
