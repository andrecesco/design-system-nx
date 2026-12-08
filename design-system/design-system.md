# Design system Nexus: instruções para IA

> **Para quem é este arquivo:** para um assistente de IA (ou pessoa) que vai criar ou alterar a interface de um sistema Nexus. Leia o arquivo inteiro antes de gerar código. Siga as regras **literalmente**. Quando uma regra disser **SEMPRE** ou **NUNCA**, não há exceção. Quando algo não estiver coberto aqui, siga o padrão mais próximo deste arquivo e diga ao usuário qual decisão você tomou.

Arquivos de referência nesta pasta:

| Arquivo | O que é | Como usar |
| --- | --- | --- |
| `tokens.css` | Fonte da verdade de cores, tipografia, espaçamento, forma, elevação, movimento, layout e temas | Importe no sistema. Nunca copie valores soltos dele para componentes |
| `index.html` + `guide.css` + `guide.js` | Guia visual interativo com todos os componentes funcionando | Consulte para ver aparência e comportamento esperados. As classes `.nx-*` de `guide.css` são a implementação de referência |
| `imagens/` | Logos e textura oficiais | Use estes arquivos; nunca recrie a marca |
| `template/` | Modelo genérico de mercado que deu a estrutura deste guia | Só referência; os valores Nexus deste arquivo prevalecem |

---

## 1. Regras inegociáveis

1. **SEMPRE** use tokens (`var(--nx-…)`) para cor, fonte, espaço, raio, sombra e duração. **NUNCA** escreva HEX, RGB ou px soltos em componente (exceção: valores já documentados como tamanho fixo de componente neste arquivo).
2. **SEMPRE** defina `data-environment="dev" | "hml" | "prd"` no `<html>` a partir da configuração do ambiente. Sem o atributo, vale PRD.
3. **SEMPRE** ofereça tema claro e escuro (`data-theme="light" | "dark"` no `<html>`). A troca fica no menu do usuário logado.
4. **SEMPRE** use o layout padrão (seção 4): menu lateral colapsável pelo botão hambúrguer no cabeçalho, cabeçalho com usuário logado à direita, breadcrumb e título em toda página. Logo e imagem de fundo do menu são **opcionais** (seção 4.1).
5. **SEMPRE** faça login só com conta Google (seção 5). **NUNCA** crie usuário/senha, cadastro ou "esqueci a senha".
6. **SEMPRE** use ícones do **Remix Icon** (https://remixicon.com/). **NUNCA** use Material Icons, Font Awesome, emoji ou SVG desenhado à mão.
7. Mensagens do sistema têm **só dois padrões**: **Toast de 7 segundos** para o resultado geral de uma ação e **mensagem no formulário** (borda vermelha + texto abaixo do campo) para erro de preenchimento. **NUNCA** use `alert()`, `confirm()`, banner solto ou Toast para validar campo.
8. **SEMPRE** escreva em português do Brasil, com formatos pt-BR (seção 3.6).
9. **SEMPRE** atenda WCAG 2.2 AA: 4,5:1 para texto, 3:1 para bordas de controle, ícones e foco; tudo operável por teclado.
10. Uma única ação principal (botão primário) por região: página, modal ou cartão.

---

## 2. Como aplicar os tokens

### 2.1 Camadas

| Camada | Prefixo | Exemplo | Quem usa |
| --- | --- | --- | --- |
| Primitivo | `--nx-p-*` | `--nx-p-green-700: #12664B` | Só os tokens semânticos. **NUNCA** use em componente |
| Semântico | `--nx-*` | `--nx-brand`, `--nx-text`, `--nx-danger` | Componentes e telas |
| Componente | `--nx-field-*`, `--nx-toast-*` | `--nx-field-border-error` | O próprio componente |

### 2.2 Instalação

```html
<html lang="pt-BR" data-environment="hml" data-theme="light">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&family=Roboto+Mono&display=swap">
<link rel="stylesheet" href="tokens.css">
```

- O ambiente vem da configuração de deploy (variável de ambiente), nunca de escolha do usuário.
- O tema vem da preferência salva do usuário. Sem preferência salva, **não** defina `data-theme`: o `tokens.css` segue o sistema operacional (`prefers-color-scheme`).

### 2.3 MUI (stack padrão)

Mapeie os tokens no `ThemeProvider`. O MUI precisa de valores; leia-os do CSS em tempo de execução (`getComputedStyle(document.documentElement).getPropertyValue('--nx-brand')`) ou replique a tabela da seção 3.1 por ambiente e tema.

| MUI | Token |
| --- | --- |
| `palette.mode` | `data-theme` |
| `palette.primary.main` / `contrastText` | `--nx-brand` / `--nx-on-primary` |
| `palette.error.main` | `--nx-danger` |
| `palette.warning.main` / `success.main` / `info.main` | `--nx-warning` / `--nx-success` / `--nx-info` |
| `palette.background.default` / `paper` | `--nx-canvas` / `--nx-surface` |
| `palette.text.primary` / `secondary` | `--nx-text` / `--nx-muted` |
| `palette.divider` | `--nx-divider` |
| `typography.fontFamily` | `Roboto, 'Segoe UI', Arial, sans-serif` |
| `shape.borderRadius` | `8` |
| `spacing` | `4` (então `theme.spacing(4)` = 16 px) |

Componentes MUI: `Autocomplete` (dropdown), `DatePicker` / `TimePicker` / `DateTimePicker` com `adapterLocale="pt-br"`, `Dialog` + `Stepper` (modal), `Tooltip`, `Snackbar` (toast), `Drawer` (menu lateral). Ícones: `@remixicon/react`.

---

## 3. Fundamentos

### 3.1 Cores

**Por ambiente (tema claro):**

| Papel | Token | DEV | HML | PRD |
| --- | --- | --- | --- | --- |
| Menu lateral **e** cabeçalho | `--nx-menu` = `--nx-header` | `#14392C` | `#342048` | `#06253A` |
| Hover de item do menu | `--nx-menu-hover` | `#1A4536` | `#3F2757` | `#0B3352` |
| Item ativo do menu | `--nx-menu-active` | `#1B5A42` | `#5A3379` | `#0E3A5C` |
| Subitens do menu | `--nx-menu-muted` | `#BCD9CB` | `#D3C3E1` | `#B5C4D6` |
| Ação principal | `--nx-brand` | `#12664B` | `#6A2C91` | `#1D3660` |
| Hover / pressionado | `--nx-brand-hover` / `-pressed` | `#0E543D` / `#0A4532` | `#59227D` / `#471969` | `#294979` / `#142746` |
| Link e foco | `--nx-link` / `--nx-focus` | `#13694D` | `#702D9C` | `#1674B4` |
| Fundo da página | `--nx-canvas` | `#F0F7F3` | `#F7F2FA` | `#F3F6FA` |
| Seleção, cabeçalho de tabela | `--nx-selected` | `#E0F0E7` | `#EDE1F6` | `#E8F1FC` |

Texto sobre menu, cabeçalho e ação principal (claro): `#FFFFFF` (`--nx-on-menu`, `--nx-on-header`, `--nx-on-primary`).

**Compartilhadas (tema claro):** `--nx-surface #FFFFFF` (cartões, campos, modais) · `--nx-subtle #EDF1F6` (hover de linha) · `--nx-text #14233C` · `--nx-muted #4D5D73` (texto auxiliar) · `--nx-divider #D7E0EB` (divisores; **nunca** em controles) · `--nx-control-border #74859A` (contorno de campos).

**Estados operacionais.** O rótulo exibido é **sempre** o texto da primeira coluna:

| Texto exibido | Texto | Fundo | Quando |
| --- | --- | --- | --- |
| Concluído | `--nx-success` `#13604A` | `--nx-success-bg` `#E6F5EE` | Operação finalizada |
| Ação necessária | `--nx-warning` `#805000` | `--nx-warning-bg` `#FFF2D9` | Exige revisão |
| Erro | `--nx-danger` `#A61E35` | `--nx-danger-bg` `#FCE9EC` | Falha, campo inválido |
| Informação | `--nx-info` `#145487` | `--nx-info-bg` `#E7F2FC` | Contexto sem ação |
| Neutro | `--nx-neutral` `#45566E` | `--nx-neutral-bg` `#EDF1F6` | Rascunho, sem estado |

Regras:
- Cor do ambiente **só** em menu, cabeçalho, ação principal, links, foco, seleção e fundo. **NUNCA** use a cor do ambiente para indicar estado.
- Cor **nunca** sozinha: todo estado tem texto (e ícone em mensagens).
- Gráficos: `--nx-series-1` a `--nx-series-4`; combine cor com marcador ou rótulo.

### 3.2 Tema escuro

- Troca: chave **"Tema escuro"** no menu do usuário logado. Salve a escolha no perfil do usuário (ou `localStorage`) e aplique `data-theme` no `<html>`.
- Menu lateral e cabeçalho **não mudam** com o tema; só com o ambiente.
- Tudo mais já está no `tokens.css`. Valores escuros principais: `--nx-surface #18202C`, `--nx-subtle #222C3A`, `--nx-text #E6ECF4`, `--nx-muted #A7B3C3`, `--nx-divider #2E3A4A`, `--nx-control-border #6E7E93`, `--nx-canvas` PRD `#0C121B` / DEV `#0D1411` / HML `#120E17`.
- No escuro, a ação principal fica **clara com texto escuro**: `--nx-brand` PRD `#7DB9F0` / DEV `#6FD0A6` / HML `#C9A2EA`; `--nx-on-primary` escuro. Por isso **SEMPRE** use `--nx-on-primary` para texto sobre `--nx-brand`, nunca `#FFF` fixo.
- Logo colorido (`logo.png`) vira `logo-white.png` no tema escuro.

### 3.3 Tipografia

Fonte **Roboto** (alternativas Segoe UI, Arial). Poppins só em apresentações, **nunca** na interface. Números em tabelas e campos numéricos: `font-variant-numeric: tabular-nums`.

| Token | Tamanho / linha | Peso | Uso |
| --- | --- | --- | --- |
| `--nx-heading-lg` | 32 / 40 | 700 | Título da página (um por página) |
| `--nx-heading` | 24 / 32 | 600 | Título de seção e de modal |
| `--nx-heading-sm` | 18 / 24 | 600 | Título de cartão |
| `--nx-body-lg` | 16 / 24 | 400 | Texto digitado em campos |
| `--nx-body` | 14 / 20 | 400 | **Padrão**, tabelas |
| `--nx-label` | 14 / 20 | 500 | Rótulos e botões |
| `--nx-caption` | 12 / 16 | 400 | Auxiliar, mensagem de erro do campo, breadcrumb |

### 3.4 Espaçamento

Base 4 px. **SÓ** estes valores. **NUNCA** 10, 15, 20 px ou outro fora da escala.

| Token | px | Onde | Como |
| --- | --- | --- | --- |
| `--nx-space-1` | 4 | Rótulo ↔ campo, campo ↔ mensagem de erro, ícone ↔ texto pequeno, entre chips | `gap` dentro do componente |
| `--nx-space-2` | 8 | Ícone ↔ texto em botões, botões lado a lado, itens de menu, células compactas | `gap` de grupos de ação |
| `--nx-space-3` | 12 | Padding vertical de linhas de lista e opções de dropdown, recuo do toast no celular | `padding` interno pequeno |
| `--nx-space-4` | 16 | Entre campos de formulário, padding de botão e alerta, gutter no celular, toast no desktop | `gap` da grade de campos |
| `--nx-space-6` | 24 | Padding de cartões, modais e painéis; entre grupos de campos; gutter no desktop | `padding` de superfície |
| `--nx-space-8` | 32 | Entre blocos da página (título → filtros → tabela) | `gap` vertical do conteúdo |
| `--nx-space-12` | 48 | Entre seções grandes, respiro da tela de login | `margin` entre seções |

- Quanto mais relacionados, menor o espaço: rótulo/campo (4) < campo/campo (16) < bloco/bloco (32).
- Entre irmãos use `gap` (flex/grid); espaço interno use `padding`. Evite `margin` em componentes.
- Pontos de quebra: **600 px** (formulários em uma coluna) e **900 px** (menu lateral vira gaveta).

### 3.5 Forma, tamanho, elevação e movimento

- Raio: `--nx-radius` 8 px (campos, botões) · `--nx-radius-lg` 12 px (cartões, modais) · `--nx-radius-pill` (badges, chips, paginação) · `--nx-radius-sm` 4 px (elementos internos).
- Altura de controle 40 px (`--nx-control-height`); área de toque mínima 44 × 44 px; linha de tabela 48 px.
- Sombras: `--nx-shadow-xs` campo · `-sm` cartão · `-md` dropdown, menu do usuário, painel · `-lg` toast · `-overlay` modal.
- Durações: 120 ms hover/foco · 200 ms entrada de toast e menu · 150 ms saída · 250 ms modal e menu lateral. Curva `--nx-ease`. Com `prefers-reduced-motion: reduce`, desligue deslocamentos.

### 3.6 Texto, números e datas

- **Botões em CAIXA ALTA**, começando com verbo: `SALVAR`, `FILTRAR`, `NOVA TRANSFERÊNCIA`. Demais textos em frase normal (só a primeira letra maiúscula).
- Mensagens dizem o que houve e como resolver: "Informe o valor da transferência.", nunca "Campo obrigatório". Sem exclamação, sem emoji.

| Dado | Formato | Exemplo |
| --- | --- | --- |
| Moeda | símbolo + espaço, milhar com ponto, 2 casas | `R$ 1.234,56`, `US$ 1.234,56`, `€ 1.234,56` |
| Zero monetário | sempre com símbolo | `R$ 0,00` |
| Valor ausente | travessão | `—` |
| **Decimal não monetário** (cotas, cotação, taxa, fator, percentual) | milhar com ponto, decimal com vírgula, **até 10 casas** | `1.234.567,1234567891`, `5,4321`, `13,6500%` |
| Inteiro | milhar com ponto | `12.400` |
| Data | `dd/MM/aaaa` | `27/11/2026` |
| Hora | 24 h `HH:mm` (segundos só se o domínio exigir) | `14:30` |
| Data e hora | `dd/MM/aaaa HH:mm` | `27/11/2026 14:30` |

```js
const formatarMoeda = (valor, moeda) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: moeda }).format(valor)

const formatarDecimal = (valor, casas = 10) =>
  new Intl.NumberFormat('pt-BR', { maximumFractionDigits: casas }).format(valor)
// formatarDecimal(1234567.1234567891) → "1.234.567,1234567891"
```

- A quantidade de casas decimais vem do domínio, com máximo de 10. Zeros à direita só quando a precisão é fixa.
- Mais de 15 dígitos significativos perdem precisão em `number`: trafegue como string decimal e formate a partir do texto.
- Datas e horas: envie à API em ISO 8601 com fuso (`2026-11-27T14:30:00-03:00`); exiba em pt-BR no horário de Brasília.
- A moeda vem do registro ou do contexto explícito da coluna, nunca presumida.

### 3.7 Ícones

- **Remix Icon**, variante `-line`. `-fill` só para estado marcado e logos (`ri-google-fill`).
- React: `npm i @remixicon/react` → `<RiEyeLine size={20} aria-hidden />`. HTML: `npm i remixicon` → `<i class="ri-eye-line" aria-hidden="true"></i>`.
- Tamanhos: 16 px (chips, tooltip, mensagens), 20 px (botões, campos), 24 px (menu lateral).
- Cor por `currentColor`. Ícone sozinho = botão com `aria-label`; ícone com texto = `aria-hidden`.

| Significado | Ícone |
| --- | --- |
| Visualizar | `ri-eye-line` |
| Editar | `ri-pencil-line` |
| Excluir | `ri-delete-bin-line` |
| Novo / adicionar | `ri-add-line` |
| Filtros / limpar filtros | `ri-filter-3-line` / `ri-filter-off-line` |
| Buscar | `ri-search-line` |
| Ajuda (tooltip) | `ri-information-line` |
| Sucesso / erro / atenção | `ri-checkbox-circle-line` / `ri-error-warning-line` / `ri-alert-line` |
| Fechar | `ri-close-line` |
| Carregando | `ri-loader-4-line` (girando) |
| Recolher / expandir / abrir menu (hambúrguer) | `ri-menu-line` |
| Abrir lista | `ri-arrow-down-s-line` |
| Data / hora | `ri-calendar-line` / `ri-time-line` |
| Tema escuro / claro | `ri-moon-line` / `ri-sun-line` |
| Sair | `ri-logout-box-r-line` |
| Login | `ri-google-fill` |

### 3.8 Marca e imagens

| Arquivo | Onde usar |
| --- | --- |
| `imagens/logo-white.png` | **Opcional.** Topo do menu lateral expandido, lado esquerdo do login, box de login no tema escuro |
| `imagens/logo-white-mobile.png` | **Opcional.** Topo do menu lateral recolhido (símbolo X) |
| `imagens/logo.png` | **Opcional.** Box de login no tema claro |
| `imagens/sidebar2.png` | **Opcional.** Imagem de fundo por cima da cor do menu lateral e do lado esquerdo do login. Só aparece com `data-menu-image="on"` no `<html>` (o token `--nx-menu-texture` vale `none` sem ele) |

Os logos Nexus são usados **só quando o sistema não tem logo próprio** e decide exibir a marca Nexus (seção 4.1).

Preserve a proporção e mantenha 16 px de respiro ao redor da marca.

---

## 4. Layout padrão (obrigatório em toda tela autenticada)

```
┌──────────────┬──────────────────────────────────────────────┐
│  LOGO / NOME │ ☰  Nome do sistema     [DEV]    (MC) Nome ▾  │ ← cabeçalho 64 px
│              ├──────────────────────────────────────────────┤
│  ▣ Grupo     │ Início / Grupo / Página                      │ ← breadcrumb
│    Subitem   │ Título da página            [+ AÇÃO PRINCIPAL]│ ← título
│  ▣ Grupo     │                                              │
│              │ Conteúdo                                     │
└──────────────┴──────────────────────────────────────────────┘
  menu lateral   ☰ = recolher / expandir o menu
```

**Menu lateral**
- Fundo `--nx-menu` (cor sólida do ambiente, igual ao cabeçalho). Texto `--nx-on-menu`.
- Itens de grupo com ícone 24 px + texto (`--nx-label`, 600). Subitens abaixo do grupo, recuados, em `--nx-menu-muted`.
- Item ativo: fundo `--nx-menu-active`, faixa branca de 3 px à esquerda, texto branco em negrito, `aria-current="page"`.
- **Recolher / expandir:** botão hambúrguer (`ri-menu-line`, 40 × 40 px, ícone 24 px) **no início do cabeçalho, colado ao menu lateral**. **NUNCA** coloque o botão no rodapé do menu.
  - Desktop (≥ 900 px): alterna entre expandido (256 px) e recolhido (72 px, só os ícones dos grupos, nome no tooltip). Salve a escolha (`localStorage` ou perfil).
  - Abaixo de 900 px: o mesmo botão abre o menu como gaveta (280 px) por cima do conteúdo, com fundo `--nx-overlay`. Fecha ao escolher um item, ao tocar fora ou com Esc; o foco volta ao botão.
  - `aria-controls` apontando para o menu, `aria-expanded` com o estado e `aria-label` que diz a ação: "Recolher menu" / "Expandir menu" (desktop), "Abrir menu" / "Fechar menu" (celular).

### 4.1 Opcionais do menu: logo e imagem de fundo

Ambos são decididos **por sistema**, com atributos no `<html>`:

| Opção | Atributo | Valores | Padrão |
| --- | --- | --- | --- |
| Imagem de fundo do menu (e do lado da marca no login) | `data-menu-image` | `on` = textura `sidebar2.png` por cima da cor · sem atributo = só cor sólida | Sem imagem |
| Logo no topo do menu (e no login) | `data-brand-logo` | `own` = logo próprio do sistema · `nexus` = logo Nexus · `none` = sem logo | `none` |

- **Logo próprio:** se o sistema tem logo, use-o (versão branca no menu, até 128 × 40 px expandido; símbolo de até 34 px recolhido). Nesse caso o logo Nexus **não** aparece.
- **Logo Nexus (opcional):** só para sistema **sem logo próprio** que queira exibir a marca: `logo-white.png` expandido, `logo-white-mobile.png` recolhido.
- **Sem logo:** o topo do menu mostra as **iniciais do sistema** (quadrado 36 px, raio 8 px, fundo branco 14 %, até 3 letras) + o **nome do sistema** (`--nx-heading-sm`). Recolhido, só as iniciais. No desktop com menu expandido, o nome some do cabeçalho para não repetir.
- O topo do menu tem sempre a altura do cabeçalho (64 px) e leva à página inicial.
- A imagem de fundo nunca pode reduzir o contraste do texto do menu: use só a textura oficial, que é escura e semitransparente.

### 4.2 Cabeçalho
- 64 px, fixo no topo (`position: sticky`), fundo `--nx-header` (mesma cor do menu).
- Esquerda: botão hambúrguer (`ri-menu-line`) colado ao menu lateral, depois o nome do sistema (`--nx-heading-sm`) e o selo do ambiente (`DEV`, `HML` ou `PRD`).
- Direita: **usuário logado** (avatar com iniciais + nome; no celular só o avatar). Ao clicar, abre um menu (`role="menu"`) com:
  1. Nome e e-mail do usuário.
  2. Chave **Tema escuro** (`role="menuitemcheckbox"`, `aria-checked`).
  3. **Sair** (`ri-logout-box-r-line`).

### 4.3 Conteúdo
- Fundo `--nx-canvas`; gutter 24 px (16 px no celular); largura máxima 1440 px.
- Toda página tem **no mínimo**: breadcrumb (`<nav aria-label="Você está em">` com `<ol>`, separador `/`, página atual sem link e com `aria-current="page"`) e título `<h1>` em `--nx-heading-lg`.
- A ação principal da página fica à direita do título.

---

## 5. Tela de login (obrigatória)

- Único método: **conta Google** do Google Workspace da Nexus (domínio `@nexus.com.br`, OAuth). Rejeite outros domínios.
- Tela dividida em duas metades (grid 1fr 1fr, altura da janela):
  - **Esquerda:** fundo `--nx-menu` (+ textura se `data-menu-image="on"`); logo branco (180 px) **se o sistema usa logo** (seção 4.1) e, abaixo, o **nome do sistema** em 32/40 bold branco, com "Sistemas Nexus" em `--nx-menu-muted`.
  - **Direita:** fundo `--nx-canvas`, box centralizado (cartão `--nx-surface`, até 400 px, padding 32 px, raio 12 px) com: logo colorido (120 px, só se o sistema usa logo), título **"Entrar"**, texto "Use sua conta Google da Nexus (@nexus.com.br).", um único botão **`ENTRAR COM GOOGLE`** (largura total, 44 px, ícone `ri-google-fill`) e "Problemas para entrar? Fale com o suporte de TI." em `--nx-caption`.
- Ao clicar: botão desabilitado, texto `ENTRANDO`, ícone `ri-loader-4-line` girando, até o redirecionamento.
- Erro (conta fora do domínio ou falha): mensagem no próprio box, em `--nx-danger`: "Use uma conta @nexus.com.br."
- Em DEV e HML, mostre o selo do ambiente no canto do box.
- Celular (< 600 px): a metade da marca vira faixa no topo (logo 120 px, nome 24/32) e o box ocupa o resto.

---

## 6. Mensagens do sistema

| Escopo | Padrão |
| --- | --- |
| Resultado geral de uma ação (salvar, excluir, importar, falha de servidor) | **Toast**, 7 segundos |
| Problema de preenchimento de um campo | **Mensagem no formulário** |

### 6.1 Toast

- Canto superior direito, 16 px das bordas (12 px no celular), largura 360 px (no celular, tela − 24 px). Empilha de cima para baixo, mais novo em cima, **máximo 3**.
- Fecha sozinho após **7.000 ms** (`--nx-toast-duration`). Tempo **pausa** com mouse em cima ou foco dentro. Barra de progresso de 3 px na base.
- Botão fechar (`ri-close-line`) com `aria-label="Fechar mensagem"`.
- Ícone + texto + cor. O texto começa com o estado em negrito:

| Variante | Ícone | Texto de exemplo | Cores | ARIA |
| --- | --- | --- | --- | --- |
| Sucesso | `ri-checkbox-circle-line` | **Concluído.** Transferência salva com sucesso. | `--nx-success` / `-bg` | `role="status"` |
| Erro | `ri-error-warning-line` | **Erro.** Não foi possível salvar a transferência. Tente novamente. | `--nx-danger` / `-bg` | `role="alert"` |
| Atenção | `ri-alert-line` | **Ação necessária.** Revise os dados antes de continuar. | `--nx-warning` / `-bg` | `role="status"` |
| Informação | `ri-information-line` | **Informação.** A importação continua em segundo plano. | `--nx-info` / `-bg` | `role="status"` |

### 6.2 Mensagem no formulário (campo com erro)

- Borda do campo em `--nx-field-border-error` (vermelho). No foco, continua vermelha.
- Abaixo do campo, a 4 px: ícone `ri-error-warning-line` 16 px + texto em `--nx-caption`, peso 500, cor `--nx-danger`.
- Campo com `aria-invalid="true"` e `aria-describedby` apontando para a mensagem.
- Valide ao **sair do campo** e ao **enviar**; nunca a cada tecla. O erro some assim que o valor fica válido.
- Ao enviar com erro, mova o foco para o primeiro campo inválido. Com mais de 3 erros, mostre também um resumo no topo do formulário.
- Preserve o que foi digitado. A mensagem diz como resolver ("Informe uma data igual ou posterior a hoje.").

```html
<div class="nx-field nx-field--error">
  <label for="valor">Valor *</label>
  <input id="valor" class="nx-input" aria-invalid="true" aria-describedby="valor-msg" required />
  <p id="valor-msg" class="nx-field__message"><i class="ri-error-warning-line" aria-hidden="true"></i>Informe o valor da transferência.</p>
</div>
```

---

## 7. Componentes

### 7.1 Botões

| Variante | Visual | Uso |
| --- | --- | --- |
| Primário | fundo `--nx-brand`, texto `--nx-on-primary` | A ação principal da região (uma só) |
| Secundário | fundo `--nx-surface`, borda `--nx-control-border`, texto `--nx-brand` | Apoio: FILTROS, EXPORTAR, VOLTAR |
| Texto | sem fundo, texto `--nx-link` | CANCELAR, ações de baixa ênfase |
| Perigo | fundo `--nx-danger` | Só na confirmação de exclusão |
| Ícone | 40 × 40, só ícone, `aria-label` com ação e registro | Ações de tabela, fechar |

- 40 px de altura, raio 8 px, padding horizontal 16 px, texto `--nx-label` peso 600 em CAIXA ALTA, ícone opcional à esquerda (8 px de distância).
- **Carregando:** troque o texto pelo gerúndio (`SALVAR` → `SALVANDO`), mostre `ri-loader-4-line` girando, desabilite, `aria-busy="true"`. Bloqueie reenvio.
- **No celular, mantenha o verbo:** se o texto não couber, corte o complemento e deixe o verbo. `EXPORTAR RELATÓRIO` → `EXPORTAR` (certo), **não** `RELATÓRIO`. **NUNCA** transforme a ação principal em botão só com ícone.

### 7.2 Campos

- Rótulo **sempre visível** acima do campo (`--nx-label`), `*` em `--nx-danger` quando obrigatório.
- Campo 40 px, raio 8 px, borda `--nx-control-border`, fundo `--nx-surface`, texto digitado 16 px. Hover: borda `--nx-text`. Foco: borda e anel `--nx-focus`. Desabilitado: fundo `--nx-subtle`.
- Placeholder é exemplo de formato, nunca instrução.
- **Monetário:** símbolo da moeda em caixa à esquerda (`R$`, `US$`), valor alinhado à direita, moeda no rótulo acessível ("Valor em reais").
- **Decimal não monetário:** alinhado à direita, `inputmode="decimal"`; ao sair do campo, formate com milhar e até 10 casas; mais de 10 casas é erro.
- **Ajuda em tooltip (obrigatório):** toda explicação de um campo vai num tooltip aberto ao passar o mouse **ou focar** um botão com `ri-information-line` (16 px, 24 × 24 de área) ao lado do rótulo.
  - O botão tem `aria-label="Ajuda: <rótulo>"`; o tooltip tem `role="tooltip"` e o campo inclui o id dele em `aria-describedby`.
  - Tooltip: fundo `--nx-tooltip-bg`, texto `--nx-tooltip-fg`, 12/16, até ~120 caracteres (2 linhas), raio 6 px, seta. Fecha com Esc.
  - **NUNCA** coloque texto explicativo fixo abaixo do campo. Abaixo do campo só aparece erro.

**Data e hora**

| Tipo | Controle | Exibe | Envia |
| --- | --- | --- | --- |
| Data | `type="date"` / `DatePicker` | `27/11/2026` | `2026-11-27` |
| Hora | `type="time"` / `TimePicker` | `14:30` | `14:30:00` |
| Data e hora | `type="datetime-local"` / `DateTimePicker` | `27/11/2026 14:30` | `2026-11-27T14:30:00-03:00` |
| Período | dois campos lado a lado com "até" entre eles, em `role="group"` | `01/11/2026 até 30/11/2026` | dois valores ISO |

Em período, a data/hora final não pode ser anterior à inicial; o erro aparece abaixo do grupo.

### 7.3 Dropdown com filtro (seleção única e multisseleção)

Os dois tipos **SEMPRE** têm filtro interno.

- Gatilho com aparência de campo (40 px) e `ri-arrow-down-s-line`; mostra o valor ou "Selecione". Multisseleção mostra o primeiro item + contador (`+2`).
- Ao abrir: painel abaixo (ou acima, se não couber) com campo de busca (`ri-search-line`, placeholder "Filtrar") que **recebe o foco**. Filtra ignorando maiúsculas e acentos e destaca o trecho encontrado.
- Lista com até 6 opções visíveis (240 px) e rolagem; cada opção pode ter uma linha auxiliar em `--nx-caption`.
- Seleção única: marca com `ri-check-line` e **fecha** ao escolher, devolvendo o foco ao gatilho.
- Multisseleção: caixa de marcação por opção, **fica aberta**; rodapé com "N selecionadas" e `LIMPAR`.
- Sem resultado: "Nenhuma opção para “texto”."
- Teclado: ↑/↓ percorrem, Enter seleciona/marca, Esc fecha, Tab fecha e segue.
- ARIA: gatilho `aria-haspopup="listbox"` + `aria-expanded`; busca `role="combobox"` + `aria-activedescendant`; lista `role="listbox"` (+ `aria-multiselectable="true"`); opções `role="option"` + `aria-selected`.
- Erro: borda vermelha no gatilho + mensagem abaixo (6.2).
- Para 2 a 4 opções fixas, use rádio em vez de dropdown.

### 7.4 Badge de estado

Pill (`--nx-radius-pill`), 26 px, padding 0 10 px, texto 13 px peso 600, cores da tabela de estados (3.1). Texto sempre um dos cinco rótulos.

### 7.5 Card

Fundo `--nx-surface`, borda `--nx-divider`, raio 12 px, `--nx-shadow-sm`, padding 24 px. Título `--nx-heading-sm`; ações no rodapé à direita, separadas por divisor.

### 7.6 Tabela (grid)

- Sem título próprio. Cabeçalho com fundo `--nx-selected`, texto 600, unidade quando pertinente.
- Linhas de 48 px, divisor `--nx-divider`, hover `--nx-canvas`.
- Valores à direita, `tabular-nums`, moeda em **cada** célula (inclusive `R$ 0,00`); ausente = `—`.
- Ordenação visível na coluna ativa (`aria-sort` + `ri-arrow-down-line`). Coluna sem ordenação explica o motivo no `title`.
- Coluna **Ações** à direita com três botões de ícone, **nesta ordem**: **visualizar** (`ri-eye-line`), **editar** (`ri-pencil-line`), **excluir** (`ri-delete-bin-line`, cor `--nx-danger`). Cada um com `aria-label` que identifica o registro ("Excluir transferência de 27/11/2026").
- Estado com badge.
- Celular: cartões para listas simples; dados comparativos mantêm colunas com rolagem horizontal só no grid.

### 7.7 Paginação

- Itens por página: **10, 25, 50 ou 100**.
- Rodapé: `Exibindo 1 até 10 de 25 registros`.
- Até 5 números, reticências e setas (`ri-arrow-left-s-line` / `ri-arrow-right-s-line`): `‹ 1 2 3 … 9 ›`. Página atual com fundo circular `--nx-brand` e `aria-current="page"`.

### 7.8 Filtros (painel colapsável)

- Barra acima da tabela, alinhada à direita: botão secundário **`FILTROS`** (`ri-filter-3-line` + `ri-arrow-down-s-line`) ao lado da ação principal.
- Começa **recolhido**. Ao clicar, o painel **abre para baixo** empurrando o conteúdo (`aria-expanded`, seta gira 180°). O botão mostra um contador com quantos filtros estão aplicados.
- Painel: fundo `--nx-canvas`, divisor no topo, grade de 3 colunas (2 abaixo de 900 px, 1 abaixo de 600 px), padding 24 px, gap 16 px. Tipos de filtro:
  - texto livre;
  - dropdown com filtro, seleção única ou multisseleção (7.3);
  - intervalo de datas (dois campos de data com "até");
  - intervalo de valores, **sempre** com o símbolo monetário em cada campo;
  - booleano por rádio **Sim / Não / Todos** (padrão Todos).
- Rodapé do painel, à direita: botão de limpar só com ícone (`ri-filter-off-line`, `aria-label="Limpar filtros"`) e `FILTRAR` (primário). Filtrar recolhe o painel. Filtrar ou limpar volta à página 1.
- **Resumo dos filtros (OPCIONAL):** abaixo do painel, separado por uma linha (`--nx-divider`), "Filtros aplicados" + um chip por critério ("Tipo: Câmbio", "Valor: R$ 1.000,00 até R$ 50.000,00") + quantidade de resultados à direita ("2 resultados", `role="status"`). Cada chip tem um X (`ri-close-line`) que remove só aquele critério. Use quando o painel fica recolhido na maior parte do tempo.
- Carregando: linhas de estrutura (skeleton). Vazio: "Nenhum registro com esses filtros. Ajuste os critérios ou limpe os filtros." Falha: preserve os critérios e ofereça `TENTAR NOVAMENTE`.

### 7.9 Modal em steps (padrão de cadastro)

```
┌───────────────────────────────────────────────┐
│ Nova transferência                         ✕  │
│ Etapa 1 de 3 · Operação e origem              │
│ [① Operação e origem] [② Destino] [③ Revisão] │ ← etapas no header
├───────────────────────────────────────────────┤
│ campos da etapa (única área com rolagem)      │
├───────────────────────────────────────────────┤
│ CANCELAR                  VOLTAR  CONTINUAR   │
└───────────────────────────────────────────────┘
```

- Largura até 640 px, altura limitada à janela, raio 12 px, `--nx-shadow-overlay`, fundo `--nx-overlay` atrás; página ao fundo sem rolagem.
- **Header (fixo):** título (`--nx-heading`), linha "Etapa N de T · Nome da etapa" (`--nx-caption`, `--nx-muted`), botão fechar, e a **lista de etapas** (`<ol>`, 2 a 5 itens): círculo com número + nome curto.
  - Atual: fundo `--nx-selected`, círculo `--nx-brand`, `aria-current="step"`.
  - Concluída: círculo `--nx-success-bg` com `ri-check-line` em `--nx-success`.
  - Futura: círculo com borda, número em `--nx-muted`.
  - Celular: só a etapa atual mostra o nome.
- **Corpo:** única região com rolagem; campos em 2 colunas (1 no celular). A última etapa é **sempre** uma revisão (lista rótulo/valor).
- **Rodapé (fixo):** `CANCELAR` (texto) à esquerda; `VOLTAR` (secundário, oculto na etapa 1) e `CONTINUAR` (primário) à direita.
- `CONTINUAR` valida **só a etapa atual**; erros nos campos (6.2) e foco no primeiro inválido. `VOLTAR` preserva tudo.
- Na última etapa o botão é **`SALVAR`**. Ao clicar: vira **`SALVANDO`** com `ri-loader-4-line` girando, desabilitado (junto com VOLTAR, CANCELAR e fechar) até a resposta. Sucesso: fecha o modal e mostra Toast "Concluído. … salva com sucesso.". Falha: reabilita os botões e mostra Toast de erro, mantendo os dados.
- Foco vai para o diálogo, Tab fica preso nele, Esc fecha (se não estiver salvando) e o foco volta ao botão de origem.
- Exclusão **não** usa steps: diálogo simples que identifica o registro, explica a consequência e dá foco inicial à ação segura (`CANCELAR`); botão `EXCLUIR` na variante perigo.

### 7.10 Gráficos

Rotule período, unidade e séries; combine cor com marcador ou rótulo; ofereça os valores em tabela ou texto.

---

## 8. Acessibilidade (verifique sempre)

- Contraste: 4,5:1 texto, 3:1 bordas de controle, ícones e foco, nos dois temas e nos três ambientes.
- Foco visível em tudo que é interativo: `outline: 2px solid var(--nx-focus); outline-offset: 2px` (branco sobre menu e cabeçalho). **NUNCA** `outline: none` sem substituto.
- Ordem de Tab = ordem visual. Esc fecha modal, dropdown, menu do usuário, tooltip e gaveta do menu.
- Botões só com ícone têm `aria-label`; ícones decorativos têm `aria-hidden="true"`.
- Teste com teclado, zoom de 200% e largura de 320 px.

---

## 9. Checklist antes de entregar uma tela

- [ ] `tokens.css` importado; `data-environment` vindo da configuração; tema claro e escuro funcionando pelo menu do usuário.
- [ ] Layout padrão: menu lateral na cor do ambiente, recolhido pelo hambúrguer no início do cabeçalho; logo e imagem de fundo conforme a opção do sistema; cabeçalho na mesma cor com usuário à direita; breadcrumb e título.
- [ ] Nenhum HEX, px fora da escala ou fonte diferente de Roboto em componente.
- [ ] Só ícones Remix Icon, `-line`.
- [ ] Botões em caixa alta, uma ação principal por região, carregamento com gerúndio + ícone girando.
- [ ] Campos com rótulo visível; explicações em tooltip ⓘ; erros com borda vermelha e mensagem abaixo.
- [ ] Moeda com símbolo em cada valor; decimais não monetários com milhar e até 10 casas; datas `dd/MM/aaaa`, horas `HH:mm`.
- [ ] Tabela com ações visualizar, editar, excluir (nessa ordem) e paginação 10/25/50/100.
- [ ] Filtros em painel colapsável para baixo; resumo em chips se fizer sentido.
- [ ] Cadastro em modal com steps no header e `SALVAR` → `SALVANDO`.
- [ ] Resultado de ação em Toast de 7 s; nenhum `alert()`.
- [ ] Login só com Google, tela dividida marca | box.
- [ ] Teclado, foco visível e contraste conferidos.
