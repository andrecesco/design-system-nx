# Button

Dispara uma ação; a variante diz o quanto essa ação importa na tela.

## Variantes

| Variante | Quando usar |
| --- | --- |
| `primary` | A ação principal do contexto ("Salvar", "Gerar relatório"). **No máximo uma por tela, modal ou card.** |
| `secondary` | Ações de apoio ao lado da principal ("Cancelar", "Exportar"). |
| `ghost` | Ações de baixa ênfase, em toolbars, tabelas e cards ("Ver detalhes"). |
| `danger` | Ação destrutiva e irreversível ("Excluir cliente"). Sempre com confirmação. |

## Tamanhos

`sm` (32px) em tabelas e toolbars densas, `md` (40px) como padrão, `lg` (48px) para o CTA de formulários mobile e telas vazias.

## Regras

- O texto começa com verbo e diz o resultado: "Salvar alterações", não "OK".
- Em pares, a ação principal fica à direita: `secondary` + `primary`.
- Use `loading` enquanto a ação roda: o botão desabilita sozinho e evita clique duplo.
- Botão desabilitado não explica por quê. Se a pessoa precisa saber, mantenha habilitado e mostre o erro ao clicar.
- Botão só com ícone precisa de `aria-label`.

## O que o consumidor fornece

O texto (`children`), o `onClick` e, se quiser, ícones de 20px (16px no `sm`) em `iconStart`/`iconEnd`, desenhados com `currentColor`.

## Tokens usados

`primary`, `primary-hover`, `text-on-primary`, `danger`, `danger-hover`, `bg-surface`, `bg-subtle`, `border-default`, `border-strong`, `text-link`, `primary-subtle`, `focus-ring`, `text-disabled`, `control-sm/md/lg`, `radius-md`, `space-3/4/6`.
