# Card

Agrupa conteúdo sobre um mesmo assunto numa superfície própria, com título, corpo e ações opcionais.

## Variantes

- `outlined` (padrão): `bg-surface` + `border-subtle`. Use em grids e dashboards, onde muitos cards convivem.
- `elevated`: adiciona `shadow-md`. Use para destacar um card isolado ou um card clicável no hover.

## Anatomia

Cabeçalho (título `title-md`, subtítulo `body-sm` em `text-secondary`, ação opcional à direita), corpo (`body-sm`) e rodapé com ações alinhadas à direita, separado por `border-subtle`. Padding `space-6`, raio `radius-lg`, `space-4` entre as partes.

## Regras

- Um card, um assunto. Se precisa de abas ou rolagem interna, provavelmente é uma página.
- No máximo um botão `primary` no rodapé; o resto `secondary` ou `ghost`.
- Card inteiro clicável: use um único link/botão cobrindo o card e não coloque outros botões dentro.
- Não aninhe cards. Dentro de um card, separe por espaço ou divisor.

## O que o consumidor fornece

`title`, `subtitle` opcional, o conteúdo em `children` e os botões em `actions` (normalmente `DS.Button`).
