# 9. Segurança, privacidade e acessibilidade

[← Índice](README.md)

## Segurança

O site é estático: não tem servidor próprio, banco de dados, login nem formulário. Isso já elimina a maior parte dos riscos.

### Cabeçalhos enviados pela Vercel

Definidos em `vercel.json` e válidos para todas as páginas:

| Cabeçalho | Valor | Para quê |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | O navegador não "adivinha" o tipo de um arquivo |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Sites externos recebem só o domínio de onde a pessoa veio, sem o caminho |
| `Content-Security-Policy` | `frame-ancestors 'self'; base-uri 'self'; object-src 'none'` | Outros sites não conseguem exibir o portfólio dentro deles. Também bloqueia plugins e a troca do endereço base |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | Nenhuma página pode pedir câmera, microfone ou localização |

### Revisão feita

- **Código:** não usa `innerHTML` com conteúdo vindo de fora, nem `eval`, nem nada parecido. Os links externos usam `rel="noopener noreferrer"`.
- **Histórico do Git:** nenhuma senha, chave ou token encontrada.
- **Imagens:** sem dados EXIF, como localização ou modelo do celular.
- **Dependências:** `npm audit` sem vulnerabilidades na data da revisão.
- **Código-fonte no ar:** o site publicado só serve o resultado do build. Arquivos como `src/main.js` respondem 404.

### Ponto de atenção

A janela de projetos abre a Crava, um site externo (`cravabr.vercel.app`). O iframe só exibe o site, sem dar a ele nenhum acesso ao portfólio.

## Privacidade

- **Sem rastreamento:** nada de cookies, Google Analytics, pixel de rede social nem fontes do Google.
- **Dados que ficam no navegador:** só a preferência de som (`jg-muted`, no `localStorage`). A agenda guarda os compromissos novos só na memória da página.
- **Contatos públicos, por escolha do João Pedro:** WhatsApp (85) 99717-4723, GitHub e o e-mail `dev.joaopgurgel@gmail.com`. O e-mail fica visível no rodapé e pode atrair spam.
- **O que não é publicado:** a versão do currículo com e-mail (os PDFs ficam fora do Git, pela regra `/*.pdf` do `.gitignore`).

## Acessibilidade

| Recurso | Como |
|---|---|
| Teclado | Tudo funciona com Tab, Enter, Esc e setas. O foco fica visível (`:focus-visible`) |
| Atalho | Link "Pular para os projetos", o primeiro a receber foco |
| Leitores de tela | Textos alternativos nas imagens, `aria-label` nos botões só com ícone e nas figuras interativas, `aria-expanded` no menu e `aria-haspopup="dialog"` nos projetos |
| Janela de projetos | `<dialog>` nativo: prende o foco dentro dela e devolve ao fechar |
| Movimento reduzido | Com `prefers-reduced-motion: reduce`, animações e transições são desligadas, a escultura não gira sozinha e a abertura aparece parada |
| Contraste | Texto claro sobre preto. O teste automático não acusou problemas de contraste |
| Idioma | `lang="pt-BR"` em todas as páginas |

O site, a agenda e a máquina passaram no **axe-core** (teste automático de acessibilidade) sem problemas.
