# 6. Projetos interativos

[← Índice](README.md)

Os três projetos da seção "Projetos selecionados" podem ser **usados dentro do portfólio**. Clicar no cartão abre o projeto numa janela por cima da página.

## A janela de projetos

![Agenda aberta na janela de projetos](imagens/projeto-agenda-janela.jpg)

- É um `<dialog class="demo">` nativo do navegador, criado em `src/main.js`.
- O projeto carrega num `<iframe>` **só quando a janela abre**, e o iframe é **apagado quando ela fecha**. Nada fica rodando escondido.
- **Fechar:** botão ×, tecla Esc ou clique fora da janela.
- **Abrir em nova aba:** link no canto superior esquerdo, para ver o projeto em tela cheia.
- **Sem JavaScript,** os links dos cartões abrem o projeto normalmente, numa página.

## Máquina de reciclagem 3D

![Máquina 3D](imagens/maquina-pagina.jpg)

Simulador de uma máquina que recebe recicláveis, pesa, dá pontos e compacta. Na página só aparece a frase "Experimente, analise, interaja", e nenhum outro texto.

**O que dá para fazer:**

- **Reciclar** Plástico, Metal ou Papel. A tela da máquina mostra as etapas: início, depósito, pesagem, resultado com peso e pontos, compactação ou coleta e final. O recipiente guarda até 6 itens e depois é esvaziado.
- **Interior:** deixa a carcaça transparente para ver as peças.
- **Desmontar:** afasta as peças umas das outras (vista explodida).
- **Clicar numa peça** mostra o nome dela: tela, entrada, controlador ESP32, leitor de peso HX711, célula de carga, balança, sensor de presença, servo motor, comporta, recipiente, alimentação, carcaça, porta traseira e prensa.
- **Arrastar** gira a máquina. **Reiniciar** volta ao começo.

**Como é feita:**

| Arquivo | Papel |
|---|---|
| `maquina/index.html` | A página |
| `maquina/vite.config.js` | Build separado, saída em `dist/maquina` |
| `src/machine/main.tsx` | Estado da demonstração, botões e etapas |
| `src/machine/Scene.tsx` | O modelo 3D e as peças |
| `src/machine/CameraRig.tsx` | Câmera e enquadramento |
| `src/machine/Display.tsx` | A tela da máquina |
| `src/machine/motion.ts`, `gesture.ts` | Linha do tempo das etapas e gestos de arrastar |
| `src/machine/names.ts`, `types.ts` | Nomes das peças e tipos |
| `src/machine/roboto.woff` | Fonte usada na tela da máquina |

É o modelo real do simulador, **sem marca, login ou conexão com a internet**. Os pesos e pontos são valores de exemplo. A máquina tem um build separado para que o pacote dela, com React e Three.js (cerca de 1,2 MB antes da compressão), só seja baixado por quem abre o simulador.

## Agenda comercial

![Agenda recriada](imagens/agenda-pagina.jpg)

Recriação da agenda de um sistema comercial que o João Pedro fez para uma empresa. O nome e o logotipo da empresa **não aparecem**, e esta versão **não tem nenhuma ligação** com o sistema original.

- **Arquivo único:** `public/agenda/index.html`, com HTML, CSS e JavaScript juntos.
- **Abre já preenchida** com compromissos fictícios (visitas, reuniões, ligações e tarefas), sempre na **semana atual**.
- **Telas:** Visão geral, Agenda e Funil.
- **Visualizações:** dia, semana, mês e lista, com filtros por tipo e busca.
- **"Novo compromisso"** funciona, mas guarda tudo **só na memória da página**: ao fechar, volta ao exemplo.
- **Não se conecta a nada:** sem banco de dados, sem rede, sem login.

## Crava

Página de lançamento de um produto, com animações guiadas pela rolagem.

- Abre **ao vivo**, de https://cravabr.vercel.app/, dentro da janela de projetos.
- O código da Crava **não está** neste repositório. O portfólio só tem a imagem do cartão (`src/images/crava.webp`).
- **Ponto de atenção:** se o site da Crava passar a bloquear a exibição em iframe, ele deixa de abrir na janela. O link "Abrir em nova aba" continua funcionando.

## Imagens dos cartões

| Arquivo | Conteúdo |
|---|---|
| `src/images/machine.webp` | Máquina fechada e desmontada, capturada do próprio simulador |
| `src/images/agenda.webp` | Calendário mensal da recriação, com dados de exemplo |
| `src/images/crava.webp` | Abertura do site da Crava |

As imagens são **capturas reais** dos projetos, não montagens.
