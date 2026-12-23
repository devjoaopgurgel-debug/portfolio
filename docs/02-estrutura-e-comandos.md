# 2. Estrutura e comandos

[← Índice](README.md)

## Tecnologias

| Parte | Tecnologia |
|---|---|
| Página principal | HTML, CSS e JavaScript puro (módulos ES), empacotados com **Vite 7** |
| Escultura do topo | **Three.js 0.180** com um shader próprio |
| Máquina 3D | **React 19**, **React Three Fiber 9** e **Drei 10**, em TypeScript |
| Fontes | **Inter** (variável) e **Instrument Serif** itálico, via Fontsource, servidas pelo próprio site |
| Som | Web Audio API, gerado no navegador, sem arquivos de áudio |
| Hospedagem | **Vercel**, a partir da branch `main` |

## Pastas e arquivos

```
portfolio/
├── index.html              Página principal: todo o texto, links, projetos e cursos
├── src/
│   ├── main.js             Menu, compartilhar, revelação ao rolar, janela de projetos, barra de leitura
│   ├── intro.js            Controle da abertura (quando termina, pular)
│   ├── scene.js            Controle da escultura: carregar, girar, arrastar, teclado
│   ├── sculpture.js        Geometria e material da escultura (Three.js)
│   ├── ambience.js         Trilha sonora gerada no navegador e botão "Ativar som"
│   ├── style.css           Todo o visual do site, inclusive a abertura
│   ├── images/             Capas dos projetos e imagem da escultura (.webp)
│   ├── portraits/          Duas fotos do João Pedro, só recortadas (.webp)
│   └── machine/            Código da máquina 3D (React + TypeScript)
├── maquina/
│   ├── index.html          Página da máquina 3D
│   └── vite.config.js      Build separado da máquina, para o React não pesar na página principal
├── public/                 Copiado sem alteração para o site publicado
│   ├── agenda/index.html   Recriação da agenda comercial, em um arquivo só
│   ├── 404.html            Página "não encontrada"
│   ├── capa.jpg            Imagem que aparece ao compartilhar o link (1200×630)
│   ├── favicon.ico, favicon-32.png, apple-touch-icon.png, mark.svg   Ícones
│   ├── robots.txt, sitemap.xml
│   └── licenses/           Licenças das fontes e do Three.js
├── curriculo/index.html    Fonte do currículo (não é publicado)
├── scripts/
│   ├── curriculo.mjs       Gera o currículo em PDF com o Chrome
│   └── offline.mjs         Gera uma versão do site em um único arquivo HTML
├── docs/                   Esta documentação
├── vercel.json             Build, pasta de saída e cabeçalhos de segurança e cache
└── package.json
```

## Comandos

Precisa do **Node.js 22.12 ou mais novo**.

| Comando | O que faz |
|---|---|
| `npm ci` | Instala as dependências exatamente como no `package-lock.json` |
| `npm run dev` | Abre o site em modo de desenvolvimento, com recarga automática |
| `npm run build` | Gera o site final em `dist/`: primeiro a página principal, depois a máquina em `dist/maquina` |
| `npm run preview` | Serve a pasta `dist/` para conferir o resultado final |
| `npm run offline` | Cria `Joao-Pedro-Gurgel.html`, o site inteiro num arquivo só, com fontes e imagens embutidas |
| `node scripts/curriculo.mjs` | Gera o currículo em PDF (veja [Currículo](11-curriculo.md)) |

## Como o build funciona

1. `vite build --base=./` empacota `index.html` e tudo de `src/`. A escultura (`sculpture.js`) vira um arquivo separado, baixado só quando é usado.
2. `vite build --config maquina/vite.config.js` empacota a máquina 3D em `dist/maquina`, com o React só ali dentro.
3. A pasta `public/` é copiada como está, inclusive a agenda.
4. A Vercel roda `npm run build` e publica `dist/`.

Os arquivos em `assets/` e `maquina/assets/` têm um código no nome que muda a cada versão. Por isso a Vercel pode mandar o navegador guardá-los por um ano sem risco de mostrar uma versão velha.
