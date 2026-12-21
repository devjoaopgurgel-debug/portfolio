import './demos.css'

const dialog = document.querySelector('#demo')
const sample = dialog.querySelector('#sample')
const close = dialog.querySelector('button')
close.onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close()
}
dialog.onclose = () => sample.replaceChildren()

// Each small interaction is independent and starts fresh on opening the dialog.
export function showDemo({ art, name }) {
  document.querySelector('#demo-title').textContent = name
  const examples = { cube, calendar, layers, bars }
  examples[art]()
  dialog.showModal()
}

function cube() {
  sample.innerHTML = `
  <div class="playground ledger">
    <div class="scene-box" aria-hidden="true">
      <div class="crystal">${[0, 1, 2, 3, 4, 5].map((i) => `<i style="--side:${i}"></i>`).join('')}</div>
    </div>
    <div><span>Saldo</span><strong aria-live="polite">0 pts</strong>
    <button class="demo-action">Simular ciclo <b>+10</b></button></div>
  </div>
  <div class="receipts"><span>Extrato</span><ol><li>Simule um ciclo para registrar pontos.</li></ol></div>`
  let cycles = 0
  const crystal = sample.querySelector('.crystal')
  const statement = sample.querySelector('ol')
  sample.querySelector('button').onclick = () => {
    cycles++
    crystal.style.setProperty('--angle', cycles * 90 + 'deg')
    sample.querySelector('strong').textContent = cycles * 10 + ' pts'
    if (cycles === 1) statement.replaceChildren()
    const record = document.createElement('li')
    record.innerHTML = `Ciclo ${String(cycles).padStart(2, '0')} <b>+10 pts</b>`
    statement.prepend(record)
    if (statement.children.length > 3) statement.lastElementChild.remove()
  }
}

function calendar() {
  const entries = [
    ['09:00', 'Revisar proposta'],
    ['10:30', 'Reunião de planejamento'],
    ['14:00', 'Apresentar projeto'],
    ['16:30', 'Enviar orçamento'],
  ]
  const done = new Set([0])
  sample.innerHTML = `
    <div class="filter"><button aria-pressed="true">Todos</button><button aria-pressed="false">Pendentes</button><button aria-pressed="false">Concluídos</button></div>
    <div class="demo-tasks"></div>
    <div class="completion"><progress max="4"></progress><span aria-live="polite"></span></div>`
  const list = sample.querySelector('.demo-tasks')
  const filters = [...sample.querySelectorAll('.filter button')]
  let active = 0
  function update() {
    filters.forEach((item, i) => item.setAttribute('aria-pressed', String(i === active)))
    list.querySelectorAll('label').forEach((row, i) => {
      row.hidden = (active === 1 && done.has(i)) || (active === 2 && !done.has(i))
    })
    list.querySelector('p').hidden = !!list.querySelector('label:not([hidden])')
    sample.querySelector('progress').value = done.size
    sample.querySelector('.completion span').textContent = `${done.size} de 4 concluídos`
  }
  list.innerHTML =
    entries
      .map(
        ([time, title], i) =>
          `<label><input type="checkbox" ${done.has(i) ? 'checked' : ''}><time>${time}</time><span>${title}</span></label>`,
      )
      .join('') + '<p>Nenhum compromisso neste filtro.</p>'
  list.querySelectorAll('input').forEach(
    (input, i) =>
      (input.onchange = () => {
        if (input.checked) done.add(i)
        else done.delete(i)
        update()
        if (active !== 0) (list.querySelector('label:not([hidden]) input') ?? filters[active]).focus()
      }),
  )
  filters.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        active = i
        update()
      }),
  )
  update()
}

function layers() {
  sample.innerHTML = `
    <div class="compare" style="--poster:url('${new URL('./art/2.webp', document.baseURI).href}')">
      <div class="poster revision"><span>V02</span><b>Órbita</b><i></i></div>
      <div class="poster original"><span>V01</span><b>Órbita</b><i></i></div>
      <div class="divider"><span>↔</span></div>
      <input type="range" min="0" max="100" value="50" aria-label="Comparar versões do cartaz">
    </div>
    <p class="compare-note">Arraste para comparar as versões.</p>`
  const slider = sample.querySelector('input')
  slider.oninput = () => slider.parentElement.style.setProperty('--split', slider.value + '%')
}

function bars() {
  const series = [
    [5, 8, 6, 10, 9, 6, 4],
    [7, 4, 9, 6, 8, 4, 2],
  ]
  const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
  sample.innerHTML = `
    <div class="filter"><button>Total</button><button>Unidade A</button><button>Unidade B</button></div>
    <div class="chart playground">
      <strong aria-live="polite"></strong>
      <div class="columns">${days.map((day) => `<div><i></i><span>${day}</span></div>`).join('')}</div>
    </div>`
  const filters = [...sample.querySelectorAll('button')]
  function update(index) {
    const values = index ? series[index - 1] : series[0].map((v, i) => v + series[1][i])
    filters.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)))
    sample.querySelector('strong').textContent = values.reduce((a, b) => a + b, 0) + ' pedidos na semana'
    sample.querySelectorAll('.columns i').forEach((bar, i) => {
      bar.style.height = values[i] * 4 + '%'
      bar.textContent = values[i]
    })
  }
  filters.forEach((btn, i) => (btn.onclick = () => update(i)))
  update(0)
}
