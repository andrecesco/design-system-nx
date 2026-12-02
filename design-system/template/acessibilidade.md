# Acessibilidade

A meta é **WCAG 2.2 nível AA** em todas as telas. Os tokens já foram escolhidos para isso; o que sobra é usá-los do jeito certo e cuidar de teclado, leitores de tela e formulários.

## Contraste já validado

Texto normal precisa de 4.5:1; texto grande (24px ou 18.66px em negrito), bordas de controle, ícones e anel de foco precisam de 3:1. Os piores casos de cada par, medidos sobre o fundo mais difícil (`bg-subtle` ou `bg-surface`):

| Par | Claro | Escuro | Mínimo |
| --- | --- | --- | --- |
| `text-primary` sobre `bg-surface` | 15.8 | 15.1 | 4.5 |
| `text-secondary` sobre `bg-subtle` | 4.8 | 5.3 | 4.5 |
| `text-link` sobre `bg-subtle` | 6.1 | 6.8 | 4.5 |
| `danger-text` sobre `bg-surface` | 7.2 | 8.7 | 4.5 |
| `text-on-primary` sobre `primary` | 4.9 | 7.5 | 4.5 |
| `text-on-primary` sobre `danger` | 5.3 | 7.1 | 4.5 |
| `text-on-primary` sobre `success` | 6.1 | 8.0 | 4.5 |
| `text-on-primary` sobre `info` | 4.7 | 7.8 | 4.5 |
| `gray-900` sobre `warning` | 4.6 | 6.5 | 4.5 |
| `*-text` sobre `*-subtle` (4 status) | 5.7 a 6.7 | 8.4 a 8.5 | 4.5 |
| `border-default` sobre `bg-surface` | 3.7 | 4.3 | 3.0 |
| `focus-ring` sobre `bg-subtle` | 3.1 | 6.8 | 3.0 |

Se você trocar a cor da marca, refaça essas medições antes de publicar (veja **Como adaptar para sua marca**). `text-disabled` não entra na conta: a WCAG isenta controles desabilitados, e é justamente por isso que ele não pode ser usado em conteúdo.

## Foco e teclado

- Todo elemento interativo mostra o anel de foco: `outline: 2px solid var(--focus-ring)` com `outline-offset: 2px`, só no `:focus-visible` (teclado), não no clique.
- Nunca use `outline: none` sem colocar outro indicador no lugar.
- A ordem do Tab segue a ordem visual. Modais prendem o foco dentro deles e devolvem o foco ao botão que os abriu.
- `Esc` fecha modal, menu e popover. `Enter` e `Espaço` acionam botões.

## Alvos de toque

- Altura mínima de controles: `control-md` (40px) no desktop e `control-lg` (48px) em formulários mobile.
- Em telas touch, a área clicável tem pelo menos 44 × 44px, mesmo quando o ícone é menor (aumente o padding, não o ícone).
- Pelo menos `space-2` (8px) entre alvos vizinhos.

## Formulários

- Todo campo tem `<label>` visível ligado ao `id` do campo. Placeholder não substitui label.
- Erro aparece em texto (`danger-text`), ligado ao campo por `aria-describedby`, e o campo recebe `aria-invalid="true"`. A borda vermelha sozinha não basta.
- Campos obrigatórios marcados com `*` e com `required` no HTML.
- Valide ao sair do campo ou ao enviar, não a cada tecla.

## Leitores de tela

- Botão só com ícone: `aria-label` com a ação ("Fechar", "Excluir cliente").
- Alertas de erro e atenção usam `role="alert"` (anunciados na hora); sucesso e informação usam `role="status"` (anunciados sem interromper).
- Badges de status têm texto ("Pendente"); o ponto colorido é decorativo (`aria-hidden`).
- Ícones decorativos levam `aria-hidden="true"`.

## Movimento

Com `prefers-reduced-motion: reduce`, desligue deslocamentos, parallax e animações em loop. Fades curtos podem ficar.

## Como testar

1. **Automático:** axe DevTools ou Lighthouse em cada tela nova (pega cerca de um terço dos problemas).
2. **Teclado:** percorra a tela só com Tab, Shift+Tab, Enter, Espaço e Esc.
3. **Leitor de tela:** NVDA (Windows) ou VoiceOver (macOS/iOS) nos fluxos principais.
4. **Zoom:** a tela continua usável com 200% de zoom e com largura de 320px.
5. **Tema escuro:** revise cada tela nos dois temas.
