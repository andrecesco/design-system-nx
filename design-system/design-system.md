# Design system Nexus

Padrão de interface para todos os sistemas Nexus, em projetos novos e na evolução dos existentes. A estrutura segue o modelo da pasta [`template/`](template/README.md): tokens em camadas, fundamentos, componentes com anatomia, estados e regras, e acessibilidade. Os valores, os temas por ambiente e as regras de negócio são os da Nexus.

[Tokens CSS](tokens.css) · [Guia HTML interativo](index.html) · [Modelo de referência](template/README.md)

## Princípios

1. **O ambiente sempre visível.** Menu lateral e cabeçalho têm a cor do ambiente (DEV, HML, PRD), e o cabeçalho mostra o nome dele. Ninguém deve confundir homologação com produção.
2. **Token, nunca valor solto.** Componentes usam só tokens semânticos (`--nx-brand`, `--nx-muted`, `--nx-space-4`). Um HEX escrito direto num componente é um bug.
3. **Acessível por padrão.** WCAG 2.2 AA: 4,5:1 para texto, 3:1 para bordas de controle, ícones e foco.
4. **Uma ação principal por região.** O botão primário aparece no máximo uma vez por página, modal ou cartão.
5. **Feedback no lugar certo.** Resultado geral de uma ação vai no Toast de 7 segundos. Erro de preenchimento vai no próprio campo, com borda vermelha e mensagem abaixo.
6. **Dados financeiros sem ambiguidade.** Moeda sempre visível, formato pt-BR, números tabulares.
7. **Um só esqueleto.** Todo sistema usa o mesmo layout, o mesmo login com Google, os dois temas (claro e escuro) e os ícones Remix Icon.

## Como os tokens funcionam: 3 camadas

| Camada | Exemplo | Quem usa |
| --- | --- | --- |
| **Primitivo**: valor bruto, sem intenção | `--nx-p-green-700` = `#12664B` | Só os tokens semânticos |
| **Semântico**: a intenção, muda por ambiente | `--nx-brand` = roxo em DEV, verde em HML, azul em PRD | Componentes e telas |
| **Componente**: decisão local | `--nx-field-border-error` = `var(--nx-danger)` | O próprio componente |

O ambiente é escolhido com `data-environment="dev"`, `"hml"` ou `"prd"` no elemento raiz (`<html>`). Sem o atributo, vale PRD. O tema é escolhido com `data-theme="light"` ou `"dark"`; sem o atributo, segue o sistema operacional. Em MUI, mapeie os semânticos no `ThemeProvider` (`palette.primary.main = --nx-brand`, e assim por diante).

## Cores

### Cores por ambiente

| Papel | Token | DEV | HML | PRD |
| --- | --- | --- | --- | --- |
| Ação principal | `--nx-brand` | `#6A2C91` | `#12664B` | `#1D3660` |
| Hover da ação | `--nx-brand-hover` | `#59227D` | `#0E543D` | `#294979` |
| Ação pressionada | `--nx-brand-pressed` | `#471969` | `#0A4532` | `#142746` |
| Link / foco | `--nx-link` / `--nx-focus` | `#702D9C` | `#13694D` | `#1674B4` |
| Menu lateral e cabeçalho | `--nx-menu` / `--nx-header` | `#342048` | `#14392C` | `#06253A` |
| Hover do item do menu | `--nx-menu-hover` | `#3F2757` | `#1A4536` | `#0B3352` |
| Item ativo do menu | `--nx-menu-active` | `#5A3379` | `#1B5A42` | `#0E3A5C` |
| Subitens do menu | `--nx-menu-muted` | `#D3C3E1` | `#BCD9CB` | `#B5C4D6` |
| Fundo da página | `--nx-canvas` | `#F7F2FA` | `#F0F7F3` | `#F3F6FA` |
| Seleção em superfície clara | `--nx-selected` | `#EDE1F6` | `#E0F0E7` | `#E8F1FC` |

Texto sobre a ação principal e sobre o menu: `--nx-on-primary` e `--nx-on-menu`, ambos `#FFFFFF`. Contraste do branco sobre a ação principal: 8,82:1 em DEV, 6,94:1 em HML e 12,01:1 em PRD.

### Menu lateral e cabeçalho

Menu lateral e cabeçalho usam a mesma cor sólida (`--nx-header` = `--nx-menu`), que muda por ambiente (tabela acima). A cor é igual em todos os sistemas e nos dois temas. Sobre o menu vai a textura `imagens/sidebar2.png`; o item ativo tem fundo `--nx-menu-active`, faixa lateral branca e negrito. Texto em `--nx-on-menu` (`#FFFFFF`).

### Cores compartilhadas

| Token | Hex | Uso |
| --- | --- | --- |
| `--nx-surface` | `#FFFFFF` | Cartões, modais, campos |
| `--nx-subtle` | `#EDF1F6` | Hover de linha, áreas secundárias |
| `--nx-text` | `#14233C` | Texto principal e títulos |
| `--nx-muted` | `#4D5D73` | Texto auxiliar, helper text |
| `--nx-divider` | `#D7E0EB` | Divisores decorativos (não usar em controles) |
| `--nx-control-border` | `#74859A` | Contorno de campos e botão secundário |

### Estados operacionais

| Texto exibido | Texto | Fundo | Uso |
| --- | --- | --- | --- |
| Concluído | `--nx-success` `#13604A` | `--nx-success-bg` `#E6F5EE` | Operação finalizada |
| Ação necessária | `--nx-warning` `#805000` | `--nx-warning-bg` `#FFF2D9` | Exige revisão ou complemento |
| Erro | `--nx-danger` `#A61E35` | `--nx-danger-bg` `#FCE9EC` | Falha, campo inválido |
| Informação | `--nx-info` `#145487` | `--nx-info-bg` `#E7F2FC` | Contexto sem ação |
| Neutro | `--nx-neutral` `#45566E` | `--nx-neutral-bg` `#EDF1F6` | Rascunho, sem estado |

### Regras de uso

- Cor do ambiente só em ação principal, links, foco, navegação e fundo da página. Superfícies, texto e estados são iguais nos três ambientes.
- O verde de HML identifica o ambiente; o texto "Concluído" identifica o resultado. Não use a cor do ambiente para indicar estado.
- Cor nunca sozinha: todo estado tem texto. Em tabelas, use o badge com o texto genérico da primeira coluna.
- Bordas: `--nx-divider` para divisores e cartões; `--nx-control-border` para controles (é o que passa 3:1).
- Gráficos usam `--nx-series-1` a `--nx-series-4` e, quando precisar de mais séries, a paleta complementar do PDF, com contraste validado.

## Tema claro e escuro

Todo sistema vem com os dois temas. A troca fica no **menu do usuário logado** (canto superior direito), na chave "Tema escuro".

- Sem escolha do usuário, segue o sistema operacional (`prefers-color-scheme`). A escolha fica salva no perfil (ou no navegador) e vale para todos os sistemas Nexus.
- Aplicação: `data-theme="dark"` ou `"light"` no `<html>`. Em MUI, `palette.mode`.
- O menu lateral e o cabeçalho não mudam com o tema (só com o ambiente). Mudam fundo, superfícies, texto, bordas, estados e a ação principal.
- No escuro, a ação principal fica clara com texto escuro (`--nx-on-primary`).

| Token | Claro | Escuro |
| --- | --- | --- |
| `--nx-canvas` (PRD / DEV / HML) | `#F3F6FA` / `#F7F2FA` / `#F0F7F3` | `#0C121B` / `#120E17` / `#0D1411` |
| `--nx-surface` | `#FFFFFF` | `#18202C` |
| `--nx-subtle` | `#EDF1F6` | `#222C3A` |
| `--nx-text` | `#14233C` | `#E6ECF4` |
| `--nx-muted` | `#4D5D73` | `#A7B3C3` |
| `--nx-divider` | `#D7E0EB` | `#2E3A4A` |
| `--nx-control-border` | `#74859A` | `#6E7E93` |
| `--nx-brand` (PRD / DEV / HML) | `#1D3660` / `#6A2C91` / `#12664B` | `#7DB9F0` / `#C9A2EA` / `#6FD0A6` |
| `--nx-on-primary` | `#FFFFFF` | escuro do ambiente (`#0A1A2B` em PRD) |
| `--nx-success` / `-bg` | `#13604A` / `#E6F5EE` | `#6FD3A8` / `#0F2E23` |
| `--nx-warning` / `-bg` | `#805000` / `#FFF2D9` | `#F5C26B` / `#33270E` |
| `--nx-danger` / `-bg` | `#A61E35` / `#FCE9EC` | `#FF8A9B` / `#3A161D` |
| `--nx-info` / `-bg` | `#145487` / `#E7F2FC` | `#8CC4F5` / `#12283D` |

## Tipografia

Roboto, com Segoe UI e Arial como alternativas locais. Poppins é só para apresentações (ver `Paleta e formatações.pdf`). Números em tabelas e valores usam `font-variant-numeric: tabular-nums`.

| Token | Tamanho / altura | Peso | Uso |
| --- | --- | --- | --- |
| `--nx-heading-lg` | 32 / 40 | 700 | Título da página |
| `--nx-heading` | 24 / 32 | 600 | Título de seção e de modal |
| `--nx-heading-sm` | 18 / 24 | 600 | Título de cartão |
| `--nx-body-lg` | 16 / 24 | 400 | Corpo ampliado, texto digitado em campos |
| `--nx-body` | 14 / 20 | 400 | **Padrão da interface**, tabelas |
| `--nx-label` | 14 / 20 | 500 | Rótulos de campo e botões |
| `--nx-caption` | 12 / 16 | 400 | Texto auxiliar e mensagem de erro do campo |

## Espaçamento

Base de **4 px**. Só estes valores; nada de 10, 15 ou 20 px.

| Token | px | Onde | Como |
| --- | --- | --- | --- |
| `--nx-space-1` | 4 | Rótulo ↔ campo, campo ↔ mensagem de erro, ícone ↔ texto pequeno, entre chips | `gap` dentro do componente |
| `--nx-space-2` | 8 | Ícone ↔ texto em botões, botões lado a lado, itens de menu, células compactas | `gap` de grupos de ação |
| `--nx-space-3` | 12 | Padding vertical de linhas de lista e opções de dropdown, recuo do toast no celular | `padding` interno pequeno |
| `--nx-space-4` | 16 | Entre campos de um formulário, padding de botão e alerta, gutter no celular, toast no desktop | `gap` da grade de campos |
| `--nx-space-6` | 24 | Padding de cartões, modais e painéis; entre grupos de campos; gutter no desktop | `padding` de superfície |
| `--nx-space-8` | 32 | Entre blocos da página (título → filtros → tabela) | `gap` vertical do conteúdo |
| `--nx-space-12` | 48 | Entre seções grandes de uma página longa, respiro da tela de login | `margin` entre seções |

- Quanto mais relacionados os elementos, menor o espaço: rótulo e campo (4) < dois campos (16) < dois blocos (32).
- Espaço entre irmãos é `gap` de flex ou grid; espaço interno é `padding`. Evite `margin` em componentes.
- Pontos de quebra: 600 px (controles em uma coluna) e 900 px (menu lateral vira gaveta).

## Forma

`--nx-radius` (8 px) em campos e botões, `--nx-radius-lg` (12 px) em cartões e diálogos, `--nx-radius-pill` em badges e na paginação. Um elemento dentro de outro usa raio menor que o do pai.

## Tamanhos

Controles de 40 px no desktop (`--nx-control-height`), área de toque de 44 × 44 px, linhas de tabela de 48 px. Ícones de 20 px em botões e campos, 24 px na navegação.

## Elevação

Cinco níveis: `--nx-shadow-xs` (campo), `-sm` (cartão em repouso), `-md` (dropdown, painel de filtros), `-lg` (toast) e `-overlay` (modal). Quanto mais o elemento flutua, maior a sombra.

## Movimento

- Hover, foco e troca de cor: 120 ms (`--nx-duration-fast`), curva `--nx-ease`.
- Entrada de toast e menu: 200 ms. Saída: 150 ms. Modais: 250 ms.
- Com `prefers-reduced-motion: reduce`, troque deslocamentos por fade ou desligue.

## Ícones

Todos os sistemas usam o **[Remix Icon](https://remixicon.com/)**, e só ele.

- Variante `-line` por padrão. `-fill` só para estado marcado (como favorito ativo) e logos (`ri-google-fill` no login).
- Tamanhos: 16 px em textos pequenos e chips, 20 px em botões e campos, 24 px na navegação. Cor por `currentColor`.
- Ícone sozinho é botão com nome acessível que identifica ação e registro ("Excluir transferência de 27/11/2026"). Ícone ao lado de texto é decorativo (`aria-hidden`).
- Mesmo significado, mesmo ícone: `ri-eye-line` visualizar, `ri-pencil-line` editar, `ri-delete-bin-line` excluir, `ri-filter-3-line` filtros, `ri-filter-off-line` limpar filtros, `ri-information-line` ajuda, `ri-loader-4-line` carregando, `ri-menu-fold-line` / `ri-menu-unfold-line` recolher e expandir menu.
- React: `@remixicon/react` (`<RiEyeLine size={20} />`). HTML: pacote `remixicon` (`<i class="ri-eye-line"></i>`).

## Marca e imagens

Arquivos em `imagens/`, iguais em todos os sistemas:

| Arquivo | Uso |
| --- | --- |
| `logo.png` | Logo colorido em fundo claro (box de login no tema claro) |
| `logo-white.png` | Logo branco: menu lateral expandido, lado esquerdo do login, tema escuro |
| `logo-white-mobile.png` | Símbolo X branco: menu lateral recolhido |
| `sidebar2.png` | Textura sobre a cor sólida do menu lateral e do lado esquerdo do login |

Preserve a proporção e mantenha 16 px de respiro ao redor da marca.

## Voz e números

- Português do Brasil. **Botões em caixa alta** (`NOVA TRANSFERÊNCIA`, `FILTRAR`, `SALVAR`), começando com verbo sempre que possível. Demais textos em frase normal.
- Mensagens dizem o que houve e como resolver: "Informe o valor da transferência." em vez de "Campo obrigatório".
- Moeda: `R$ 1.234,56`, `US$ 1.234,56`, `€ 1.234,56`. Zero monetário com símbolo: `R$ 0,00`. Valor ausente: `—`.
- Datas em `dd/MM/aaaa`, horas em 24 h `HH:mm`, data e hora `dd/MM/aaaa HH:mm`.
- **Decimais não monetários** (quantidade de cotas, cotação, taxa, fator, percentual): separador de milhar com ponto, decimal com vírgula e **até 10 casas decimais**. A quantidade de casas vem do domínio; zeros à direita só quando a precisão é fixa. Exemplos: `1.234.567,1234567891`, `5,4321`, `13,6500%`, `12.400`.
- Sem exclamações em mensagens do sistema e sem emoji.

```js
const formatarMoeda = (valor, moeda) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: moeda }).format(valor)

const formatarDecimal = (valor, casas = 10) =>
  new Intl.NumberFormat('pt-BR', { maximumFractionDigits: casas }).format(valor)
// formatarDecimal(1234567.1234567891) → "1.234.567,1234567891"
```

Valores com mais de 15 dígitos significativos perdem precisão em `number` do JavaScript: trafegue como texto (string decimal) e formate a partir dele.

## Telas

### Layout padrão

Todo sistema segue o mesmo esqueleto:

| Região | Padrão |
| --- | --- |
| **Menu lateral** | Cor sólida `--nx-menu` do ambiente (igual ao cabeçalho) + textura `sidebar2.png`. Logo branco no topo. Expandido 256 px (ícone + texto, subitens abaixo do grupo); recolhido 72 px (só ícones, nome em tooltip, logo `logo-white-mobile.png`). Botão "Recolher menu" no rodapé, e a escolha fica salva. Abaixo de 900 px vira gaveta que abre pelo botão do cabeçalho. |
| **Cabeçalho** | 64 px, fixo, mesma cor do menu lateral (`--nx-header`). À esquerda, nome do sistema e selo DEV/HML/PRD. À direita, **usuário logado** (iniciais + nome), com menu: nome e e-mail, chave **Tema escuro** e **Sair**. |
| **Conteúdo** | Fundo `--nx-canvas`, gutter de 24 px (16 px no celular), largura máxima de 1440 px. Toda página tem no mínimo **breadcrumb** e **título** (`--nx-heading-lg`). A ação principal fica à direita do título. |

- Breadcrumb acima do título, do nível mais alto até a página atual (que não é link), separado por `/`.
- Item ativo do menu: fundo `--nx-menu-active`, faixa lateral branca e negrito.

### Tela de login

- **Todo login é feito com a conta Google** (Google Workspace, domínio @nexus.com.br). Sem usuário e senha próprios, cadastro ou "esqueci a senha".
- Tela dividida em duas metades:
  - **Esquerda:** fundo `--nx-menu` com a textura, `logo-white.png` e o nome do sistema em destaque.
  - **Direita:** fundo `--nx-canvas` com o box de login centralizado (cartão de até 400 px): logo colorido, título "Entrar", orientação "Use sua conta Google da Nexus (@nexus.com.br)" e um único botão **ENTRAR COM GOOGLE** (ícone `ri-google-fill`).
- Durante o redirecionamento, o botão fica desabilitado com "ENTRANDO" e o ícone girando. Conta fora do domínio: erro no box, "Use uma conta @nexus.com.br."
- No celular, a metade da marca vira uma faixa no topo e o box ocupa o resto.
- O lado da marca segue a cor do menu do ambiente; em DEV e HML, o selo do ambiente aparece no canto do box.

## Mensagens do sistema

São só dois padrões. Escolha pelo escopo da mensagem:

| Escopo | Padrão | Exemplo |
| --- | --- | --- |
| Resultado geral de uma ação (salvar, excluir, importar, falha de servidor) | **Toast**, 7 segundos | "Concluído. Transferência salva com sucesso." |
| Problema de preenchimento de um campo | **Mensagem no formulário**: borda vermelha + texto abaixo do campo | "Informe o valor da transferência." |

Não use Toast para validação de campo, nem mensagem de campo para resultado de operação.

### Toast

| Variante | Texto de exemplo | Texto | Fundo | Papel ARIA |
| --- | --- | --- | --- | --- |
| Sucesso | Concluído. Transferência salva com sucesso. | `#13604A` | `#E6F5EE` | `role="status"` |
| Erro | Erro. Não foi possível salvar a transferência. | `#A61E35` | `#FCE9EC` | `role="alert"` |
| Atenção | Ação necessária. Revise os dados antes de continuar. | `#805000` | `#FFF2D9` | `role="status"` |
| Informação | Informação. A importação continua em segundo plano. | `#145487` | `#E7F2FC` | `role="status"` |

- Canto superior direito, 16 px das bordas no desktop e 12 px no celular. Empilha de cima para baixo, no máximo 3.
- Fecha sozinho após **7 segundos** (`--nx-toast-duration: 7000ms`) e tem botão de fechar com nome acessível "Fechar mensagem".
- O tempo pausa enquanto o mouse está sobre o toast ou ele tem foco.
- Ícone, texto e cor juntos. O texto começa com o estado ("Concluído.", "Erro.").
- Largura de 360 px no desktop; no celular ocupa a largura menos 12 px de cada lado.

### Mensagem no formulário (campo com erro)

Anatomia:

1. **Rótulo** visível (`--nx-label`, `--nx-text`). `*` quando obrigatório.
2. **Campo** com borda `--nx-field-border-error` (vermelho `#A61E35`) de 1 px; no foco, a borda continua vermelha e o anel de foco aparece por fora.
3. **Mensagem** logo abaixo do campo, a 4 px, em `--nx-caption` e cor `--nx-field-message-error`, com ícone de erro de 16 px. Abaixo do campo só aparece erro; explicações ficam no tooltip do ícone de informação.

Regras:

- Valide ao sair do campo e ao enviar, nunca a cada tecla. O erro some assim que o valor fica válido.
- Ao enviar com erros, mova o foco para o primeiro campo inválido. Com mais de três erros, mostre também um resumo no topo do formulário.
- A mensagem diz como resolver: "Informe uma data igual ou posterior a 01/12/2026."
- Preserve o que foi digitado ao mostrar o erro, ao voltar de etapa e ao tentar novamente.
- A borda vermelha sozinha não basta: sempre há texto.

```html
<div class="nx-field nx-field--error">
  <label for="valor">Valor da transferência *</label>
  <input id="valor" aria-invalid="true" aria-describedby="valor-msg" required />
  <p id="valor-msg" class="nx-field__message">Informe o valor da transferência.</p>
</div>
```

Em MUI: `<TextField error helperText="Informe o valor da transferência." />`, com `palette.error.main` mapeado para `--nx-danger`. O `helperText` só é usado para erro; explicações vão no tooltip (ver Campos).

## Componentes

Cada componente tem uma prévia ao vivo no [guia HTML](index.html).

### Button

- Variantes: **primário** (preenchido com `--nx-brand`), **secundário** (borda `--nx-control-border`), **texto** (cor `--nx-link`) e **perigo** (preenchido com `--nx-danger`, só em confirmação de exclusão).
- Uma ação principal por região. Texto em caixa alta, ícone opcional à esquerda.
- Durante o envio, troque o texto pelo gerúndio (SALVAR → SALVANDO), mostre `ri-loader-4-line` girando, desabilite e marque `aria-busy`. Bloqueie reenvio.
- Ações de visualizar, editar e excluir em tabelas são botões só com ícone.
- **No celular, mantenha o verbo no botão.** Quando o texto não cabe em tela estreita, encurte cortando o complemento e deixe o verbo, porque é ele que diz o que acontece ao tocar. `EXPORTAR RELATÓRIO` vira `EXPORTAR`, não `RELATÓRIO`. Não troque a ação principal por um botão só com ícone.

### Campos

- Estados: padrão, hover (borda `--nx-text`), foco (anel `--nx-focus`), **erro** (ver Mensagem no formulário), desabilitado (`--nx-subtle`).
- Altura de 40 px, texto digitado em 16 px. Placeholder é exemplo de formato, não instrução.
- Campo monetário mostra o símbolo da moeda junto ao campo e no rótulo acessível.
- Campo decimal não monetário: alinhado à direita, formata ao sair do campo com separador de milhar e até 10 casas.

**Ajuda em tooltip.** Todo campo que tem uma explicação mostra essa explicação num tooltip, visível ao passar o mouse (ou focar) num ícone de informação (`ri-information-line`, 16 px) ao lado do rótulo.

- Tooltip de até 2 linhas (cerca de 120 caracteres), fundo `--nx-tooltip-bg`, fecha com Esc.
- O ícone é um botão com nome "Ajuda: rótulo do campo"; o campo aponta para o tooltip com `aria-describedby`.
- Abaixo do campo fica só a mensagem de erro.
- Em MUI: `Tooltip` envolvendo `RiInformationLine`.

**Data e hora.**

| Tipo | Exibição | Valor enviado à API | Componente |
| --- | --- | --- | --- |
| Data | `27/11/2026` | `2026-11-27` | `type="date"` / MUI `DatePicker` |
| Hora | `14:30` | `14:30:00` | `type="time"` / `TimePicker` |
| Data e hora | `27/11/2026 14:30` | `2026-11-27T14:30:00-03:00` | `type="datetime-local"` / `DateTimePicker` |
| Período | `01/11/2026 até 30/11/2026` | dois valores ISO | dois campos lado a lado com "até" |

- Hora em 24 h; segundos só quando o domínio exigir. Horário de Brasília salvo regra do domínio.
- Em período, a data final não pode ser anterior à inicial; o erro aparece abaixo do grupo.
- Em MUI, use `adapterLocale="pt-br"`.

### Dropdown com filtro

Seleção única e multisseleção usam o mesmo componente, e **os dois têm filtro interno**.

Anatomia:

1. **Gatilho** com a aparência de campo (40 px). Mostra o valor ou "Selecione". Na multisseleção, mostra o primeiro item e um contador (`+2`).
2. **Filtro interno** no topo da lista, com ícone de busca. Recebe o foco ao abrir, ignora maiúsculas e acentos e destaca o trecho encontrado.
3. **Lista** com até 6 opções visíveis (240 px) e rolagem. Cada opção pode ter uma linha auxiliar (banco, agência).
4. **Multisseleção**: caixa de marcação em cada opção e rodapé com a quantidade selecionada e LIMPAR.
5. **Sem resultado**: "Nenhuma opção para “texto”."

Regras:

- Seleção única fecha ao escolher e devolve o foco ao gatilho. Multisseleção fica aberta até Esc, Tab ou clique fora.
- Teclado: setas percorrem as opções filtradas, Enter seleciona ou marca, Esc fecha.
- Erro segue o padrão do formulário: borda vermelha no gatilho e mensagem abaixo.
- Use em filtros, formulários e modais. Para 2 a 4 opções fixas, prefira rádio.
- Acessibilidade: gatilho com `aria-haspopup="listbox"` e `aria-expanded`; filtro com `role="combobox"` e `aria-activedescendant`; lista com `role="listbox"` (e `aria-multiselectable` na multisseleção).
- Em MUI: `Autocomplete` (seleção única) e `Autocomplete multiple disableCloseOnSelect` (multisseleção).

### Badge de estado

Rótulo com o texto genérico do estado (Concluído, Ação necessária, Erro, Informação, Neutro), fundo `*-bg`, texto na cor do estado, raio pill.

### Card

Superfície `--nx-surface`, borda `--nx-divider`, raio 12 px, padding 24 px. Título em `--nx-heading-sm`, ações no rodapé alinhadas à direita.

### Tabela (grid)

- Cabeçalho com a unidade pertinente e ordenação visível na coluna ativa. Colunas sem ordenação explicam o motivo no `title`.
- O título do grid é omitido.
- Valores alinhados à direita, com símbolo de moeda em cada valor e duas casas decimais.
- Coluna **Ações** com três ícones, nesta ordem: **visualizar** (`ri-eye-line`), **editar** (`ri-pencil-line`) e **excluir** (`ri-delete-bin-line`).
- No celular, cartões para listas simples; para dados comparativos, mantenha as colunas com rolagem horizontal só no grid.

### Paginação

- **10, 25, 50 ou 100** itens por página.
- Rodapé: `Exibindo 1 até 10 de 25 registros`.
- No máximo cinco números, com reticências (`1 2 3 ... 9`) e setas `<` `>`.
- Página atual com fundo circular em `--nx-brand`.

### Filtros

- Botão `FILTROS` (`ri-filter-3-line` + seta) ao lado da ação principal, **recolhido no início**. Ao clicar, o painel **abre para baixo**, empurrando o conteúdo; a seta gira e o botão mostra quantos filtros estão aplicados.
- O painel suporta texto livre, dropdown com filtro de seleção única ou de multisseleção, intervalo de datas, intervalo de valores (sempre com símbolo monetário) e booleano por rádio **Sim / Não / Todos**.
- Termina com `FILTRAR` e um botão de limpar só com ícone (`ri-filter-off-line`). Aplicar ou limpar volta à primeira página.
- **Resumo dos filtros (opcional):** abaixo do painel, separado por uma linha, um chip por critério aplicado ("Tipo: Câmbio", "Valor: R$ 1.000,00 até R$ 50.000,00") e a quantidade de resultados. Cada chip tem um X que remove só aquele critério. Use quando o painel fica recolhido na maior parte do tempo e a pessoa precisa ver o que está filtrando.
- Carregando: linhas de estrutura. Vazio: como ajustar ou limpar. Falha: preserve os critérios e ofereça `TENTAR NOVAMENTE`.

### Modal em steps

O modal padrão de cadastro é dividido em etapas, e as etapas aparecem no header.

| Região | Conteúdo | Comportamento |
| --- | --- | --- |
| Header | Título, "Etapa 1 de 3 · Operação e origem", botão fechar e a lista de etapas | Fixo |
| Corpo | Campos da etapa atual; a última etapa é sempre a revisão | Única região com rolagem |
| Rodapé | CANCELAR à esquerda; VOLTAR e CONTINUAR à direita | Fixo |

Etapas no header:

- Lista `<ol>` abaixo do título, com número em círculo e nome curto de cada etapa. De 2 a 5 etapas.
- Etapa atual: fundo `--nx-selected`, número em círculo `--nx-brand` e `aria-current="step"`.
- Etapa concluída: marca de verificação em `--nx-success` sobre `--nx-success-bg`. Etapa futura: número em cinza.
- No celular, só a etapa atual mostra o nome; as outras mostram só o número.

Navegação e validação:

- CONTINUAR valida só a etapa atual. Os erros aparecem nos campos (borda vermelha e mensagem abaixo) e o foco vai para o primeiro inválido.
- VOLTAR some na primeira etapa e preserva tudo o que foi preenchido.
- Na última etapa (revisão), CONTINUAR vira **SALVAR**. Ao clicar, o botão mostra **SALVANDO** com `ri-loader-4-line` girando e fica desabilitado (assim como VOLTAR, CANCELAR e fechar) até a resposta; no guia, a espera simulada é de 3 segundos. Depois o modal fecha e o resultado aparece em Toast de 7 segundos.
- Altura limitada à janela, página ao fundo sem rolagem. Foco preso no diálogo, Esc fecha e o foco volta ao botão de origem.
- Exclusão não usa steps: identifique o registro, explique a consequência e dê foco inicial à ação segura.
- Em MUI: `Dialog` com `Stepper` dentro do `DialogTitle`, `DialogContent` com a rolagem e `DialogActions`.

### Gráficos

Rotule período, unidade e séries. Combine cor com traço, marcador ou rótulo. Ofereça os valores em tabela ou texto.

## Acessibilidade

- Meta **WCAG 2.2 AA**. Meça o par real de texto e fundo em cada ambiente.
- Foco visível em todo elemento interativo: contorno de 2 px, afastamento de 2 px, `--nx-focus` em superfícies claras e branco no menu escuro.
- Tab segue a ordem visual. Modais prendem o foco, fecham com Esc e devolvem o foco à origem.
- Campo com erro: `aria-invalid="true"` e `aria-describedby` apontando para a mensagem.
- Toast de erro usa `role="alert"`; os demais, `role="status"`.
- Teste com teclado, zoom de 200% e largura de 320 px.

Como medir contraste: converta cada canal sRGB, calcule `L = 0,2126R + 0,7152G + 0,0722B` e faça `(L1 + 0,05) / (L2 + 0,05)`. Texto comum precisa de 4,5:1; bordas, ícones e foco, de 3:1.

## Adoção nos sistemas

1. Importe `tokens.css` (ou mapeie os tokens no tema MUI), defina `data-environment` a partir da configuração do ambiente e `data-theme` a partir da preferência do usuário.
2. Monte o layout padrão (menu lateral, cabeçalho com usuário, breadcrumb e título) e o login com Google, usando os arquivos de `imagens/`.
3. Use só tokens semânticos nos componentes e ícones Remix Icon.
4. Troque alertas soltos e `alert()` por Toast de 7 s, e validações por mensagem no formulário.
5. Na revisão, confira: identificação do ambiente, cor da ação principal, menu e fundo, símbolos monetários, rótulos de estado, campos com erro, contraste, teclado e rolagem interna dos modais.
