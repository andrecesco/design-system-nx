# Modelo de Design System

Um design system de referência, organizado do jeito que o mercado organiza: tokens em camadas, tema claro e escuro, grade de 8pt e componentes com estados e regras de uso. A estrutura segue as convenções comuns a Material Design 3, IBM Carbon, Atlassian, Shopify Polaris e Tailwind, mas os valores são próprios e neutros de marca. O azul é um placeholder: troque a escala `blue-*` pela cor da sua marca e todo o resto acompanha (veja **Como adaptar para sua marca**).

## Princípios

1. **Clareza antes de decoração.** Cada cor, sombra e borda precisa ter uma função. Se não informa nada, sai.
2. **Token, nunca valor solto.** Componentes usam só tokens semânticos (`primary`, `text-secondary`, `space-4`). Um HEX escrito direto num componente é um bug.
3. **Acessível por padrão.** Todo par de texto/fundo deste modelo passa WCAG AA (4.5:1) nos dois temas; bordas de controle e anel de foco passam 3:1.
4. **Uma ação principal por tela.** O botão `primary` aparece no máximo uma vez por contexto (página, modal, card).
5. **Denso quando precisa, respirável por padrão.** Telas de dados usam `control-sm` e `body-sm`; o resto usa `control-md` e `body-md`.

## Como os tokens funcionam: 3 camadas

| Camada | Exemplo | Quem usa |
| --- | --- | --- |
| **Primitivo**: o valor bruto, sem intenção | `blue-600` = `#2a69e5` | Só os tokens semânticos |
| **Semântico**: a intenção, muda por tema | `primary` = `{blue-600}` no claro, `{blue-400}` no escuro | Componentes e telas |
| **Componente**: decisão local de um componente | `.ds-btn--primary { background: var(--primary) }` | O próprio componente |

Para mudar a cor da marca, você troca primitivos. Para mudar o papel de uma cor (por exemplo, links passam a usar outro azul), você troca o alias do semântico. Componentes nunca mudam por causa de cor.

Os tokens viram variáveis CSS com o mesmo nome: `var(--primary)`, `var(--space-4)`, `var(--radius-md)`, `var(--shadow-md)`. O tema é escolhido com `data-theme="light"` ou `data-theme="dark"` no `<html>`.

## Cores

### Tokens semânticos (use estes)

| Token | Claro | Escuro |
| --- | --- | --- |
| `bg-canvas` | `gray-50` #f8fafe | `gray-950` #13161c |
| `bg-surface` | `gray-0` #ffffff | `gray-900` #1f2329 |
| `bg-subtle` | `gray-100` #f1f4f8 | `gray-800` #34383e |
| `bg-inverse` | `gray-900` #1f2329 | `gray-50` #f8fafe |
| `text-primary` | `gray-900` #1f2329 | `gray-50` #f8fafe |
| `text-secondary` | `gray-600` #686c73 | `gray-400` #a9aeb6 |
| `text-disabled` | `gray-400` #a9aeb6 | `gray-600` #686c73 |
| `text-inverse` | `gray-0` #ffffff | `gray-950` #13161c |
| `text-on-primary` | `gray-0` #ffffff | `gray-950` #13161c |
| `text-link` | `blue-700` #1b54c3 | `blue-300` #a5c5fe |
| `border-subtle` | `gray-200` #e1e7ee | `gray-800` #34383e |
| `border-default` | `gray-500` #82868e | `gray-500` #82868e |
| `border-strong` | `gray-700` #4e5359 | `gray-300` #cfd5dc |
| `primary` | `blue-600` #2a69e5 | `blue-400` #77a6fe |
| `primary-hover` | `blue-700` #1b54c3 | `blue-300` #a5c5fe |
| `primary-subtle` | `blue-50` #f3f7fe | `blue-950` #0c2557 |
| `primary-on-subtle` | `blue-700` #1b54c3 | `blue-200` #c8dcfe |
| `focus-ring` | `blue-500` #4886fe | `blue-300` #a5c5fe |
| `success` / `-subtle` / `-text` | `green-700` / `green-50` / `green-700` | `green-400` / `green-950` / `green-300` |
| `warning` / `-subtle` / `-text` | `amber-500` / `amber-50` / `amber-700` | `amber-400` / `amber-950` / `amber-300` |
| `danger` / `-subtle` / `-text` | `red-600` / `red-50` / `red-700` | `red-400` / `red-950` / `red-300` |
| `info` / `-subtle` / `-text` | `sky-600` / `sky-50` / `sky-700` | `sky-400` / `sky-950` / `sky-300` |

### Regras de uso

- **Superfícies em camadas:** `bg-canvas` (página) → `bg-surface` (card, modal) → `bg-subtle` (hover, cabeçalho de tabela). Não pule camadas ao contrário (card `bg-subtle` sobre página `bg-surface`).
- **Texto:** `text-primary` para conteúdo, `text-secondary` para apoio. `text-disabled` só em controles desabilitados, nunca em conteúdo que precisa ser lido.
- **Sobre preenchimento sólido** (`primary`, `danger`, `success`, `info`) o texto é sempre `text-on-primary`. Sobre `warning` sólido, o texto é escuro (`gray-900`), nunca branco.
- **Status só significa status.** Verde, âmbar, vermelho e azul-claro não são cores decorativas. Se um gráfico precisa de cores, use uma paleta de dados separada.
- **Cor nunca sozinha:** todo status também tem ícone ou texto ("Erro: CPF inválido"), porque cor não chega para quem tem daltonismo.
- **Bordas:** `border-subtle` para divisores e cards; `border-default` para contorno de controles (é o que passa 3:1).

### Escalas primitivas

Seis escalas geradas em OKLCH, com a mesma curva de luminosidade em todas as cores. Isso faz o passo `600` de qualquer cor ter peso visual parecido. `gray` vai de `gray-0` a `gray-950`; `blue`, `green`, `amber`, `red` e `sky` vão de `50` a `950`.

## Tipografia

Duas famílias: **Inter** (interface) e **JetBrains Mono** (código e números técnicos), ambas gratuitas no Google Fonts. Se a fonte não carregar, a pilha cai para a fonte do sistema.

| Estilo | Tamanho / altura | Peso | Uso |
| --- | --- | --- | --- |
| `display` | 48 / 56 | 700 | Números de destaque, um por tela |
| `heading-1` | 36 / 44 | 700 | Título da página |
| `heading-2` | 30 / 38 | 600 | Seções principais |
| `heading-3` | 24 / 32 | 600 | Subseções, título de modal |
| `heading-4` | 20 / 28 | 600 | Grupos dentro de seção |
| `title-md` | 16 / 24 | 600 | Título de card, cabeçalho de tabela |
| `body-lg` | 18 / 28 | 400 | Introduções e leitura |
| `body-md` | 16 / 24 | 400 | **Padrão da interface** |
| `body-sm` | 14 / 20 | 400 | Tabelas densas, descrições |
| `caption` | 12 / 16 | 400 | Helper text, metadados |
| `label-md` | 14 / 20 | 500 | Botões, rótulos, abas |
| `label-sm` | 12 / 16 | 500 | Badges, chips |
| `overline` | 12 / 16 | 600 | Rótulo acima de títulos, caixa alta, +0.08em |
| `code` | 14 / 20 | 400 mono | IDs, código, valores técnicos |

- Todas as alturas de linha são múltiplas de 4, para o texto cair na grade.
- No máximo três tamanhos de texto por componente.
- Números em tabelas usam `font-variant-numeric: tabular-nums` para alinhar as casas.
- Campos de formulário usam 16px no texto digitado: abaixo disso o iOS dá zoom ao focar.

## Espaçamento e grid

Base de **4px**, ritmo de **8pt**. Os passos pares (`space-2` 8, `space-4` 16, `space-6` 24, `space-8` 32) resolvem quase tudo; os de 4px (`space-1`, `space-3`) são ajustes finos dentro de componentes.

| Relação | Token |
| --- | --- |
| Ícone ↔ texto, label ↔ campo | `space-1` (4) |
| Elementos relacionados (botões lado a lado) | `space-2` (8) |
| Padding de alertas e botões | `space-4` (16) |
| Padding de cards, entre grupos de campos | `space-6` (24) |
| Entre blocos de conteúdo | `space-8` (32) |
| Entre seções da página | `space-12` (48) |

**Grid de layout:** 4 colunas no celular, 8 a partir de `bp-md` (768px), 12 a partir de `bp-lg` (1024px). Gutter de `space-4` no celular e `space-6` a partir do tablet. Conteúdo com largura máxima de 1280px (`bp-xl`), centralizado.

## Forma

Cantos suaves, nunca redondos demais: `radius-md` (8px) em controles, `radius-lg` (12px) em cards, `radius-xl` (16px) em modais e `radius-full` em badges e avatares. Um elemento dentro de outro usa um raio menor que o do pai, para as curvas ficarem paralelas.

## Elevação

Cinco níveis, do `shadow-xs` (campo) ao `shadow-xl` (modal). A regra: quanto mais o elemento flutua sobre a página, maior a sombra. Cards em repouso ficam no `shadow-sm` ou só com `border-subtle`; menus e popovers usam `shadow-lg`. No tema escuro, a sombra pesa menos que a diferença de superfície: `bg-surface` já é mais clara que `bg-canvas`.

## Movimento

Movimento informa mudança de estado; não é enfeite.

- **Microinterações** (hover, foco, troca de cor): 100–150ms, `cubic-bezier(0.2, 0, 0, 1)`.
- **Entrada de elementos** (menu, toast): 200ms, desacelerando. **Saída:** 150ms, acelerando.
- **Modais e drawers:** 250–300ms.
- Respeite `prefers-reduced-motion: reduce`: troque deslocamentos por fade ou desligue.

## Iconografia

Este modelo não inclui um pacote de ícones. Use uma biblioteca aberta e consistente, como **Lucide** ou **Material Symbols**, sempre a mesma em todo o produto.

- Grade de 24px, traço de 1.5–2px, cantos arredondados.
- Tamanhos: `icon-sm` (16), `icon-md` (20, padrão em botões e campos), `icon-lg` (24, navegação).
- Cor via `currentColor`, herdando do texto ao lado.
- Ícone sem texto precisa de `aria-label` e tooltip.

**Logotipo:** o modelo não tem logo; o nome aparece só em texto. Coloque o logo da sua marca em `assets/Logos/` com um README dizendo a área de respiro e as versões (clara/escura).

## Voz e conteúdo

- **Português do Brasil, frase normal:** só a primeira letra maiúscula ("Salvar alterações", não "Salvar Alterações").
- **Botões começam com verbo** e dizem o que acontece: "Gerar relatório", "Excluir cliente". Evite "OK" e "Confirmar" soltos.
- **Erros dizem o que houve e como resolver**, sem culpar a pessoa: "CPF inválido. Confira os 11 dígitos." em vez de "Você digitou um CPF errado".
- **Seja curto.** Helper text em uma linha; alertas com título de até 6 palavras.
- **Formatos brasileiros:** `R$ 1.234,56`, `01/12/2026`, `14h30`.
- Sem exclamações em mensagens de sistema e sem emoji na interface.

## Componentes

Cinco componentes base, cada um com guia de uso e prévia ao vivo: **Button**, **Input**, **Card**, **Badge** e **Alert**. Eles estão em `components/bundle.js` como `window.DS` (React 18) e estilizados em `components/bundle.css` com classes `ds-*`, que consomem só tokens. Os próximos que o mercado costuma ter, em ordem de prioridade: Select, Checkbox e Radio, Switch, Tabs, Table, Modal, Toast, Tooltip, Pagination e Avatar.
