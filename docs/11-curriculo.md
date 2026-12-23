# 11. Currículo

[← Índice](README.md)

![Currículo, versão sem e-mail](imagens/curriculo-pagina.jpg)

## Onde fica

- **Fonte:** `curriculo/index.html`, uma página A4 com as mesmas fontes do site (Inter e Instrument Serif).
- **Gerador:** `scripts/curriculo.mjs`, que abre a página no Chrome instalado e imprime em PDF.
- **No site:** o currículo **não é publicado**. Foi retirado a pedido do João Pedro.

## Como gerar

| Comando | Resultado |
|---|---|
| `node scripts/curriculo.mjs` | `Curriculo-Joao-Pedro-Gurgel.pdf` na pasta do projeto, **sem e-mail** |
| `node scripts/curriculo.mjs "caminho/arquivo.pdf" email@exemplo.com` | Versão pessoal **com e-mail**, no caminho escolhido |

O e-mail entra no lugar do marcador `<!--email-->` só na hora de gerar. Ele **nunca** é salvo em `curriculo/index.html`. Os PDFs ficam fora do Git, pela regra `/*.pdf` do `.gitignore`, e o arquivo temporário `curriculo/.print.html` também.

## Conteúdo

1. **Cabeçalho:** "João Pedro Pereira *Gurgel*", a área ("Desenvolvimento web e automação com inteligência artificial"), WhatsApp, site e GitHub.
2. **Resumo:** um parágrafo.
3. **Projetos:** Agenda comercial (set.–dez. 2026), Máquina de reciclagem 3D (nov. 2026) e Crava (set.–out. 2026). O portfólio **não** entra como projeto.
4. **Conhecimentos:**
   - **Linguagens:** JavaScript, TypeScript, SQL, HTML e CSS.
   - **Ferramentas:** React, Next.js, Three.js, GSAP, Tailwind CSS, PostgreSQL e Git.
   - **Aprofundando:** Python, APIs REST, IA generativa e engenharia de prompts.
5. **Cursos:** iguais aos do site, por data, sem nota e sem situação, mais a trilha de estudos.

## Regras

- Tem que caber em **uma página**. Se crescer, diminua os espaçamentos no `<style>` do próprio arquivo.
- O nome completo é **João Pedro Pereira Gurgel**.
- Cursos e projetos seguem as mesmas regras do site (veja [Visão geral](01-visao-geral.md#regras-de-conteúdo)).
