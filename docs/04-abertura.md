# 4. Abertura

[← Índice](README.md)

![Três momentos da abertura](imagens/abertura-sequencia.jpg)

## O que a pessoa vê

1. **Tela preta.** Os dez anéis do símbolo do site se desenham, girando enquanto crescem.
2. **"João Pedro"** sobe de baixo para cima, e logo depois ***Gurgel***, com um brilho azul que passa pelas letras.
3. Aparece **"Sistemas · IA · Automação"**, em letras pequenas e espaçadas.
4. A tela preta **sobe como uma cortina** e revela o site, que já começa a própria entrada.

**Duração:** cerca de 1,5 s até a cortina começar a subir, mais 0,75 s de subida.

## Quando aparece

- **Toda vez** que a pessoa abre o link ou recarrega a página (F5).
- **Pular:** um clique ou toque em qualquer lugar, Esc, Enter ou a barra de espaço.
- **Movimento reduzido ligado no sistema:** nada se mexe. A abertura aparece parada por menos de 1 s.

## Como é feita

| Arquivo | Papel |
|---|---|
| `index.html` (bloco `#intro`) | O SVG com os dez anéis, o nome e a frase |
| `index.html` (script no `<head>`) | Liga a abertura (classe `intro` no `<html>`) e garante que ela suma em 2,6 s se o JavaScript falhar |
| `src/style.css` (bloco "Intro") | Todas as animações: desenho dos anéis (`stroke-dashoffset`), subida do nome, brilho, frase e cortina |
| `src/intro.js` | Decide quando termina e permite pular |

### Sequência técnica do fim

1. `finish()` adiciona a classe `closing` ao `#intro`, que mantém a tela preta visível.
2. Tira a classe `intro` do `<html>`. A página por baixo é montada **nesse momento**, ainda escondida.
3. Dois quadros depois, adiciona `leaving`, e a cortina sobe.
4. Em 0,9 s o `#intro` é removido do HTML.

## Por que é só CSS

A primeira versão era uma cena 3D em Three.js, com partículas que formavam a escultura e a câmera atravessando o anel. Ela tinha três problemas no celular:

- **Peso:** precisava baixar a biblioteca 3D antes de começar.
- **Demora:** levava 9,3 s até o site aparecer num celular com 4G.
- **Travadas:** até quase 1 s de tela congelada num celular mais lento.

Foi substituída por esta versão, que só anima `transform`, `opacity` e traços de SVG. Essas propriedades são baratas para o navegador. O arquivo `intro3d.js` foi apagado.

### O detalhe que tirou as travadas

Mesmo com a abertura leve, o celular travava porque montava a **página inteira** (que é longa) enquanto a animação rodava. A correção:

- Durante a abertura, `header` e `main` ficam com `content-visibility: hidden`. O navegador não calcula o layout deles.
- A página é montada uma vez só, no instante antes de a cortina subir, enquanto a tela preta ainda cobre tudo.
- A barra de leitura, que media a página inteira assim que o script carregava, passou a medir só depois da abertura.

Os números estão em [Desempenho](08-desempenho.md).

## Como mudar

- **Duração:** em `src/intro.js`, `setTimeout(finish, calm ? 900 : 1500)`. Ajuste também os atrasos das animações no bloco Intro de `src/style.css`.
- **Texto:** no bloco `#intro` do `index.html`.
- **Segurança:** se mudar a duração, mantenha o limite do script no `<head>` (`setTimeout(uncover, 2600)`) maior que a abertura.
