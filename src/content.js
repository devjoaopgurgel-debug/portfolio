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
  [
    'Horários sem conflito',
    'Lógica de Programação',
    'Detectar quando dois compromissos se sobrepõem, mesmo que comecem em horários diferentes.',
    'CS50x · Introduction to Computer Science',
    'https://cs50.harvard.edu/x/',
  ],
  [
    'A semana em uma tela',
    'Fundamentos de Desenvolvimento Web',
    'Desenhar uma visão semanal que se transforme em lista no celular.',
    'Aprendendo desenvolvimento web · MDN',
    'https://developer.mozilla.org/pt-BR/docs/Learn_web_development',
  ],
  [
    'Da agenda ao relatório',
    'Bancos de Dados e SQL',
    'Consultar os compromissos de cada dia e contar quantos ainda estão pendentes.',
    'CS50 · Introduction to Databases with SQL',
    'https://cs50.harvard.edu/sql/',
  ],
  [
    'Calendários conectados',
    'Integração de Sistemas e APIs',
    'Sincronizar alterações de horário pela API sem duplicar eventos.',
    'FastAPI · Tutorial e guia de usuário',
    'https://fastapi.tiangolo.com/pt/tutorial/',
  ],
  [
    'Lembretes na hora certa',
    'Automação de Processos Empresariais',
    'Programar um lembrete em Python e cancelar o envio se a reunião for desmarcada.',
    'Automate the Boring Stuff with Python',
    'https://automatetheboringstuff.com/',
  ],
  [
    'Da reunião à tarefa',
    'Inteligência Artificial Generativa',
    'Transformar anotações de uma reunião simulada em tarefas para revisão.',
    'LLM Course · Introdução',
    'https://huggingface.co/learn/llm-course/pt/chapter1/1',
  ],
  [
    'Um assistente que pergunta',
    'Engenharia de Prompts',
    'Testar instruções para que o assistente peça uma data quando o pedido não indicar um prazo.',
    'Prompt Engineering Guide',
    'https://www.promptingguide.ai/pt',
  ],
]
document.querySelector('#reading').innerHTML = reading
  .map(
    ([name, topic, challenge, title, href], i) => `
  <li>
    <details ${i === 0 ? 'open' : ''}>
      <summary>
        <span class="week" aria-label="Semana ${i + 1}">0${i + 1}</span>
        <strong>${name}<small>${topic}</small></strong>
        <i aria-hidden="true"></i>
      </summary>
      <div>
        <p>${challenge}</p>
        <a href="${href}" target="_blank" rel="noopener noreferrer">${title}
          <svg aria-hidden="true"><use href="#arrow"/></svg>
        </a>
      </div>
    </details>
  </li>`,
  )
  .join('')
