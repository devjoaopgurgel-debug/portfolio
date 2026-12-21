import { showDemo } from './demos.js'
// Periods indicate work recorded in the projects, independently of any employment dates.
const projects = [
  {
    date: 'Nov 2026',
    name: 'Simulação em 3D',
    description:
      'Integrei uma simulação 3D a um sistema de saldo e extrato para os participantes de uma feira.',
    tools: 'React · TypeScript · PostgreSQL',
    art: 'cube',
  },
  {
    date: 'Set — Nov 2026',
    name: 'Agenda comercial',
    description:
      'Desenvolvi filtros, relatórios e atalhos para que a equipe pudesse atualizar compromissos sem sair da agenda.',
    tools: 'Next.js · PostgreSQL',
    art: 'calendar',
  },
  {
    date: 'Set — Out 2026',
    name: 'Página de lançamento',
    description:
      'Criei uma página com animações de rolagem e um comparador de versões para demonstrar o fluxo de aprovação.',
    tools: 'TypeScript · GSAP · Tailwind CSS',
    art: 'layers',
  },
  {
    date: 'Set 2026',
    name: 'Painel de gestão',
    description:
      'Reuni o cadastro de unidades e os dados comerciais em um painel com acesso por usuário.',
    tools: 'Next.js · TypeScript · PostgreSQL',
    art: 'bars',
  },
]

document.querySelector('#try-agenda').onclick = () =>
  showDemo(projects.find((project) => project.art === 'calendar'))

const history = document.querySelector('#history')
const drawing = document.querySelector('.drawing')
history.innerHTML = projects
  .map(
    (p, i) => `
  <article>
    <button type="button" aria-expanded="false" aria-controls="work-${i}">
      <span><small>${p.date}</small>${p.name}</span>
      <svg aria-hidden="true"><use href="#arrow"/></svg>
    </button>
    <div id="work-${i}" hidden><p>${p.description}</p><small>${p.tools}</small>
    <button type="button" class="open-demo" aria-haspopup="dialog"><svg aria-hidden="true"><use href="#play"/></svg> Experimentar</button>
    </div>
  </article>`,
  )
  .join('')
history.querySelectorAll('.open-demo').forEach((button, i) => {
  button.onclick = () => showDemo(projects[i])
})
const buttons = [...history.querySelectorAll('article > button')]

function switchProject(index) {
  buttons.forEach((button, i) => {
    button.setAttribute('aria-expanded', String(i === index))
    button.nextElementSibling.hidden = i !== index
  })
  drawing.innerHTML = illustration(projects[index].art)
}
buttons.forEach(
  (button, index) =>
    (button.onclick = () => {
      if (button.getAttribute('aria-expanded') === 'true') {
        button.setAttribute('aria-expanded', 'false')
        button.nextElementSibling.hidden = true
        return
      }
      switchProject(index)
    }),
)

// Project illustrations use an isometric grid and original glass shapes.
function block(x, y, width, height, lit = false) {
  const dy = width * 0.5
  return `<g transform="translate(${x},${y})" stroke-linejoin="round">
    <path d="M0 0L${width} ${-dy}v${height}L0 ${height}Z" fill="url(#right)"/>
    <path d="M0 0L${-width} ${-dy}v${height}L0 ${height}Z" fill="url(#left)"/>
    <path d="M0 0L${-width} ${-dy}L0 ${-2 * dy}L${width} ${-dy}Z" fill="url(#${lit ? 'blue' : 'glass'})" stroke="#adcaff"/>
    <path d="M0 0V${height}" stroke="#bfd8ff"/>
  </g>`
}
function illustration(type) {
  let shapes = ''
  if (type === 'cube') {
    for (let y = 1; y >= -1; y--)
      for (let row = 0; row < 3; row++)
        for (let col = 0; col < 3; col++) {
          const light = (row === 1 && col === 1 && y === -1) || (row === 2 && col === 1 && y === 0)
          shapes += block(250 + (col - row) * 53, 178 + y * 62 + (col + row) * 26.5, 48, 48, light)
        }
  } else if (type === 'bars') {
    shapes = block(250, 359, 176, 14)
    ;[68, 124, 92, 183].forEach((h, i) => {
      shapes += block(149 + i * 67, 322 - i * 33.5 - h, 36, h, i === 3)
    })
  } else if (type === 'layers') {
    for (let i = 0; i < 3; i++) shapes += block(250, 397 - i * 91, 153, 13, i === 1)
    shapes +=
      '<path d="M215 156l-48 17 41 23M288 156l44 19-40 21M273 145l-45 62" stroke="white" stroke-width="5" fill="none"/>'
  } else {
    shapes = block(250, 393, 167, 16)
    for (let row = 0; row < 5; row++)
      for (let col = 0; col < 5; col++) {
        const lit = (row === 3 && col === 2) || (row === 1 && col === 4) || (row === 2 && col === 1)
        shapes += block(
          250 + (col - row) * 31,
          242 + (col + row) * 15.5 - (lit ? 42 : 10),
          27,
          lit ? 42 : 10,
          lit,
        )
      }
    shapes += '<path d="M115 293V121L250 53l135 68v172M250 53v175" stroke-dasharray="4 8" fill="none"/>'
  }
  return `<svg viewBox="0 0 500 480">
    <defs>
      <linearGradient id="glass" x2=".85" y2="1"><stop stop-color="#a5ceff" stop-opacity=".75"/><stop offset=".5" stop-color="#215194" stop-opacity=".45"/><stop offset="1" stop-color="#578fff" stop-opacity=".7"/></linearGradient>
      <linearGradient id="left" x2=".8" y2="1"><stop stop-color="#2376f0" stop-opacity=".5"/><stop offset="1" stop-color="#041432" stop-opacity=".95"/></linearGradient>
      <linearGradient id="right" x2=".5" y2="1"><stop stop-color="#08183d" stop-opacity=".94"/><stop offset="1" stop-color="#2152b3" stop-opacity=".35"/></linearGradient>
      <linearGradient id="blue" x2="1" y2=".4"><stop stop-color="#338bff"/><stop offset="1" stop-color="#c7faff"/></linearGradient>
      <pattern id="lines" width="48" height="24" patternUnits="userSpaceOnUse"><path d="M0 12L24 0 48 12 24 24Z" fill="none" stroke="#71aeff" stroke-opacity=".27" stroke-width=".6"/></pattern>
    </defs>
    <path d="M0 160h500v320H0Z" fill="url(#lines)" stroke="none"/>
    <ellipse cx="250" cy="298" rx="232" ry="120" fill="none" stroke="#87beff" stroke-opacity=".45" stroke-dasharray="2 10"/>
    <g stroke="#6baaff" stroke-width="1.3">${shapes}</g>
  </svg>`
}
switchProject(0)
