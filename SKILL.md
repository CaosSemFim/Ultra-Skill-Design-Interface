---
name: design-de-interfaces
description: Design global de interfaces de usuário (UI/UX, user interface design, interaction design). Crie, redesenhe, implemente ou audite sites, apps nativos, sistemas desktop, painéis, TV e voz em qualquer setor, idioma ou mercado. Use para protótipos, direção visual, revisão de telas, acessibilidade e ajustes como “quebrou no celular”, “fix the layout” ou “siga este Figma”. Pedidos exclusivamente sobre interfaces de programação, contratos de API ou arquitetura ficam fora do escopo.
---

# Design de interfaces

Comece pela tarefa de quem usa o produto. Em uma galeria, o primeiro plano pode pertencer à obra. Em uma fila de trabalho, pode pertencer à pendência que exige uma decisão. Escolha o que a pessoa precisa perceber, comparar ou fazer e use esse critério até a entrega.

## Acerte o tipo de entrega

| O que a pessoa pede | Como concluir |
|---|---|
| Criar um site, tela ou recurso funcional | Entregue a implementação no projeto quando o ambiente permitir. Ligue as ações do fluxo pedido, inclusive o retorno, até um resultado que a pessoa possa conferir. Se faltar uma integração, identifique com precisão o comportamento demonstrativo. |
| Desenhar, prototipar ou especificar | Use o formato pedido. Em um protótipo, represente as transições que mudam a decisão. Em uma especificação textual, descreva conteúdo, ordem, comportamento e condição de conclusão. Em voz, escreva o diálogo e a recuperação de um mal-entendido. |
| Redesenhar ou corrigir | Inspecione a tela e o caminho de uso atuais. Preserve os dados, as funções e os padrões que o pedido mantém. Limite um ajuste pontual ao componente e aos contextos em que ele aparece. |
| Implementar um design fornecido | Para um design próprio ou autorizado, compare a implementação com a referência na mesma largura, estado e conteúdo. Confira alinhamentos, tipografia, recorte e comportamento. Registre uma diferença relevante e seu motivo. Se a referência de terceiros for inspiração, traduza os atributos desejados em uma composição original. |
| Mudar tema, fonte ou espaçamento do produto | Localize os valores compartilhados e suas ocorrências. Experimente a mudança em uma superfície representativa, incluindo um estado de interação. Aplique ao alcance pedido e confira outra tela afetada. |
| Explorar direções | Mantenha a tarefa e o conteúdo constantes. Para conceitos, mostre como cada composição muda a experiência. Para um teste de uma variável, isole a decisão em estudo. Se a quantidade estiver aberta, duas direções comparáveis bastam. |
| Auditar uma interface | Entregue os achados em ordem de impacto. Para cada um, indique localização, evidência, efeito provável, correção e critério de verificação. Dê prioridade a impedimentos de conclusão, perda de trabalho e decisões ambíguas. Implemente correções quando o pedido incluir a execução. |

Use o público, a marca, a plataforma e a tecnologia de cada projeto como ponto de partida. Escreva a interface no idioma definido pelo produto ou pelo pedido. Uma pessoa pode pedir em português uma interface em japonês. Use a configuração do produto para determinar os formatos regionais e os dados necessários para a tarefa. Confira regras que mudam a tarefa, como obrigatoriedade de um documento ou disponibilidade de desfazer, antes de apresentá-las como requisito. Se uma informação indispensável puder mudar a entrega inteira, faça uma pergunta específica. Resolva escolhas reversíveis e declare uma hipótese apenas quando ela afetar o resultado.

## Projete a partir do conteúdo

1. **Reconheça o contexto.** Identifique público, situação de uso, tarefa principal e sinal de conclusão. Num produto existente, percorra a entrada habitual e examine um componente vizinho, as regras de negócio e o sistema visual. Com apenas uma captura, parta do que se vê.
2. **Escolha a direção.** Para criar, reinterpretar uma referência ou alterar a linguagem visual, leia [Direção visual](references/direcao-visual.md). Escolha o que merece o primeiro olhar e traduza isso em hierarquia, enquadramento ou espaço. Mostre a mesma escolha num segundo estado. Num reparo local, parta dos padrões da tela em uso.
3. **Desenhe o percurso.** Para navegação, formulários, listas, gráficos, textos ou operações, consulte [Fluxos, conteúdo e padrões por atividade](references/composicao-e-atividades.md). Aproxime dados usados na mesma decisão, preserve contexto ao voltar e nomeie comandos pelo efeito. Use conteúdo autorizado ou exemplos reconhecíveis como demonstração.
4. **Adapte a experiência.** Reordene o conteúdo quando ele deixar de caber. Preserve informação e ação essenciais com toque, teclado, controle remoto ou voz, conforme o meio. Use as convenções da plataforma para navegação, retorno e foco. Se o fluxo envolver idiomas ou mercados diferentes, consulte a seção de localização em [Fluxos e conteúdo](references/composicao-e-atividades.md#localização-da-interface). Para um formulário que peça identificadores brasileiros, consulte [Campos brasileiros](references/campos-brasileiros.md).
5. **Construa no projeto.** Reutilize os componentes e os contratos existentes. Ao implementar ou auditar, escolha os testes cabíveis em [Acessibilidade, implementação e validação](references/acessibilidade-e-validacao.md). Em uma especificação, transforme o risco principal em critério de aceite que outra pessoa consiga repetir.

## Antes de entregar

- **Composição.** Se a superfície for visual e executável, veja-a renderizada na largura estreita, na ampla e onde a composição muda, conforme o defeito. Experimente o conteúdo que mais a pressiona. Confira recorte, associação de legenda e rolagem lateral com o detalhe aberto.
- **Ação.** Faça o percurso desde a entrada habitual. Confira o resultado onde a pessoa irá procurá-lo. Exercite vazio, espera, erro ou retomada quando afetados. Verifique os controles com a entrada principal da plataforma e confira o destino do foco quando aplicável.
- **Leitura.** Confira os rótulos reais, unidades, plurais e contraste nos estados alterados. Para web, há uma [calculadora de contraste](scripts/contraste.py) e uma [triagem da página renderizada](scripts/verificar-pagina.js). Use-as onde respondam a uma dúvida concreta.

Corrija o que observou e repita o teste afetado. Com material estático ou ambiente incompleto, identifique a verificação que ainda exige execução.

## Relate o que foi possível observar

| Material disponível | O que sustenta a conclusão |
|---|---|
| Imagem ou captura | Descreva o elemento e sua posição. Trate a consequência para o uso como hipótese. Ordem de foco, persistência, área de acionamento e tempo de resposta precisam de outra evidência. |
| Protótipo | Percorra os caminhos disponíveis e identifique quais efeitos foram simulados. |
| Código ou produto executável | Diferencie inspeção de código de teste em execução. Registre cenário e resultado observado. Uma tela de sucesso sozinha é evidência insuficiente de que os dados foram gravados. |
| Participantes ou dados de uso | Defina antes o sinal de sucesso e compare a conclusão percebida com a real. Em métricas, identifique fonte, período e segmento. |

Entregue primeiro o artefato, as alternativas ou os achados, conforme o pedido. Acrescente a decisão que mais afeta o uso e as verificações realizadas ou pendentes. Ajuste a profundidade ao tamanho da mudança.
