# João Pedro Gurgel

Portfólio em português com uma galeria de imagens, apresentação pessoal, formação e contato direto pelo WhatsApp e GitHub.

## Desenvolvimento

Use Node.js 22.12 ou superior. Execute `npm ci` e `npm run dev`. Para testar a versão otimizada, use `npm run build` e `npm run preview`. O projeto Vite é publicado pela Vercel a partir de `main`, com saída em `dist`. Não usa variáveis de ambiente.

O comando `npm run offline` produz o arquivo independente `Joao-Pedro-Gurgel.html`. As fontes, imagens e scripts são incorporados. Os links externos dependem de conexão.

## Conteúdo e imagens

- A apresentação, os contatos, os projetos e os cursos ficam em `index.html`. Os meses indicam atividade nos projetos. O link da formação leva à Escola Virtual da Fundação Bradesco.
- A galeria em `src/images` reúne ilustrações das interfaces com dados de exemplo, uma composição do projeto da bancada e o modelo de reciclagem sem marcas. A imagem de compartilhamento está em `public/capa.jpg`.
- A seção Sobre mim usa os dois retratos em `src/portraits` (apenas recortados, sem retoques).
- A abertura em `src/intro.js` forma o nome com partículas em um canvas 2D. Aparece uma vez por sessão, pode ser pulada com o botão, um clique, Esc ou Enter, e é omitida com movimento reduzido.
- A escultura em `src/sculpture.js` usa Three.js. Em celulares e computadores com renderização por software, a página carrega primeiro uma imagem do mesmo modelo e ativa o 3D na interação. Setas giram o modelo, Enter restaura a posição. A galeria aceita gestos, setas e Esc.
- A trilha de `src/ambience.js` usa Web Audio e respeita o bloqueio de reprodução automática e a preferência de silêncio. Licenças de fontes e do Three.js estão em `public/licenses`.
