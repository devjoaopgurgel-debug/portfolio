import python from 'simple-icons/icons/python.svg?raw'
import js from 'simple-icons/icons/javascript.svg?raw'
import ts from 'simple-icons/icons/typescript.svg?raw'
import html from 'simple-icons/icons/html5.svg?raw'
import css from 'simple-icons/icons/css.svg?raw'
import json from 'simple-icons/icons/json.svg?raw'
import git from 'simple-icons/icons/git.svg?raw'

const areas = [
  ['Sistemas e web', ['Análise de sistemas', 'Desenvolvimento de sistemas', 'Desenvolvimento web']],
  ['IA e automação', ['Inteligência artificial', 'Engenharia de prompts', 'Automação de processos']],
  [
    'Integrações e processos',
    ['Integrações de APIs', 'Gestão de processos digitais', 'Soluções tecnológicas empresariais'],
  ],
]
document.querySelector('#areas').innerHTML = areas
  .map(
    ([title, items], i) => `
  <details name="area" ${i === 0 ? 'open' : ''}>
    <summary><span>0${i + 1}</span>${title}<i aria-hidden="true"></i></summary>
    <div>${items.map((name) => `<span>${name}</span>`).join('')}</div>
  </details>`,
  )
  .join('')

const lineIcon = (path) => `<svg class="line-icon" viewBox="0 0 24 24">${path}</svg>`
const sql = lineIcon(
  '<ellipse cx="12" cy="5" rx="9" ry="3.5"/><path d="M3 5v14a9 3.5 0 0 0 18 0V5M3 12a9 3.5 0 0 0 18 0"/>',
)
const api = lineIcon(
  '<rect x="2" y="9" width="7" height="6" rx="1.5"/><rect x="15" y="2" width="7" height="6" rx="1.5"/><rect x="15" y="16" width="7" height="6" rx="1.5"/><path d="M9 12h3M15 5h-3v14h3"/>',
)
const ai = lineIcon('<path d="M10 3Q11 13 20 13Q11 14 10 23Q9 14 1 13Q9 12 10 3ZM19 1V9M15 5H23"/>')
const tech = [
  ['Python', python, 'Automatizar tarefas com scripts.'],
  ['JavaScript', js, 'Criar interações como a escultura deste site.'],
  ['TypeScript', ts, 'Identificar erros de tipo no código.'],
  ['HTML5', html, 'Organizar o conteúdo de uma página.'],
  ['CSS3', css, 'Adaptar layouts e animações a cada tela.'],
  ['SQL', sql, 'Cruzar dados de diferentes tabelas.'],
  ['JSON', json, 'Trocar dados entre aplicações.'],
  ['Git', git, 'Acompanhar cada mudança no código.'],
  ['APIs REST', api, 'Conectar sistemas pela web.'],
  ['Inteligência artificial generativa', ai, 'Gerar e revisar conteúdo com modelos de IA.'],
]
const knowledge = new Set(['Python', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SQL', 'JSON', 'Git'])
const options = document.querySelector('#tech-options')
const display = document.querySelector('.display')
function selectTech(button) {
  const [label, icon, description] = tech[button.dataset.index]
  options.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed', false)
  button.setAttribute('aria-pressed', true)
  display.querySelector('.symbol').innerHTML = icon
  display.querySelector('h3').textContent = label
  display.querySelector('p').textContent = description
}
for (const [group, name] of ['Conhecimentos', 'Em estudo'].entries()) {
  const title = document.createElement('h3')
  title.textContent = name
  options.append(title)
  tech.forEach(([label, icon], i) => {
    if (knowledge.has(label) === Boolean(group)) return
    const button = document.createElement('button')
    button.type = 'button'
    button.dataset.index = i
    button.setAttribute('aria-pressed', 'false')
    button.innerHTML = `<span aria-hidden="true">${icon}</span>${label}`
    button.onclick = () => selectTech(button)
    options.append(button)
  })
}
selectTech(options.querySelector('button'))

const reading = [
  ['Lógica de Programação', 'CS50x · Introduction to Computer Science', 'https://cs50.harvard.edu/x/'],
  [
    'Fundamentos de Desenvolvimento Web',
    'Aprendendo desenvolvimento web · MDN',
    'https://developer.mozilla.org/pt-BR/docs/Learn_web_development',
  ],
  [
    'Bancos de Dados e SQL',
    'CS50 · Introduction to Databases with SQL',
    'https://cs50.harvard.edu/sql/',
  ],
  [
    'Integração de Sistemas e APIs',
    'FastAPI · Tutorial e guia de usuário',
    'https://fastapi.tiangolo.com/pt/tutorial/',
  ],
  [
    'Automação de Processos Empresariais',
    'Automate the Boring Stuff with Python',
    'https://automatetheboringstuff.com/',
  ],
  [
    'Inteligência Artificial Generativa',
    'LLM Course · Introdução',
    'https://huggingface.co/learn/llm-course/pt/chapter1/1',
  ],
  ['Engenharia de Prompts', 'Prompt Engineering Guide', 'https://www.promptingguide.ai/pt'],
]
document.querySelector('#reading').innerHTML = reading
  .map(
    ([topic, title, href], i) => `
  <li><a href="${href}" target="_blank" rel="noopener noreferrer">
  <span class="week" aria-label="Semana ${i + 1}">0${i + 1}</span><span>${topic}<small>${title}</small></span>
  <svg aria-hidden="true"><use href="#arrow"/></svg></a></li>`,
  )
  .join('')

// Publish only the supplied dates and public verification links.
const credentials = [
  { course: 'python', period: '', verification: '' },
  { course: 'ia', period: '', verification: '' },
]
for (const { course, period, verification } of credentials) {
  const info = document.querySelector('#' + course + ' .course-info')
  if (period) {
    const dates = document.createElement('small')
    dates.textContent = period
    info.prepend(dates)
  }
  if (verification.startsWith('https://')) {
    const certificate = info.querySelector('a').cloneNode(true)
    certificate.href = verification
    certificate.firstChild.textContent = 'Ver certificado'
    info.append(certificate)
  }
}
