# 5. Escultura 3D

[← Índice](README.md)

A peça de metal à direita do nome, no topo do site. É uma obra original, criada só com código.

![Escultura no topo do site](../src/images/silver.webp)

## Como é a forma

- **116 lâminas** finas de metal escovado, empilhadas ao longo de uma curva fechada, como um anel que sobe e desce três vezes.
- Cada lâmina tem um **contorno quase retangular** de cantos arredondados, com 104 pontos. Ela **gira aos poucos** ao longo do caminho, e por isso a peça parece se torcer.
- Cada lâmina tem 8 camadas na espessura, com um sombreamento próprio (`ao`), que escurece as bordas internas e dá profundidade sem precisar de luz real.

Tudo isso está em `sculptureGeometry()`, em `src/sculpture.js`.

## Como é o metal

O material é um **shader próprio** (`metalMaterial()`), sem texturas e sem luzes da cena:

- **Reflexo:** calcula para onde cada ponto reflete e soma **faixas de luz pintadas**, como um estúdio de fotografia com softboxes. Isso dá o prata escovado.
- **Cor:** tem um toque quente cor de cobre e um brilho nas bordas.
- **Ajustes** que o código pode mudar: `uOpacity` (transparência), `uGlow` (borda azul) e `uLight` (intensidade).

Por ser só matemática, o metal pesa pouco e fica igual em qualquer computador.

## Como se mexe

O controle fica em `src/scene.js`:

| Ação | Resultado |
|---|---|
| Nada | A peça balança devagar, sozinha |
| Mover o mouse por cima | A peça se inclina um pouco na direção do mouse |
| Arrastar (mouse ou dedo) | Gira a peça, que continua deslizando um pouco ao soltar |
| Duplo clique ou Enter | Volta à posição inicial |
| Setas do teclado, com a peça selecionada pelo Tab | Giram a peça |
| Rolar a página | A peça se afasta da câmera |

## Quando o 3D carrega

O 3D é a parte mais pesada do site, então ele espera a hora certa:

1. **Primeiro aparece uma imagem** do mesmo modelo (`src/images/silver.webp`), que carrega rápido.
2. **No computador** (tela com mais de 760 px), o 3D liga sozinho 1,25 s depois. O Three.js só é baixado nesse momento.
3. **No celular,** com economia de dados ligada ou em computador sem placa de vídeo (renderização por software), a imagem fica até a pessoa tocar ou arrastar a peça.
4. **Fora da tela, com a aba escondida ou com o 3D parado,** o desenho para, para não gastar bateria.
5. **Se a placa de vídeo falhar** (`webglcontextlost`), volta a imagem.
6. **Com "reduzir movimento" ligado,** a peça não se mexe sozinha, mas ainda pode ser arrastada.

O desenho é limitado a cerca de 30 quadros por segundo e a, no máximo, 1200 px, o que basta para a peça ficar nítida.

## Acessibilidade

A figura tem `tabindex="0"` e a descrição "Escultura interativa de lâminas de metal. Arraste para girar ou use as setas." O `<canvas>` fica escondido dos leitores de tela, porque é só decoração.
