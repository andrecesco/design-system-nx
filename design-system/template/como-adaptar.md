# Como adaptar para sua marca

Este modelo foi feito para ser copiado e ajustado. A ordem abaixo é a que dá menos retrabalho: primeiro a cor, depois a tipografia, depois a forma. Os **nomes** dos tokens semânticos não mudam nunca; o que muda são os valores e os aliases.

## 1. Troque a cor da marca

1. Escolha a cor principal da marca e gere uma escala de `50` a `950`. Para ficar coerente com as outras escalas, use a mesma curva de luminosidade OKLCH (L) delas:

   | Passo | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | L | .975 | .945 | .89 | .82 | .73 | .64 | .555 | .48 | .41 | .345 | .28 |

   Ferramentas que fazem isso: oklch.com, Huetone, Leonardo (Adobe) ou o gerador de paletas do Figma.
2. Substitua os valores `blue-50` … `blue-950` (ou crie `brand-*` e aponte os semânticos para ela).
3. Confira os pares da página **Acessibilidade**. O que mais quebra: `text-on-primary` sobre `primary`. Se a marca for clara (amarelo, verde-limão, laranja), troque `text-on-primary` para escuro (`gray-950`) ou use o passo `700` como `primary`.
4. Opcional: tinja os neutros com a matiz da marca (croma OKLCH em torno de 0.01). Fica mais "de marca" sem perder neutralidade.

## 2. Troque a tipografia

Altere a família `sans` (e, se quiser, a `mono`). Fontes de interface com bom suporte a números tabulares: Inter, Roboto, IBM Plex Sans, Source Sans 3, Manrope. Mantenha a escala de tamanhos; se a fonte nova for mais larga ou mais estreita, ajuste só a altura de linha.

## 3. Ajuste a personalidade pela forma

O raio é o atalho mais rápido para mudar o tom do produto:

| Raio de controle (`radius-md`) | Tom |
| --- | --- |
| 0–2px | Sóbrio, institucional, financeiro |
| 4–6px | Técnico, corporativo |
| **8px (padrão)** | Neutro, produto SaaS |
| 12–16px | Amigável, consumidor |

Mude a escala inteira junto (`sm`, `md`, `lg`, `xl`) para manter a proporção entre controle, card e modal.

## 4. Leve para o código

### MUI (Material UI)

Os tokens mapeiam direto no `createTheme`. Com `spacing: 4`, `theme.spacing(4)` vale 16px, igual ao `space-4`.

```ts
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#2a69e5', dark: '#1b54c3', contrastText: '#ffffff' },
        error: { main: '#ce2930' },
        warning: { main: '#be7c07' },
        success: { main: '#037138' },
        info: { main: '#057da9' },
        background: { default: '#f8fafe', paper: '#ffffff' },
        text: { primary: '#1f2329', secondary: '#686c73', disabled: '#a9aeb6' },
        divider: '#e1e7ee',
      },
    },
    dark: {
      palette: {
        primary: { main: '#77a6fe', dark: '#a5c5fe', contrastText: '#13161c' },
        error: { main: '#fa7c75' },
        warning: { main: '#db993b' },
        success: { main: '#65be80' },
        info: { main: '#57b4e0' },
        background: { default: '#13161c', paper: '#1f2329' },
        text: { primary: '#f8fafe', secondary: '#a9aeb6', disabled: '#686c73' },
        divider: '#34383e',
      },
    },
  },
  spacing: 4,
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h1: { fontSize: 36, lineHeight: '44px', fontWeight: 700, letterSpacing: '-0.02em' },
    h2: { fontSize: 30, lineHeight: '38px', fontWeight: 600, letterSpacing: '-0.01em' },
    h3: { fontSize: 24, lineHeight: '32px', fontWeight: 600 },
    h4: { fontSize: 20, lineHeight: '28px', fontWeight: 600 },
    subtitle1: { fontSize: 16, lineHeight: '24px', fontWeight: 600 },
    body1: { fontSize: 16, lineHeight: '24px' },
    body2: { fontSize: 14, lineHeight: '20px' },
    caption: { fontSize: 12, lineHeight: '16px' },
    overline: { fontSize: 12, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.08em' },
    button: { fontSize: 14, lineHeight: '20px', fontWeight: 500, textTransform: 'none' },
  },
});
```

Regra para o time: componente nenhum usa HEX ou `sx={{ color: '#...' }}`. Sempre `color="primary"`, `theme.palette.*` ou `theme.spacing()`.

### CSS puro ou qualquer framework

O arquivo `tokens.css` gerado por este design system já traz todas as variáveis, com o tema escuro em `[data-theme="dark"]`. Importe-o uma vez no topo da aplicação e use `var(--token)` em tudo. Para seguir o sistema operacional do usuário, defina `data-theme` no `<html>` a partir de `matchMedia('(prefers-color-scheme: dark)')`.

### Tailwind

A escala de espaçamento padrão do Tailwind já é de 4px (`p-4` = 16px = `space-4`). Para as cores, aponte o tema do Tailwind para as variáveis semânticas, assim `bg-primary` e `text-secondary` trocam sozinhas com o tema.

## 5. Leve para o Figma

Crie três coleções de **Variables**:

| Coleção | Modos | Conteúdo |
| --- | --- | --- |
| Primitivos | 1 | Todas as escalas (`gray`, `blue`, `green`, `amber`, `red`, `sky`). Oculte da publicação. |
| Semânticos | Claro, Escuro | Os tokens de `bg-*`, `text-*`, `border-*`, `primary*`, status. Cada um é um alias de um primitivo. |
| Dimensões | 1 | `space-*`, `radius-*`, `size`. |

Tipografia vira **Text Styles** com os mesmos nomes (`heading-1`, `body-md`…) e sombras viram **Effect Styles** (`shadow-sm`…). Com nomes iguais no Figma e no código, designer e dev falam a mesma língua.
