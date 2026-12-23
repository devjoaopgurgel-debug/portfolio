# João Pedro Gurgel

Portfólio em português com projetos interativos, apresentação pessoal, formação e contato direto pelo WhatsApp e GitHub.

**Documentação completa:** [`docs/`](docs/README.md), com todas as partes do site, da abertura e da escultura 3D até a publicação e o domínio.

## Desenvolvimento

Use Node.js 22.12 ou superior. Execute `npm ci` e `npm run dev`. Para testar a versão otimizada, use `npm run build` e `npm run preview`. O projeto Vite é publicado pela Vercel a partir de `main`, com saída em `dist`. Não usa variáveis de ambiente.

O comando `npm run offline` produz o arquivo independente `Joao-Pedro-Gurgel.html`. As fontes, imagens e scripts são incorporados. Os links externos dependem de conexão.

## Conteúdo e imagens

- A apresentação, os contatos, os projetos e os cursos ficam em `index.html`. Em Formação, os cursos concluídos e os próximos ficam em blocos separados.
- O currículo é editado em `curriculo/index.html` e gerado com `node scripts/curriculo.mjs` (usa o Chrome instalado). Ele não é publicado no site.
- A máquina 3D (`src/machine`, página `maquina/`) é o modelo real do simulador, sem marca, login ou rede. É compilada separadamente para não pesar na página principal.
- A Crava abre ao vivo de https://cravabr.vercel.app/ dentro do portfólio; se aquele site bloquear iframes, o botão deixa de funcionar.
- As capas em `src/images` são da Crava, da agenda recriada e da máquina.
- `public/agenda/index.html` é uma recriação independente da agenda. Abre com os mesmos compromissos fictícios da capa, sempre na semana atual, não se conecta a nenhum sistema e guarda tudo só na memória da página.
- Os retratos em `src/portraits` são recortes das fotos originais; o do Contato foi ampliado e ganhou nitidez, sem alterar a pessoa. Um abre com a rolagem em Sobre mim, o outro fica no Contato.
- A abertura (`src/intro.js` e o bloco Intro de `src/style.css`) desenha o símbolo do site, sobe o nome e abre como uma cortina. É só CSS, sem 3D, para rodar leve no celular. Toca a cada visita e a cada recarga, dura cerca de 2 s e some com um clique, um toque, Esc ou Enter. Com movimento reduzido, aparece parada por menos de 1 s.
- A escultura em `src/sculpture.js` usa Three.js. Em celulares e computadores com renderização por software, a página carrega primeiro uma imagem do mesmo modelo e ativa o 3D na interação. Setas giram o modelo, Enter restaura a posição. Os projetos abrem em uma janela, que fecha com o botão, Esc ou um clique fora.
- A trilha de `src/ambience.js` usa Web Audio e respeita o bloqueio de reprodução automática e a preferência de silêncio. Licenças de fontes e do Three.js estão em `public/licenses`.
