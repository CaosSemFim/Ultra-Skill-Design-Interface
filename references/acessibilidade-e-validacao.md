# Acessibilidade, implementação e validação

## Escolha um percurso que revele o problema

Comece pela tarefa que motivou a mudança. Em uma correção local, reproduza o defeito pelo ponto de entrada habitual e repita o percurso após o ajuste. Em um fluxo novo, complete a tarefa principal e exercite uma condição que possa alterar o resultado. Escolha os casos pertinentes abaixo.

| Cenário | Como conferir |
|---|---|
| Lista ou busca | Busque, abra um item e volte. Confira filtro, posição e item selecionado quando o retorno exigir esse contexto. Se a ação retirar o último item do filtro, confira a mensagem da lista vazia e o próximo destino de foco ao fechar o detalhe. Distinga primeiro acesso, filtro sem resultados, contagem zero, dado desconhecido e falha de carregamento. |
| Formulário ou edição | Envie um valor inválido, encontre a mensagem, corrija e conclua sem refazer os campos válidos. Associe erro e rótulo ao campo. Em formulário longo, quando usar um resumo de erros, leve o foco a ele após o envio e vincule cada mensagem ao campo. Se uma resposta alterar as perguntas seguintes, peça as informações afetadas e retome a revisão. |
| Gravação, publicação ou ação em lote | Leia os contratos e componentes existentes. Delimite quais itens a ação afeta e, quando fizer sentido, ofereça desfazer. Observe o estado de espera e confirme a persistência na próxima consulta usada pela pessoa. Em ambiente de teste, se houver risco de duplicação, repita o envio. Em falha parcial, identifique o que foi concluído e permita retomar os itens pendentes. |
| Conteúdo adaptativo | Redimensione até onde a composição muda. Examine uma largura estreita, uma ampla e a transição problemática. Experimente título comprido, valor grande e mídia indisponível onde couber. Confira recortes, sobreposições, ordem de leitura e acesso às ações. Na web, verifique se a página passou a rolar lateralmente, inclusive com o detalhe aberto ou a lista vazia. Em tabelas que exigem comparação, preserve rótulos e unidades e contenha a rolagem no trecho que precisa dela. |
| Dispositivo, voz ou áudio | Em TV, percorra a tarefa com as setas e volte. No toque, acione alvos próximos. Em voz, provoque um entendimento incorreto e peça correção ou repetição. Confira o retorno e a alternativa disponível no contexto de uso. |

Em um app nativo ou desktop, use os recursos de acessibilidade da plataforma. Verifique nomes, ações, ordem de foco e aumento do texto nos componentes alterados. Em voz ou TV, teste com o meio de entrada disponível e registre qual foi usado.

## Verificações dirigidas para web

Considere a versão e o nível de WCAG definidos pelo projeto. A tabela cobre verificações selecionadas da WCAG 2.2 e práticas de implementação. Para declarar conformidade, avalie os critérios aplicáveis no escopo completo, incluindo processos de ponta a ponta. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

| Situação | O que observar |
|---|---|
| Estrutura, idioma e campos | Use links para navegar e botões nativos para executar ações. Confira se o `lang` do documento corresponde ao idioma predominante (3.1.1). Em campos de texto, mantenha o rótulo visível após digitar e associe-o ao campo. O nome acessível deve conter o texto do rótulo visível (2.5.3). Se um comando estiver indisponível e isso afetar a tarefa, explique no próprio fluxo o que o habilita. |
| Teclado e foco | Percorra a tarefa com Tab, Shift+Tab e as teclas apropriadas ao controle. Confira sequência e foco visível, inclusive em cores forçadas quando houver foco personalizado. Use um contorno que continue identificável nesse modo. Verifique se barras fixas encobrem por completo o componente focado (2.4.11). Para conteúdo aberto pela pessoa, considere se ela consegue revelar o foco sem avançá-lo. |
| Modal ou menu | Abra e feche com o teclado. No modal, posicione o foco dentro, contenha Tab e Shift+Tab enquanto estiver aberto e devolva o foco ao acionador ou ao próximo destino lógico. Em navegação expansível, verifique se o controle expõe o estado aberto e permite chegar aos links. [Padrão de diálogo modal](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) |
| Texto e contraste | Meça o texto sobre o fundo exibido. O mínimo AA é 4,5:1 para texto comum e 3:1 para texto grande (a partir de 18 pt ou 24 px CSS, ou 14 pt em negrito, cerca de 18,67 px CSS), observadas as exceções. Compare a razão antes de arredondar. Em cada tema oferecido, confira também as pistas visuais necessárias para identificar controles e estados, e as partes do gráfico necessárias à compreensão. Essas pistas exigem 3:1 contra cores adjacentes, com as exceções de 1.4.11. Diferencie estados também por texto ou forma. |
| Ampliação e refluxo | Preserve a ampliação pelo usuário. Em página com rolagem vertical, verifique o refluxo à largura equivalente a 320 px CSS. Restrinja a rolagem em duas dimensões aos trechos que a exigem para uso ou significado, como uma tabela comparativa (1.4.10). |
| Ponteiro e movimento | Meça a área acionável completa. O critério 2.5.8 especifica 24 × 24 pixels CSS e admite exceções, inclusive de espaçamento. Para arrastar, verifique alternativa com um único ponteiro sem arrastar, ressalvadas as exceções de 2.5.7. Ative a preferência por movimento reduzido e confira se o resultado da transição continua perceptível. |
| Imagem, gráfico ou aviso | Descreva o propósito da imagem informativa. Em HTML, use `alt=""` na imagem decorativa e dê nome funcional ao botão de ícone. Ofereça equivalente textual aos dados relevantes de um gráfico. Em avisos de resultado ou espera que atendem à definição de mensagem de estado (4.1.3), teste o anúncio por tecnologia assistiva sem transferir o foco. |

## Como capturar e medir

1. Abra a entrada habitual no navegador disponível e reproduza o estado relevante, como a lista filtrada com o detalhe aberto. Use dados de teste. Em redesenho, registre antes e depois na mesma rota, com os mesmos dados, tema, estado e dimensões.
2. Capture a área visível estreita e a ampla quando a mudança afetar a composição (por exemplo, 375 × 812 e 1280 × 800 px CSS). Inclua o ponto em que o layout quebra. Aguarde o conteúdo do estado que está comparando, inclusive fontes e mídia se influírem na medida. Confira as imagens em tamanho real. Para um defeito com teclado virtual, reproduza com o teclado aberto no dispositivo ou emulador que o apresente. Se isso faltar, registre a limitação.
3. Selecione a ferramenta pertinente. Para texto e fundo sólidos, rode `python3 scripts/contraste.py '#6b7280' '#ffffff'` a partir da raiz da skill. Para transparência, obtenha as cores após a composição. Sobre gradiente ou foto, avalie a região de menor contraste sob o texto, nos recortes e estados em uso.

Para triagem do DOM, execute o conteúdo de `scripts/verificar-pagina.js` no console da página ou, em uma sessão Playwright existente com Node.js, use o trecho abaixo a partir da raiz da skill. O exemplo pressupõe que a página já está na largura estreita e no estado escolhido. Para repetir, ajuste a largura antes de reproduzir cada estado.

```js
import { readFile } from 'node:fs/promises';

const verificacao = await readFile('scripts/verificar-pagina.js', 'utf8');
const resultado = await page.evaluate(verificacao);
console.log(resultado);
await page.screenshot({ path: 'tela-estreita.png' });
```

Inspecione cada pista na tela e, para nomes e rótulos, na árvore de acessibilidade. Alvo pequeno pode atender a uma exceção. Conteúdo que ultrapassa a borda pode estar contido em uma região de rolagem intencional. Percorra também o caminho por teclado e use tecnologia assistiva para verificar anúncios quando forem parte da tarefa. Registre quais verificações foram possíveis.

## Execução e evidência

Em um produto executável, use os testes pertinentes do repositório e confira a tarefa na interface renderizada. Em ajuste de CSS compartilhado, confira os estilos aplicados e outra ocorrência do componente. Reserve espaço para mídias e, quando afetarem a tarefa, observe carregamento e estabilidade com rede lenta.

Para um achado, registre superfície, condição, ação, efeito observado e como reproduzi-lo. Um achado como “a 360 px de largura, ao focar o último campo, a barra fixa cobre a mensagem de erro” permite repetir o teste. Em protótipo, identifique as interações simuladas. Com captura estática, limite as conclusões ao visível e indique como verificar as hipóteses. Reserve afirmações sobre usuários a observação ou dados de uso identificados.

Para dados de campo, as referências de bom desempenho são LCP até 2,5 s, INP até 200 ms e CLS até 0,1 no percentil 75, avaliadas por celular e desktop. Ao medir localmente, informe ambiente, cenário e valor medido. [Core Web Vitals](https://web.dev/articles/vitals)

## Consultas por tema

- Critérios e exceções. [Contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Contraste de controles e gráficos](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · [Nome e rótulo](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) · [Alvos](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [Refluxo](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [Foco encoberto](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) · [Arrastar](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) · [Mensagens de estado](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- Formulários e alternativas para imagens. [Resumo de erros](https://design-system.service.gov.uk/components/error-summary/) · [Revisão de respostas](https://design-system.service.gov.uk/patterns/check-answers/) · [Guia de imagens da WAI](https://www.w3.org/WAI/tutorials/images/)
