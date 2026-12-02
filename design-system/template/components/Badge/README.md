# Badge

Rótulo curto, de uma ou duas palavras, que mostra o status ou a categoria de um item.

## Tons

| Tom | Significado | Exemplos |
| --- | --- | --- |
| `neutral` | Sem julgamento, categoria | "Rascunho", "Pessoa física" |
| `primary` | Novo, selecionado, destaque | "Novo", "Plano Pro" |
| `success` | Concluído, ativo, saudável | "Aprovado", "Ativa" |
| `warning` | Precisa de atenção, aguardando | "Pendente", "Vence hoje" |
| `danger` | Erro, bloqueado, vencido | "Recusado", "Atrasado" |
| `info` | Informativo, em andamento | "Em análise", "Processando" |

## Regras

- O tom tem significado; nunca escolha por gosto. O mesmo status usa sempre o mesmo tom no produto inteiro.
- O texto sozinho precisa explicar o status (a cor é reforço). O `dot` é decorativo.
- Badge não é clicável. Para filtro ou seleção, use um Chip.
- Uma ou duas palavras, em frase normal ("Em análise", não "EM ANÁLISE").

## O que o consumidor fornece

O texto em `children` e o `tone`.
