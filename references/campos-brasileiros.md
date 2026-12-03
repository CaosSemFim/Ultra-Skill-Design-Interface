# Campos brasileiros

Consulte quando o serviço precisar de um endereço, telefone ou documento brasileiro. Um formulário em outro idioma também pode exigir esses dados. Use o idioma escolhido pela pessoa para os rótulos e as mensagens.

- **Documentos e contato.** Trate identificadores como texto para preservar zeros à esquerda. Em CPF ou CEP, sugira teclado numérico; em telefone, use teclado telefônico. Permita colar com ou sem pontuação e use `autocomplete` apropriado (por exemplo, `postal-code` e `tel`).
- **CNPJ.** Aceite os formatos numérico e alfanumérico, com 12 posições de A–Z ou 0–9 e dois dígitos verificadores numéricos. Preserve letras na máscara, na colagem, na validação e no envio. Ofereça teclado com letras e use o validador do projeto se comportar ambos os formatos. [Especificação da Receita Federal](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/cnpj/cnpj-alfanumerico.pdf)

Quando o produto também oferecer português do Brasil, teste mensagens como “Nenhum arquivo”, “1 arquivo” e “2 arquivos”. Para uma transação em reais apresentada nessa localidade, confira um valor como `R$ 1.234,56` com o formatador do projeto.
