# Design System Nexus

Padrão de interface de todos os sistemas Nexus: cores por ambiente, tipografia, espaçamento, layout, login, mensagens e componentes. Vale para projetos novos e para a evolução dos sistemas existentes.

## O que tem aqui

| Arquivo | Para que serve |
| --- | --- |
| [`design-system/tokens.css`](design-system/tokens.css) | Fonte da verdade: cores, fontes, espaçamentos, raios, sombras, movimento, ambientes (DEV, HML, PRD) e tema claro/escuro. É o único arquivo que o sistema precisa importar. |
| [`design-system/design-system.md`](design-system/design-system.md) | Regras completas, escritas como instruções para IA e para desenvolvedores. Entregue este arquivo à IA ao criar uma tela. |
| [`design-system/index.html`](design-system/index.html) | Guia visual e interativo, com exemplos funcionando de cada padrão. Usa `guide.css` e `guide.js`. |
| [`design-system/imagens/`](design-system/imagens) | Logos Nexus e imagem de fundo do menu (`sidebar2.png`). |
| [`design-system/template/`](design-system/template) | Modelo de mercado que deu a estrutura do guia. Só referência: os valores Nexus prevalecem. |

## Como ver o guia

Abra `design-system/index.html` no navegador (funciona direto do disco, sem servidor). No topo dá para trocar o ambiente (DEV, HML, PRD) e, no menu do usuário, o tema claro/escuro.

## Como usar em um sistema novo

1. Copie `tokens.css` e a pasta `imagens/` para o projeto e importe o CSS.
2. Configure o `<html>` com os atributos do sistema:

   ```html
   <html lang="pt-BR" data-environment="dev" data-theme="light" data-brand-logo="nexus" data-menu-image="on">
   ```

   | Atributo | Valores | Sem o atributo |
   | --- | --- | --- |
   | `data-environment` | `dev`, `hml`, `prd` | PRD |
   | `data-theme` | `light`, `dark` | Segue o sistema operacional |
   | `data-brand-logo` | `own` (logo do sistema), `nexus` | Sem logo: iniciais + nome do sistema |
   | `data-menu-image` | `on` (imagem de fundo no menu) | Cor sólida |

3. Use só os tokens (`var(--nx-…)`) em componentes. Nunca escreva cores ou tamanhos soltos.
4. Siga o `design-system.md` para layout, login, mensagens e componentes. Para criar telas com IA, anexe esse arquivo ao pedido.

## Resumo dos padrões

- **Ambientes:** menu e cabeçalho na mesma cor sólida. DEV verde `#14392C`, HML roxo `#342048`, PRD azul `#06253A`.
- **Layout:** menu lateral recolhível pelo botão hambúrguer no cabeçalho, usuário logado à direita, breadcrumb e título em toda página. Logo e imagem de fundo do menu são opcionais.
- **Login:** só conta Google, tela dividida entre marca e box de login.
- **Mensagens:** Toast de 7 segundos para o resultado de uma ação; erro de campo com borda vermelha e mensagem abaixo.
- **Componentes:** botões, campos (com data, hora e decimais), dropdowns com filtro, tabela com ações visualizar/editar/excluir, filtros recolhíveis e modal em etapas.
- **Base técnica:** fonte Roboto, ícones Remix Icon, MUI como biblioteca de referência, WCAG 2.2 AA.

## Como contribuir

Toda mudança de padrão altera os três juntos: `tokens.css`, `design-system.md` e o exemplo no `index.html`. Abra um pull request descrevendo o que muda para os sistemas que já usam o padrão.
