# 10. Publicação e domínio

[← Índice](README.md)

## Como o site vai ao ar

1. O código fica no GitHub: `devjoaopgurgel-debug/portfolio`.
2. A **Vercel** está ligada ao repositório e publica a branch **`main`** sozinha a cada `git push`.
3. A Vercel roda `npm run build` e publica a pasta `dist/` (veja `vercel.json`).
4. Em cerca de 40 a 50 s a versão nova está no ar.

O trabalho é feito na branch `claude/portfolio-3d` e enviado para as duas ao mesmo tempo:

```
git push origin HEAD:main HEAD
```

**Não há variáveis de ambiente nem segredos** no projeto.

## Endereços

| Endereço | Situação |
|---|---|
| **https://joaopgurgel.vercel.app** | Endereço principal, usado em todo o site |
| https://joao-pedro-gurgel.vercel.app | Endereço antigo, que redireciona para o principal |
| https://joaopereira.is-a.dev | **Pedido em análise** (veja abaixo) |

O endereço principal aparece em vários lugares, que precisam mudar juntos se ele trocar:

- `index.html`: `canonical`, `og:url`, `og:image` e os dados estruturados (JSON-LD);
- `public/robots.txt` e `public/sitemap.xml`;
- `scripts/offline.mjs`;
- `curriculo/index.html`.

## Domínio grátis `joaopereira.is-a.dev`

O [is-a.dev](https://is-a.dev) dá subdomínios grátis para portfólios de desenvolvedores. O pedido é feito por um Pull Request no repositório deles.

### O que já foi feito

1. **Na Vercel:** o domínio `joaopereira.is-a.dev` foi adicionado ao projeto, ligado à produção, sem redirecionar para `www`. Ele aparece como "Verification Required" até o DNS existir.
2. **No GitHub:** foi feita a cópia (fork) `devjoaopgurgel-debug/register`, com dois arquivos:
   - `domains/joaopereira.json`: registro **A** apontando para `216.198.79.1` (Vercel), com o usuário do GitHub e o e-mail de contato;
   - `domains/_vercel.joaopereira.json`: registro **TXT** de verificação pedido pela Vercel.
3. **Pull Request** aberto pelo próprio João Pedro: [is-a-dev/register#67110](https://github.com/is-a-dev/register/pull/67110). As 4 verificações automáticas passaram.

O is-a.dev **não aceita pedidos feitos por IA**, e quem faz o pedido aceita os termos, inclusive ter pelo menos 13 anos. Por isso o texto e o envio do Pull Request foram feitos pelo João Pedro.

### O que fazer quando aprovarem

1. Conferir se https://joaopereira.is-a.dev abre o site.
2. Na Vercel, conferir se o domínio deixou de mostrar "Verification Required".
3. Trocar o endereço principal em todos os lugares da lista acima.
4. Gerar o currículo de novo e publicar.

### Se pedirem ajuste

O revisor comenta no próprio Pull Request, e o GitHub avisa por e-mail. A resposta e os ajustes devem ser feitos pelo João Pedro.
