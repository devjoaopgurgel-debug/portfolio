# 7. Design e identidade

[← Índice](README.md)

## Cores

Definidas no `:root` de `src/style.css`.

| Uso | Cor |
|---|---|
| Fundo | `#000` (preto) |
| Texto principal | `#f4f3ef` (branco quente) |
| Texto secundário | `--muted: #a8a7a5` |
| Linhas e bordas | `--line: #282828` |
| Destaque | `--blue: #6ea8ff` (azul): barra de leitura, links, brilho do nome |
| Tom quente | `--warm: #e3ccb0` |
| WhatsApp | `#25d366` e `#0f8a43` (verdes da marca, só no ícone) |

A regra é **fundo preto, pouca cor**. O azul aparece em detalhes, nunca em blocos grandes.

## Fontes

| Fonte | Onde | Arquivo |
|---|---|---|
| **Inter** (variável, de 100 a 900) | Todo o texto | `@fontsource-variable/inter` |
| ***Instrument Serif*** itálico | Palavras de destaque: *Gurgel*, *selecionados*, *conversar?*, *estudos* | `@fontsource/instrument-serif` |
| Roboto | Só na tela da máquina 3D | `src/machine/roboto.woff` |

As fontes são servidas pelo próprio site, sem Google Fonts, e usam `font-display: swap`: o texto aparece na hora, com uma fonte do sistema, até a fonte certa carregar. As licenças estão em `public/licenses/`.

**Padrão dos títulos:** uma palavra em Inter, firme, seguida de uma palavra em Instrument itálico. Exemplos: "Projetos *selecionados*", "Cursos e *estudos*", "Vamos *conversar?*".

## Símbolo e ícone da aba

<img src="../public/apple-touch-icon.png" alt="Ícone do site" width="96" />

- **Símbolo:** dez elipses iguais giradas de 18 em 18 graus em volta do mesmo centro. Formam um anel que lembra a escultura. Arquivo: `public/mark.svg`.
- **Ícone da aba** (`favicon.ico` com 16, 32 e 48 px, e `favicon-32.png`): o símbolo branco sobre um **quadrado preto arredondado**. O fundo escuro existe porque um traço claro sem fundo some nas abas claras do navegador.
- **Ícone do iPhone** (`apple-touch-icon.png`, 180 px): o mesmo, quadrado.
- Os links dos ícones terminam em `?v=2`, para o navegador buscar a versão nova em vez de usar a antiga guardada.
- **Título da aba:** "Portfólio — João Pedro".

## Imagem de compartilhamento

![Imagem que aparece ao compartilhar o link](../public/capa.jpg)

`public/capa.jpg` (1200×630) aparece quando o link é enviado no WhatsApp, LinkedIn e outras redes. As marcações `og:` e `twitter:` ficam no `<head>` do `index.html`.

## Fotos

| Arquivo | Onde aparece | Tratamento |
|---|---|---|
| `src/portraits/01-preta.webp` | Sobre mim | Só recortada |
| `src/portraits/smile.webp` | Contato | Recortada, ampliada e com um pouco mais de nitidez, sem alterar a pessoa |

**Regra:** fotos podem ser recortadas, nunca alteradas. Nada de trocar fundo, afinar rosto ou gerar imagem com IA a partir delas.

## Movimento

- **Entradas ao rolar:** os blocos com `data-reveal` sobem 24 px e aparecem em 0,6 s quando entram na tela.
- **Topo:** depois da abertura, o nome sobe linha por linha e a escultura gira até a posição final.
- **Sobre mim:** a foto se abre conforme a rolagem.
- **Faixa de tecnologias:** corre sem parar.
- **Movimento reduzido:** com essa opção ligada no sistema, todas as animações e transições são desligadas.

## Som

Botão **"Ativar som"** na barra do topo (`src/ambience.js`).

- **O que toca:** uma trilha calma de acordes, **gerada ao vivo pelo navegador** com a Web Audio API. Não existe arquivo de música, e por isso não há direito autoral de terceiros.
- **Quando toca:** os navegadores só permitem som depois de uma ação da pessoa, então ele começa no primeiro clique ou toque.
- **Desligar:** a escolha fica guardada no navegador (`localStorage`, chave `jg-muted`) e é respeitada na próxima visita.
- **Volume:** um limitador deixa a trilha alta sem distorcer.
- **Animação:** o ícone de equalizador mexe enquanto toca.
