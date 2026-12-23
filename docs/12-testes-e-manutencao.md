# 12. Testes e manutenção

[← Índice](README.md)

## Verificações feitas antes de cada publicação

Os testes foram feitos com o Chrome controlado por script (Playwright), sobre a pasta `dist/` servida localmente com os mesmos cabeçalhos do `vercel.json`. Os scripts de teste **não estão neste repositório**. A lista abaixo serve de roteiro para repetir os testes, à mão ou com uma ferramenta.

| Verificação | O que confere | Resultado esperado |
|---|---|---|
| A abertura nunca prende | 7 casos: script lento, script com erro 404, script travado, com e sem clique, carregamento normal | O site fica livre em todos |
| Janela de projetos | Os 3 projetos abrem e fecham pelo botão, pelo Esc e pelo clique fora | Fecha em poucos milissegundos e o iframe some |
| Acessibilidade | axe-core no site, na agenda e na máquina | Nenhum problema |
| Telas estreitas | Larguras de 1440, 375 e 320 px | Sem rolagem lateral e nada cortado |
| Agenda | Abre preenchida e na semana atual. Criar um compromisso funciona | Sem erros no console |
| Desempenho | Celular simulado com processador 4 vezes mais lento | Abertura lisa (veja [Desempenho](08-desempenho.md)) |
| No ar | `/`, `/agenda/` e `/maquina/` respondem 200 e `/nao-existe` responde 404 | Cabeçalhos de segurança presentes |

## Como fazer as mudanças mais comuns

Depois de qualquer mudança: rode `npm run build` e `npm run preview`, confira no computador e no celular e publique com `git push origin HEAD:main HEAD`.

### Trocar um texto

Quase todo o texto está em `index.html`. Mantenha o padrão dos títulos: uma palavra em Inter e uma em `<em>`, que sai em Instrument itálico.

### Adicionar um curso concluído

1. Confirme que existe **certificado ou validação oficial**.
2. Em `index.html`, dentro de `<div class="education">`, copie um bloco `<a class="course">` e troque o ano, o nome, a instituição e o link.
3. Mantenha a ordem por data, do mais antigo para o mais novo.
4. Se o curso estava na "Trilha de estudos", tire de lá.
5. Atualize também `curriculo/index.html`.

### Adicionar um curso à trilha de estudos

Em `<div class="next upcoming">`, copie um `<li>` e troque o nome e o link.

### Adicionar um projeto

1. Faça uma captura real do projeto, salve em `.webp` na pasta `src/images/` e mantenha o arquivo abaixo de cerca de 150 KB.
2. Em `index.html`, dentro de `<div class="gallery">`, copie um `<article>`:
   - `data-demo` com o endereço que abre na janela;
   - `<img>` com `alt` descritivo, `width`, `height` e `loading="lazy"`;
   - título `<h3>` e a lista `<ul class="stack">` de tecnologias.
3. Lembre: sem nome ou logotipo de cliente. Se o site do projeto bloquear iframe, ele não abre na janela. Nesse caso, deixe só o link.
4. Atualize "Aprendido na prática" e o currículo, se fizer sentido.

### Trocar uma foto

Salve o recorte em `src/portraits/` como `.webp`, com tamanho parecido com o atual, e ajuste `width` e `height` no `<img>`. Só recorte: não altere a pessoa.

### Trocar o endereço do site

Veja a lista em [Publicação e domínio](10-publicacao-e-dominio.md#endereços).

### Atualizar dependências

```
npm outdated
npm update
npm audit
npm run build
```

Teste a escultura e a máquina depois de atualizar o `three` ou o `@react-three/*`, porque mudanças nessas bibliotecas podem alterar o visual.

## Pontos de atenção conhecidos

- **Crava:** depende do site externo aceitar iframe.
- **Domínio is-a.dev:** aguardando aprovação (veja [Publicação e domínio](10-publicacao-e-dominio.md)).
- **E-mail público no rodapé:** pode receber spam.
- **Testes automáticos:** os scripts não estão no repositório. Um próximo passo seria versioná-los numa pasta `tests/`.
