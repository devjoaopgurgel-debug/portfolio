# 3. Páginas e seções

[← Índice](README.md)

O site é **uma página só** (`index.html`), mais três páginas auxiliares: a máquina 3D (`/maquina/`), a agenda (`/agenda/`) e a página de erro (`404.html`).

![Página inteira, do topo ao rodapé](imagens/site-pagina-inteira.jpg)

## Ordem da página

| # | Parte | Âncora | Arquivo principal |
|---|---|---|---|
| 0 | Abertura | — | [Abertura](04-abertura.md) |
| 1 | Barra do topo | — | `index.html`, `src/main.js` |
| 2 | Topo (apresentação e escultura) | `#inicio` | `index.html`, `src/scene.js` |
| 3 | Projetos | `#atuacao` | `index.html`, `src/main.js` |
| 4 | Sobre mim | `#sobre` | `index.html`, `src/main.js` |
| 5 | Faixa de tecnologias | `#tecnologias` | `index.html`, `src/style.css` |
| 6 | Formação | `#formacao` | `index.html` |
| 7 | Contato e rodapé | `#contato` | `index.html`, `src/main.js` |

## 1. Barra do topo

- **Símbolo** do site à esquerda (os anéis), que volta ao início.
- **Menu:** Projetos, Sobre mim, Formação e Contato. A seção em que a pessoa está fica destacada.
- **Ativar som:** liga e desliga a trilha (veja [Design e identidade](07-design-e-identidade.md#som)).
- **GitHub:** botão com o logotipo.
- **No celular,** o menu vira um botão com duas linhas, que abre e fecha a lista. Fecha também com Esc ou com um toque fora.
- **Barra de leitura:** uma linha azul embaixo da barra mostra quanto da página já foi lido.

## 2. Topo

![Topo no computador](imagens/site-topo-computador.jpg)

- Selo **"Aberto a oportunidades"**, com um ponto que pulsa.
- Nome em duas linhas: **João Pedro** (Inter) e ***Gurgel*** (Instrument Serif itálico).
- Frase: "Desenvolvo sistemas para a web e uso inteligência artificial para automatizar o que é repetitivo."
- Botões **Ver projetos** (desce até os projetos) e **WhatsApp**, com mensagem pronta: "Olá, João Pedro! Vi seu portfólio."
- À direita, a **escultura de metal** interativa (veja [Escultura 3D](05-escultura-3d.md)).

Ao terminar a abertura, o nome sobe linha por linha, o texto aparece e a escultura gira até a posição final.

## 3. Projetos

![Seção de projetos](imagens/site-projetos.jpg)

Três cartões, cada um com imagem, título e as tecnologias usadas. Clicar na imagem ou em "Experimentar" abre o projeto numa **janela por cima da página** (veja [Projetos interativos](06-projetos-interativos.md)).

1. **Máquina de reciclagem 3D**: cartão maior, em destaque.
2. **Agenda comercial**: Next.js, TypeScript e PostgreSQL.
3. **Crava**: Next.js, GSAP e Tailwind CSS.

Abaixo, a nota: "Projetos reais. A agenda é uma recriação com dados de exemplo."

## 4. Sobre mim

![Seção sobre mim](imagens/site-sobre-mim.jpg)

- A seção **fica presa na tela** enquanto a pessoa rola. A foto de camisa preta vai se abrindo, como um recorte que cresce, e aparece o título "Prazer, *João Pedro.*". O efeito usa a variável CSS `--o`, calculada em `src/main.js`.
- Depois vêm dois parágrafos curtos sobre a trajetória e três fatos:
  - **Foco:** sistemas web e IA aplicada.
  - **Agora:** automação de processos.
  - **Aprofundando:** APIs REST e IA generativa.

## 5. Faixa de tecnologias

Uma faixa que corre sozinha da direita para a esquerda:

- **Usadas nos projetos,** em letra cheia: JavaScript, TypeScript, HTML5, CSS3, SQL, React, Next.js, Three.js, GSAP, PostgreSQL e Git.
- **Em estudo,** só com o contorno, em itálico: Python, APIs REST, IA generativa e engenharia de prompts.

Uma legenda logo abaixo explica a diferença ("Aprofundando"). Com "reduzir movimento" ligado, a faixa fica parada.

## 6. Formação

![Seção de formação](imagens/site-formacao.jpg)

- **Cursos concluídos**, do mais antigo para o mais novo, só com ano e instituição:
  1. 2025 · Inteligência Artificial para Pequenas e Médias Empresas, Fundação Bradesco.
  2. 2026 · AI-900 Fundamentos de IA no Azure, Fundação Bradesco e Microsoft.
- **Trilha de estudos:** os próximos cursos, todos da Fundação Bradesco, com link para a página de cada um. Inclui Banco de Dados e Python, que foram iniciados mas não concluídos.
- **Aprendido na prática:** cada tema ligado ao projeto em que foi aplicado:

  | Tema | Projeto |
  |---|---|
  | Desenvolvimento web | Crava |
  | Bancos de dados e SQL | Agenda comercial |
  | Integração de sistemas e APIs | Máquina de reciclagem |
  | Automação de processos | Agenda comercial |
  | Lógica de programação | Máquina de reciclagem |

Nenhum curso mostra nota, porcentagem ou situação ("concluído", "em andamento"). Foi pedido do João Pedro.

## 7. Contato e rodapé

![Seção de contato](imagens/site-contato.jpg)

- Título "Vamos *conversar?*" e a frase "Tem um projeto, uma ideia ou uma vaga? Me chama."
- Foto de camisa branca, recortada num formato arredondado, com o balão "Bora trocar uma ideia?".
- Três contatos: **WhatsApp** (botão principal), **GitHub** e o **e-mail** `dev.joaopgurgel@gmail.com`. Os ícones são desenhos SVG do próprio site.
- **Rodapé:**
  - "© 2026 · Site desenvolvido por João Pedro Pereira Gurgel".
  - **Rever abertura:** abre `./?intro`.
  - **Compartilhar:** usa o compartilhamento do celular ou, no computador, copia o link.
  - **Voltar ao início.**

## Páginas auxiliares

| Página | Endereço | Para quê |
|---|---|---|
| Máquina 3D | `/maquina/` | O simulador, que também abre na janela de projetos |
| Agenda | `/agenda/` | A recriação da agenda, que também abre na janela de projetos |
| Erro 404 | qualquer endereço que não existe | "Página não encontrada" e um botão para voltar ao portfólio |

![Página 404](imagens/pagina-404.jpg)
