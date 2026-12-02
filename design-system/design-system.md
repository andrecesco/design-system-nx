# Design system Nexus

Padrão de interface para todos os sistemas Nexus, em projetos novos e na evolução dos existentes. A estrutura segue o modelo da pasta [`template/`](template/README.md): tokens em camadas, fundamentos, componentes com anatomia, estados e regras, e acessibilidade. Os valores, os temas por ambiente e as regras de negócio são os da Nexus.

[Tokens CSS](tokens.css) · [Guia HTML interativo](index.html) · [Modelo de referência](template/README.md)

## Princípios

1. **O ambiente sempre visível.** DEV, HML e PRD têm cores próprias e o nome do ambiente no cabeçalho. Ninguém deve confundir homologação com produção.
2. **Token, nunca valor solto.** Componentes usam só tokens semânticos (`--nx-brand`, `--nx-muted`, `--nx-space-4`). Um HEX escrito direto num componente é um bug.
3. **Acessível por padrão.** WCAG 2.2 AA: 4,5:1 para texto, 3:1 para bordas de controle, ícones e foco.
4. **Uma ação principal por região.** O botão primário aparece no máximo uma vez por página, modal ou cartão.
5. **Feedback no lugar certo.** Resultado geral de uma ação vai no Toast de 7 segundos. Erro de preenchimento vai no próprio campo, com borda vermelha e mensagem abaixo.
6. **Dados financeiros sem ambiguidade.** Moeda sempre visível, formato pt-BR, números tabulares.

## Como os tokens funcionam: 3 camadas

| Camada | Exemplo | Quem usa |
| --- | --- | --- |
| **Primitivo**: valor bruto, sem intenção | `--nx-p-green-700` = `#12664B` | Só os tokens semânticos |
| **Semântico**: a intenção, muda por ambiente | `--nx-brand` = roxo em DEV, verde em HML, azul em PRD | Componentes e telas |
| **Componente**: decisão local | `--nx-field-border-error` = `var(--nx-danger)` | O próprio componente |

O ambiente é escolhido com `data-environment="dev"`, `"hml"` ou `"prd"` no elemento raiz (`<html>`). Sem o atributo, vale PRD. Em MUI, mapeie os semânticos no `ThemeProvider` (`palette.primary.main = --nx-brand`, e assim por diante).

## Cores

### Cores por ambiente

| Papel | Token | DEV | HML | PRD |
| --- | --- | --- | --- | --- |
| Ação principal | `--nx-brand` | `#6A2C91` | `#12664B` | `#1D3660` |
| Hover da ação | `--nx-brand-hover` | `#59227D` | `#0E543D` | `#294979` |
| Ação pressionada | `--nx-brand-pressed` | `#471969` | `#0A4532` | `#142746` |
| Link / foco | `--nx-link` / `--nx-focus` | `#702D9C` | `#13694D` | `#1674B4` |
| Menu e cabeçalho | `--nx-menu` | `#342048` | `#14392C` | `#06253A` |
| Item ativo do menu | `--nx-menu-active` | `#5A3379` | `#1B5A42` | `#294979` |
| Fundo da página | `--nx-canvas` | `#F7F2FA` | `#F0F7F3` | `#F3F6FA` |
| Seleção em superfície clara | `--nx-selected` | `#EDE1F6` | `#E0F0E7` | `#E8F1FC` |

Texto sobre a ação principal e sobre o menu: `--nx-on-primary` e `--nx-on-menu`, ambos `#FFFFFF`. Contraste do branco sobre a ação principal: 8,82:1 em DEV, 6,94:1 em HML e 12,01:1 em PRD.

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

## Espaçamento e grid

Base de **4 px**. Valores: 4, 8, 12, 16, 24, 32 e 48 px (`--nx-space-1` a `--nx-space-12`).

| Relação | Token |
| --- | --- |
| Rótulo ↔ campo, campo ↔ mensagem | `--nx-space-1` (4) |
| Ícone ↔ texto, botões lado a lado | `--nx-space-2` (8) |
| Entre controles, padding de botão e alerta | `--nx-space-4` (16) |
| Padding de cartão, entre seções | `--nx-space-6` (24) |
| Entre blocos de página | `--nx-space-8` (32) |

Pontos de quebra iniciais: 600 px para controles em telas estreitas e 900 px para navegação compacta (menu recolhido).

## Forma

`--nx-radius` (8 px) em campos e botões, `--nx-radius-lg` (12 px) em cartões e diálogos, `--nx-radius-pill` em badges e na paginação. Um elemento dentro de outro usa raio menor que o do pai.

## Tamanhos

Controles de 40 px no desktop (`--nx-control-height`), área de toque de 44 × 44 px, linhas de tabela de 48 px. Ícones Material de 20 px em botões e campos, 24 px na navegação.

## Elevação

Cinco níveis: `--nx-shadow-xs` (campo), `-sm` (cartão em repouso), `-md` (dropdown, painel de filtros), `-lg` (toast) e `-overlay` (modal). Quanto mais o elemento flutua, maior a sombra.

## Movimento

- Hover, foco e troca de cor: 120 ms (`--nx-duration-fast`), curva `--nx-ease`.
- Entrada de toast e menu: 200 ms. Saída: 150 ms. Modais: 250 ms.
- Com `prefers-reduced-motion: reduce`, troque deslocamentos por fade ou desligue.

## Iconografia e marca

- Material Icons, sempre o mesmo pacote. 20–24 px, cor por `currentColor`.
- Botão só com ícone tem nome acessível que identifica ação e registro ("Excluir transferência de 27/11/2026").
- Marca colorida em fundo claro e branca em fundo escuro, com 16 px de respiro em cabeçalhos, menus e telas de acesso. Textura institucional na autenticação.

## Voz e conteúdo

- Português do Brasil. **Botões em caixa alta** (`NOVA TRANSFERÊNCIA`, `FILTRAR`, `SALVAR`), começando com verbo sempre que possível. Demais textos em frase normal.
- Mensagens dizem o que houve e como resolver: "Informe o valor da transferência." em vez de "Campo obrigatório".
- Moeda: `R$ 1.234,56`, `US$ 1.234,56`, `€ 1.234,56`. Zero monetário com símbolo: `R$ 0,00`. Valor ausente: `—`.
- Datas em `dd/MM/aaaa`.
- Sem exclamações em mensagens do sistema e sem emoji.

```js
const formatarMoeda = (valor, moeda) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: moeda }).format(valor)
```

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
3. **Mensagem** logo abaixo do campo, a 4 px, em `--nx-caption` e cor `--nx-field-message-error`, com ícone de erro de 16 px. A mensagem substitui o texto de ajuda enquanto o erro existir.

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

Em MUI: `<TextField error helperText="Informe o valor da transferência." />`, com `palette.error.main` mapeado para `--nx-danger`.

## Componentes

Cada componente tem uma prévia ao vivo no [guia HTML](index.html).

### Button

- Variantes: **primário** (preenchido com `--nx-brand`), **secundário** (borda `--nx-control-border`), **texto** (cor `--nx-link`) e **perigo** (preenchido com `--nx-danger`, só em confirmação de exclusão).
- Uma ação principal por região. Texto em caixa alta, ícone opcional à esquerda.
- Durante o envio, mostre progresso, desabilite e marque `aria-busy`. Bloqueie reenvio.
- Ações de editar e excluir em tabelas são botões só com ícone.

### Campo de texto (Input)

- Estados: padrão, hover (borda `--nx-text`), foco (anel `--nx-focus`), **erro** (ver acima), desabilitado (`--nx-subtle`).
- Altura de 40 px, texto digitado em 16 px.
- Campo monetário mostra o símbolo da moeda junto ao campo e no rótulo acessível.
- Placeholder é exemplo de formato, não instrução.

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
- Coluna **Ações** só com os ícones de editar e excluir.
- No celular, cartões para listas simples; para dados comparativos, mantenha as colunas com rolagem horizontal só no grid.

### Paginação

- **10, 25, 50 ou 100** itens por página.
- Rodapé: `Exibindo 1 até 10 de 25 registros`.
- No máximo cinco números, com reticências (`1 2 3 ... 9`) e setas `<` `>`.
- Página atual com fundo circular em `--nx-brand`.

### Filtros

- Botão `FILTROS` ao lado da ação principal, recolhido no início, com ícone de funil.
- O painel suporta texto livre, dropdown com filtro de seleção única ou de multisseleção, intervalo de datas, intervalo de valores (sempre com símbolo monetário) e booleano por rádio **Sim / Não / Todos**.
- Termina com `FILTRAR` e um botão de limpar só com ícone. Aplicar ou limpar volta à primeira página.
- Depois de filtrar, mostre o resumo dos filtros, a quantidade de resultados e o link `Expandir detalhamento` / `Retrair detalhamento`.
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
- Na última etapa (revisão), CONTINUAR vira a ação final, como CONFIRMAR. Ao confirmar, o modal fecha e o resultado aparece em Toast de 7 segundos.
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

1. Importe `tokens.css` (ou mapeie os tokens no tema MUI) e defina `data-environment` a partir da configuração do ambiente.
2. Use só tokens semânticos nos componentes.
3. Troque alertas soltos e `alert()` por Toast de 7 s, e validações por mensagem no formulário.
4. Na revisão, confira: identificação do ambiente, cor da ação principal, menu e fundo, símbolos monetários, rótulos de estado, campos com erro, contraste, teclado e rolagem interna dos modais.
