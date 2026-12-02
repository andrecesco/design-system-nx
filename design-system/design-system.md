# Design system dos sistemas Nexus

Este guia define a apresentação compartilhada de produtos Nexus. Use o padrão para interfaces de consulta, cadastro e operação.

## O que é um token?

Um token é um nome reutilizável para uma decisão de design. Ele indica a função de um valor, como a cor da ação principal, o espaçamento entre campos ou a altura de uma linha.

O token `--nx-brand` representa a ação principal. Seu valor é `#6A2C91` em DEV, `#12664B` em HML e `#1D3660` em PRD. O token `--nx-space-4` representa um espaçamento de 16 px. Use o nome do token no componente para que o tema aplique o valor correspondente.

[Tokens CSS](tokens.css) · [Guia HTML interativo](index.html)

## Cores por ambiente

| Ambiente | Contexto        | Família    |
| -------- | --------------- | ---------- |
| DEV      | Desenvolvimento | Roxo       |
| HML      | Homologação     | Verde      |
| PRD      | Produção        | Azul Nexus |

| Papel                       | Token CSS                  | DEV       | HML       | PRD       |
| --------------------------- | -------------------------- | --------- | --------- | --------- |
| Ação principal              | `--nx-brand`               | `#6A2C91` | `#12664B` | `#1D3660` |
| Hover da ação               | `--nx-brand-hover`         | `#59227D` | `#0E543D` | `#294979` |
| Ação pressionada            | `--nx-brand-pressed`       | `#471969` | `#0A4532` | `#142746` |
| Link / foco                 | `--nx-link` / `--nx-focus` | `#702D9C` | `#13694D` | `#1674B4` |
| Menu e cabeçalho            | `--nx-menu`                | `#342048` | `#14392C` | `#06253A` |
| Item ativo do menu          | `--nx-menu-active`         | `#5A3379` | `#1B5A42` | `#294979` |
| Fundo da página             | `--nx-canvas`              | `#F7F2FA` | `#F0F7F3` | `#F3F6FA` |
| Seleção em superfície clara | `--nx-selected`            | `#EDE1F6` | `#E0F0E7` | `#E8F1FC` |

- Use os tokens do ambiente em ações principais, links, foco, navegação e fundo da página. Use texto branco sobre o menu e a ação principal.
- Identifique o ambiente com o texto DEV, HML ou PRD no cabeçalho. Marque o item ativo do menu com cor, peso do texto e uma faixa lateral em alto contraste.
- Mantenha superfícies, tipografia e cores de estado compartilhadas. O verde de HML identifica o ambiente. O texto Concluído identifica o resultado de uma operação.

Use `--nx-on-primary` e `--nx-on-menu`, ambos `#FFFFFF`, para texto sobre a ação principal e sobre a navegação escura. Para definir o tema no HTML, use `data-environment="dev"`, `data-environment="hml"` ou `data-environment="prd"` no elemento raiz do sistema.

## Fundamentos compartilhados

### Cores

| Papel              | Token CSS             | Hex       |
| ------------------ | --------------------- | --------- |
| Superfície         | `--nx-surface`        | `#FFFFFF` |
| Texto principal    | `--nx-text`           | `#14233C` |
| Texto auxiliar     | `--nx-muted`          | `#4D5D73` |
| Divisor decorativo | `--nx-divider`        | `#D7E0EB` |
| Borda de controle  | `--nx-control-border` | `#74859A` |

### Tipografia de interface

Use Roboto com Segoe UI ou Arial como alternativas locais. Use numerais tabulares em valores e quantidades.

| Papel            | Token CSS         | Tamanho | Altura de linha | Peso |
| ---------------- | ----------------- | ------- | --------------- | ---- |
| Título de página | `--nx-heading-lg` | 32 px   | 40 px           | 700  |
| Título de seção  | `--nx-heading`    | 24 px   | 32 px           | 600  |
| Título de cartão | `--nx-heading-sm` | 18 px   | 24 px           | 600  |
| Corpo ampliado   | `--nx-body-lg`    | 16 px   | 24 px           | 400  |
| Corpo            | `--nx-body`       | 14 px   | 20 px           | 400  |
| Texto auxiliar   | `--nx-caption`    | 12 px   | 16 px           | 400  |

### Espaçamento, forma e marca

- Use uma escala em múltiplos de 4 px. Os valores são 4, 8, 12, 16, 24, 32 e 48 px.
- Use 8 px entre ícone e texto, 16 px entre controles e 24 px entre seções.
- Use raio de 8 px em campos e botões, e de 12 px em cartões e diálogos.
- Use controles de 40 px no desktop, área de toque de 44 × 44 px e linhas de tabela de 48 px como base.
- Use a marca colorida em fundo claro e a branca em fundo escuro. Preserve a proporção e mantenha 16 px de respiro interno ao redor da marca em cabeçalhos, menus e telas de acesso. Use a textura institucional na autenticação.

### Estados operacionais

Exiba somente o texto genérico da primeira coluna como rótulo do estado. Em tabelas, use texto simples. Use cor como apoio visual e aplique as combinações de texto e fundo em mensagens de feedback.

| Texto exibido   | Token de texto | Hex do texto | Token de fundo    | Hex do fundo |
| --------------- | -------------- | ------------ | ----------------- | ------------ |
| Concluído       | `--nx-success` | `#13604A`    | `--nx-success-bg` | `#E6F5EE`    |
| Ação necessária | `--nx-warning` | `#805000`    | `--nx-warning-bg` | `#FFF2D9`    |
| Erro            | `--nx-danger`  | `#A61E35`    | `--nx-danger-bg`  | `#FCE9EC`    |
| Informação      | `--nx-info`    | `#145487`    | `--nx-info-bg`    | `#E7F2FC`    |
| Neutro          | `--nx-neutral` | `#45566E`    | `--nx-neutral-bg` | `#EDF1F6`    |

## Componentes

### Botões e campos

- Use uma ação principal por região. Mantenha o verbo no celular.
- Durante o envio, exiba o progresso e bloqueie o reenvio.
- Use ícones Material de 20–24 px e dê um nome acessível a botões só com ícone.
- Exiba o símbolo de moeda junto ao campo monetário. Identifique a moeda também no rótulo acessível.
- Use uma mensagem curta que explique o resultado e ofereça uma ação possível.

### Tabelas

- Use cabeçalhos com a unidade pertinente e mantenha a ordenação visível na coluna ativa.
- Exiba o símbolo de moeda em cada valor monetário, inclusive quando o cabeçalho já informa a moeda e quando o valor é zero.
- Use o formato pt-BR. Exemplos de valores monetários são R$ 1.234,56, US$ 1.234,56 e € 1.234,56. Use $ em um contexto que identifique uma única moeda sem ambiguidade.
- Quando a tabela reunir moedas que compartilham $, use símbolos distintos ou exiba também o código ISO da moeda.
- Alinhe valores à direita e use numerais tabulares para comparar montantes.
- Use duas casas decimais como padrão para valores monetários. Aplique a precisão da moeda ou da operação quando houver regra específica.
- Exiba quantidades, percentuais e cotações com a unidade e a precisão do domínio.
- Use dd/MM/aaaa para datas. Use — para valor ausente e exiba zero monetário com o símbolo, como R$ 0,00.
- Reserve a coluna Ações para os ícones de editar e excluir. Dê a cada botão um nome acessível que identifique a ação e o registro.
- No celular, use cartões para listas simples. Em dados comparativos, mantenha as colunas e limite a rolagem horizontal ao grid.

Use o formatador de moeda por valor. A moeda deve vir do registro ou do contexto explícito da coluna.

```js
const formatarMoeda = (valor, moeda) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: moeda }).format(valor)

formatarMoeda(1234.56, 'BRL')
formatarMoeda(1234.56, 'USD')
```

### Filtros

- Dê um rótulo visível a cada filtro e mostre o resultado após aplicar os critérios.
- Em filtros monetários, identifique a moeda e mantenha o símbolo visível junto de cada campo da faixa, como valor mínimo R$ e valor máximo R$.
- Em uma lista multimoeda, selecione a moeda antes de comparar ou filtrar montantes.
- Mostre os filtros aplicados, a quantidade de resultados e a ação Limpar.
- Ao aplicar ou limpar filtros, volte à primeira página. Limpar restaura os valores padrão.
- No carregamento, use linhas de estrutura e anuncie o estado. Quando a busca vier vazia, mostre como ajustar ou limpar os filtros.
- Se a consulta falhar, preserve os critérios e ofereça a ação Tentar novamente.

### Modais

- Use cabeçalho para título, contexto e ação de fechar. Use rodapé para as ações do fluxo.
- Permita rolagem vertical somente no corpo do modal. Mantenha o topo e o rodapé fixos dentro do modal, inclusive em telas pequenas e com zoom.
- Limite a altura do modal à janela, bloqueie a rolagem da página ao fundo e mantenha o corpo flexível. Em MUI, use DialogTitle, DialogContent com a rolagem e DialogActions.
- Mostre erros junto ao campo e preserve o preenchimento ao voltar de etapa ou ao tentar novamente.
- Na exclusão, identifique o registro e explique a consequência. Dê foco inicial à ação segura.

| Região | Comportamento            |
| ------ | ------------------------ |
| Topo   | Fixo dentro do modal     |
| Corpo  | Única região com rolagem |
| Rodapé | Fixo dentro do modal     |

### Gráficos

- Rotule período, unidade e séries.
- Combine cor com traço, marcador ou rótulo.
- Ofereça os valores em tabela ou texto.
- Use a paleta complementar do PDF quando o gráfico precisar de séries adicionais e valide seu contraste.

## Contraste e teclado

### O que é contraste?

- Contraste é a diferença de luminosidade entre dois elementos. A razão 4,5:1 indica que suas luminâncias ajustadas têm uma relação de 4,5 para 1.
- Adote WCAG 2.2 AA como referência. Exija pelo menos 4,5:1 para texto comum e 3:1 para texto grande. Exija 3:1 para partes visuais necessárias para identificar um controle, um estado ou um elemento gráfico.
- Meça o par real de frente e fundo em cada ambiente. Inclua texto auxiliar, links, ícones de ação, bordas necessárias e indicadores de foco.

Texto branco sobre a ação principal tem contraste de 8,82:1 em DEV, 6,94:1 em HML e 12,01:1 em PRD.

### Como medir 4,5:1

1. Converta cada canal RGB de 0–255 para 0–1 e aplique a conversão sRGB. Para cada canal, use \`c/12,92\` quando \`c ≤ 0,04045\` e \`((c + 0,055) / 1,055)²,⁴\` nos demais casos.
2. Calcule a luminância relativa com \`L = 0,2126R + 0,7152G + 0,0722B\`.
3. Separe a maior luminância \`L1\` da menor \`L2\` e calcule \`(L1 + 0,05) / (L2 + 0,05)\`. O resultado deve ser pelo menos \`4,5\` para texto comum.
4. Meça sempre a combinação real de texto e fundo. Texto branco \`#FFFFFF\` sobre DEV \`#6A2C91\` resulta em aproximadamente \`8,82:1\`.

Ferramentas de inspeção de contraste fazem essas quatro etapas automaticamente. A fórmula permite auditar o número e comparar ambientes.

[Contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Contraste de controles e gráficos](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

### Como funciona a navegação por teclado?

- Acessibilidade por teclado permite usar a interface sem mouse. Foco é o indicador visível do controle que recebe a próxima ação.
- Tab avança e Shift+Tab retorna. Enter ativa links e botões. Espaço também ativa botões. Use a ordem visual da tela como referência para a ordem do foco.
- Mostre um contorno de foco de 2 px com afastamento de 2 px. Use o foco do ambiente sobre superfícies claras e branco no menu escuro.
- Em modais, mova o foco para o diálogo, mantenha a ordem de Tab dentro dele, permita fechar com Esc e devolva o foco ao controle de origem ou a outro ponto lógico se o registro tiver sido removido.
- Use nomes acessíveis em ícones e anuncie a atualização da contagem, mensagens de erro e conclusões.

[Operação por teclado](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) · [Indicador de foco](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)

## Toasts

## Grids, paginação e filtros

- Toda tela com grid oferece **10, 25, 50 ou 100 itens por página**.
- O rodapé usa o formato: `Exibindo 1 até 10 de 25 registros`.
- A paginação exibe no máximo cinco números; quando houver mais páginas, use reticências (`1 2 3 ... 9`) e setas `<` e `>`.
- A página atual tem fundo circular na cor primária do ambiente; números e setas possuem estado de hover.
- O título do grid é omitido. Colunas ordenáveis alternam crescente/decrescente; colunas sem ordenação ficam desabilitadas e explicam o motivo no `title`.
- Botões usam texto em caixa alta. Ações de edição e exclusão são representadas por ícones.
- O botão `FILTROS` fica ao lado de `NOVA TRANSFERÊNCIA`, inicia recolhido e usa ícone de funil com seta de expansão. O painel suporta texto livre, dropdown com filtro interno, multi-seleção, seleção única, intervalo de datas, intervalo de valores (sempre com símbolo monetário) e booleano por rádio **Sim / Não / Todos**.
- Após filtrar, exiba o resumo dos filtros e o link `Expandir Detalhamento` / `Retrair detalhamento`; finalize com `FILTRAR` e um botão de limpar somente com ícone.

Toasts são mensagens breves para o resultado geral de uma ação. O componente aparece no canto superior direito e desaparece após 7 segundos.

| Variante | Texto de exemplo                                     | Texto HEX / RGB             | Fundo HEX / RGB               | Papel                                           |
| -------- | ---------------------------------------------------- | --------------------------- | ----------------------------- | ----------------------------------------------- |
| Sucesso  | Concluído. Transferência salva com sucesso.          | \`#13604A\` / (19, 96, 74)  | \`#E6F5EE\` / (230, 245, 238) | \`role="status"\`                               |
| Erro     | Erro. Não foi possível salvar a transferência.       | \`#A61E35\` / (166, 30, 53) | \`#FCE9EC\` / (252, 233, 236) | \`role="alert"\` quando exigir atenção imediata |
| Warning  | Ação necessária. Revise os dados antes de continuar. | \`#805000\` / (128, 80, 0)  | \`#FFF2D9\` / (255, 242, 217) | \`role="status"\`                               |

- Posicione no canto superior direito, com 16 px das bordas no desktop e 12 px no celular.
- Use texto e cor juntos. A cor reforça o significado e não substitui a mensagem.
- Defina duração de 7.000 ms e inclua botão de fechar.
- Não use Toast para validação de campo. Mostre o erro junto ao campo e use o Toast para o resultado geral da ação.

## Aplicação por ambiente

Os exemplos de páginas foram removidos deste guia. A implementação deve aplicar os mesmos tokens compartilhados com `data-environment="dev"`, `data-environment="hml"` ou `data-environment="prd"`. As cores de ambiente continuam distintas: roxo em DEV, verde em HML e azul Nexus em PRD.

## Adoção nos sistemas

- Aplique os tokens no tema raiz a partir do ambiente configurado. Em MUI, mapeie paleta, tipografia, espaçamento e componentes no `ThemeProvider`.
- Use os limites de 600 px para controles em telas estreitas e 900 px para navegação compacta como ponto de partida.
- Em telas existentes, preserve as regras de negócio e mapeie os estados específicos para a apresentação definida neste guia.
- Ao revisar a implementação, confira a identificação do ambiente, a cor da ação principal, menu e fundo, os símbolos monetários, os rótulos de estado, o contraste, o teclado e a rolagem interna dos modais.
