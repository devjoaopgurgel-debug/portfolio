# João Pedro Gurgel

Portfólio em português feito com JavaScript, Three.js, Canvas 2D e Web Audio. A página usa recursos locais. Não precisa de chaves de API, banco de dados ou serviços de terceiros.

## Executar

Use Node.js 22.12 ou mais recente e npm. Na pasta do projeto, execute `npm ci` e depois `npm run dev`. Abra o endereço HTTP impresso no terminal.

## GitHub e Vercel

Importe o repositório no painel da Vercel e use a raiz do projeto. O arquivo `vercel.json` seleciona Vite, executa `npm run build` e publica `dist`. Não são necessárias variáveis de ambiente. Com o GitHub conectado, a Vercel publica as atualizações da branch de produção.

## Versão offline

Use `npm run offline` para criar `Joao-Pedro-Gurgel.html`. Abra o arquivo direto no navegador. As fontes, os scripts e as imagens estão incorporados.

## Conteúdo

- A apresentação e os cursos estão em `index.html`. Os retratos recortados em proporção 4 por 5 podem ser incluídos em `src/portraits` com os nomes `01-preta.png` e `02-branca.png`. Sem esses arquivos o site exibe o globo. As experiências anonimizadas e as ilustrações ficam em `src/experience.js`. As datas indicam meses de atividade nos projetos. As demonstrações em `src/demos.js` usam somente dados de exemplo e são reinicializadas a cada abertura.
- As áreas, trilhas de referência e tecnologias ficam em `src/content.js`. O conjunto `knowledge` identifica os itens em Conhecimentos. Os demais itens estão no grupo Em estudo. Para mudar um item de grupo, inclua ou remova o nome exato nesse conjunto.
- Os estilos e os pontos de ajuste para telas menores estão em `src/style.css`.
- O arquivo `src/main.js` controla a navegação, o compartilhamento e o globo de partículas. A trilha sonora é sintetizada em `src/ambience.js`. A abertura e a interação com as esculturas ficam em `src/scene.js`, e a geometria e os reflexos estão em `src/sculpture.js`.

## Interação

A abertura é exibida uma vez por sessão da aba. O botão Pular intro e a tecla Esc encerram a abertura. A opção Rever intro permite reproduzi-la de novo. O site respeita a preferência de movimento reduzido. A trilha começa automaticamente quando o navegador permite. Os botões da introdução e do cabeçalho compartilham a preferência de som salva no navegador.

Arraste a escultura ou use as setas do teclado com a escultura em foco. Um clique duplo ou Enter restaura a posição. Em dispositivos com renderização por software, o modelo 3D é ativado sob demanda. Sem WebGL 2, a página utiliza as imagens das quatro esculturas de `public/art`.

As licenças das bibliotecas visuais e fontes distribuídas acompanham o projeto em `public/licenses`.

## Formação e abertura

As sete semanas são uma sugestão de estudo. Os cursos de João têm referências externas independentes. Para publicar uma data ou certificado confirmado, preencha `period` e `verification` (URL pública HTTPS) em `credentials` no arquivo `src/content.js`. Os campos vazios ficam ocultos.

A sequência inicial é desenhada em `src/portal.js`. Acesse `/?intro=1` para repetir a abertura, respeitando as preferências de redução de movimento. A opção “Rever intro” permite iniciá-la manualmente.

A página auxiliar `/recortes.html` produz um ZIP com os recortes localmente no navegador. Ela não recebe nem armazena as fotos no servidor.
