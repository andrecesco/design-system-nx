# Alert

Mensagem de feedback que fica dentro da página, perto do conteúdo a que se refere.

## Tons

- `info`: contexto útil que não exige ação ("A importação pode levar alguns minutos").
- `success`: confirmação de algo que a pessoa fez ("Cliente cadastrado").
- `warning`: algo que pode dar errado se ignorado ("O certificado vence em 7 dias").
- `danger`: algo deu errado e impede seguir ("Não foi possível salvar").

## Anatomia

Ícone do tom (`icon-md`), título curto em `title`, texto de apoio em `children`, ações opcionais e botão de fechar quando há `onClose`. Fundo `*-subtle`, raio `radius-md`, padding `space-4`.

## Regras

- Título de até 6 palavras; o texto diz o que fazer em seguida.
- `danger` e `warning` são anunciados na hora pelo leitor de tela (`role="alert"`); use com parcimônia.
- Não empilhe mais de dois alertas. Se há vários erros de formulário, mostre um resumo e os erros em cada campo.
- Alertas de erro não somem sozinhos. Para confirmações passageiras, use um Toast.
- Alerta não substitui a mensagem de erro do campo: são complementares.

## O que o consumidor fornece

`tone`, `title`, o texto em `children`, botões em `actions` e `onClose` se puder ser dispensado.
