# Input

Campo de texto de uma linha, com label visível, texto de ajuda e mensagem de erro.

## Anatomia

1. **Label** (`label-md`, `text-primary`), sempre visível. `*` em vermelho quando obrigatório.
2. **Campo** (`control-md`, `radius-md`, borda `border-default`). O texto digitado tem 16px.
3. **Helper ou erro** (`caption`). O erro substitui o helper e usa `danger-text`.

## Estados

Padrão, hover (`border-strong`), foco (anel `focus-ring` + borda `primary`), erro (borda `danger`), desabilitado (`bg-subtle` + `text-disabled`).

## Regras

- Placeholder é exemplo de formato ("000.000.000-00"), não instrução. A instrução vai no label ou no helper.
- Valide ao sair do campo ou ao enviar, nunca a cada tecla.
- A mensagem de erro diz como resolver: "CPF inválido. Confira os 11 dígitos."
- Use o `type` certo (`email`, `tel`, `number`) e `autoComplete` para o teclado e o preenchimento automático funcionarem.
- Largura do campo proporcional ao conteúdo esperado (CEP é curto, endereço é longo).

## Acessibilidade

O componente liga label e campo pelo `id`, liga a mensagem por `aria-describedby` e marca `aria-invalid` quando há `error`. Passe `required` para campos obrigatórios.

## O que o consumidor fornece

`label`, `value`/`onChange` (ou `defaultValue`), `helperText` opcional e `error` quando a validação falha.
