# 8. Desempenho

[← Índice](README.md)

## Tamanho do que é baixado

Números do build de 23/12/2026, antes da compressão que a Vercel aplica.

| Arquivo | Tamanho | Quando é baixado |
|---|---|---|
| JavaScript da página | 9 KB | Sempre |
| CSS da página | 17 KB | Sempre |
| Fontes (Inter + Instrument) | 68 KB | Sempre |
| Imagem da escultura | 135 KB | Sempre (é a primeira imagem do topo) |
| Fotos e capas dos projetos | cerca de 300 KB | Ao rolar até elas (`loading="lazy"`) |
| Three.js + escultura | 457 KB | Só no computador, 1,25 s depois de abrir, ou quando alguém toca na escultura |
| Máquina 3D (React + Three.js) | 1,25 MB | Só quando alguém abre a máquina |

No celular, a primeira visita baixa só o necessário: página, fontes e imagens.

## Medições

Feitas com o Chrome controlado por script, simulando um celular comum: tela de 390×844, **processador 4 vezes mais lento** e rede 4G (150 ms de latência, cerca de 1,6 Mbit/s).

### Tempo até o site aparecer

| Situação | Abertura 3D original | Abertura 3D encurtada (22/12) |
|---|---|---|
| Celular no 4G | 9,3 s | **cerca de 2,3 s** |

A abertura atual, só em CSS, termina 1,5 s depois de o script carregar e não depende do 3D. O tempo total dela não foi medido à parte.

### Fluidez da abertura

Quadros desenhados nos primeiros 4 s (quanto mais, mais lisa a animação):

| Versão | Quadros | Pior travada |
|---|---|---|
| Abertura 3D antiga | cerca de 90 | 933 ms |
| Nova abertura, antes da correção de layout | cerca de 125 a 140 | 683 ms |
| **Atual, no ar** | **cerca de 165 a 190** | as pausas que restam acontecem com a tela preta parada |

## O que deixava lento e como foi resolvido

1. **Abertura em 3D.** Precisava baixar e montar uma cena Three.js antes de começar.
   → Trocada por uma animação só em CSS (veja [Abertura](04-abertura.md)).
2. **Layout da página inteira durante a animação.** O navegador calculava a página longa enquanto a abertura rodava, e isso custava quase 1 s de processador num celular lento.
   → `content-visibility: hidden` em `header` e `main` enquanto a abertura toca. A página é montada uma vez, atrás da tela preta.
3. **Barra de leitura medindo cedo demais.** `onScroll()` rodava assim que o script carregava e forçava o cálculo da página inteira antes das fontes.
   → Agora só roda depois da abertura (`introDone.then(...)`).
4. **3D no celular.** Celulares sofrem com WebGL contínuo.
   → No celular a escultura é uma imagem até a pessoa tocar nela.

## O que foi testado e **não** ficou

`content-visibility: auto` nas seções abaixo da primeira tela. Não melhorou as medições e podia fazer a rolagem pular. Foi desfeito.

## Cache

- Arquivos com código no nome (`/assets/*`, `/maquina/assets/*`) ficam guardados no navegador por **1 ano** (`Cache-Control: immutable`, no `vercel.json`).
- `index.html` e as páginas não têm esse cache, então uma versão nova aparece assim que é publicada.
