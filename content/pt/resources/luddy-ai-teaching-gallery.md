---
title: "Luddy AI Teaching Gallery"
type: resource
summary: "O índice de Akesha Horton de ferramentas de IA para o ensino na Luddy School, da Indiana University: um consultor de auditoria de curso, uma atividade estruturada com respostas de IA, onze plugins Canvas, um programa de seis meses para docentes e guias, cada um com página ativa e a maioria com código-fonte."
url: https://akesha.github.io/gallery/
source_code: https://github.com/akesha
author: "Akesha Horton"
author_url: https://akesha.github.io/drkesha/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-28"
foundations: [ai-literacy, curriculum-design]
pedagogy: [reflection]
assessment: [process-oriented-assessment]
technology: [generative-ai, conversational-ai]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_concepts: [educational-development, ai-literacy, teacher-ai-competency, curriculum-design, process-oriented-assessment, academic-integrity, feedback, reflection, generative-ai]
connected_faqs: [faculty-development-ai, faculty-ai-competencies, redesign-assessment-ai-era]
connected_resources: [ai-infused-assignment-playbook, master-instructional-design]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/luddy-ai-teaching-gallery
source_updated: "2026-11-28T17:08:50-05:00"
translation_note: "Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent

---


*Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa.*

**Luddy AI Teaching Gallery** é o índice curado por Akesha Horton de trabalhos com IA feitos para docentes e estudantes da Luddy School of Informatics, Computing, and Engineering da Indiana University. Ele mistura programas ativos, ferramentas em funcionamento, protótipos e projetos pessoais, e o subconjunto de ensino é a parte que um leitor consegue pôr em prática. Cada item abre uma página ativa, e a maioria das ferramentas é publicada como repositórios separados em [github.com/akesha](https://github.com/akesha), em vez de ser vinculada na própria galeria.

## O que você pode fazer com ela

O item mais forte para o [[learning-design|desenho de cursos]] é o **Luddy Course Coach** ([course-coach-2ms.pages.dev](https://course-coach-2ms.pages.dev/)), um consultor de IA que audita um curso em cerca de 45 minutos. Ele classifica cada elemento avaliado em *Bedrock* — o trabalho que os estudantes precisam realizar sem auxílio — e *Signature* — o trabalho em que a IA é colaboradora — e depois pontua cada um quanto ao risco de substituição por IA. Ele testa grandes projetos contra uma IA preguiçosa e contra um estudante astuto, e termina com um Strategic Audit Report que traz linguagem pronta para colar sobre o status de IA em cada tarefa. A página afirma que uma pessoa aprova cada nota, que nenhum detector de IA é usado e que a ferramenta opera dentro das regras de dados da IU.

**DAIL** ([akesha.github.io/dail](https://akesha.github.io/dail/)) é a contraparte voltada aos estudantes: uma auditoria estruturada de uma resposta de IA na qual o estudante primeiro declara sua própria resposta, constrói um [[prompt-engineering|prompt]] deliberado, marca o que a saída acerta e erra, pontua-a e revisa. Ela exporta uma “AI Use Note” que registra o que o estudante aceitou e rejeitou, o que a torna um registro de [[process-oriented-assessment|processo]] e não uma nota, além de uma rota concreta para o [[ai-literacy|letramento em IA]].

A galeria de **plugins para o Canvas** ([akesha.github.io/canvasplugins](https://akesha.github.io/canvasplugins/), código: [akesha/canvasplugins](https://github.com/akesha/canvasplugins)) reúne onze ferramentas HTML de arquivo único — cronograma semanal, grafo de fluxo de trabalho, quadro de sprint, calibração de estimativas, retrospectiva. Cada uma calcula algo a partir do que o estudante inseriu e devolve o resultado enquanto o trabalho ainda pode mudar, e nenhuma armazena nada fora do navegador do estudante.

Do lado docente está o **100 Days of #AIinED** ([akesha.github.io/100daysofAIinED](https://akesha.github.io/100daysofAIinED/), código: [akesha/100daysofAIinED](https://github.com/akesha/100daysofAIinED)), um [[educational-development|programa de aprendizagem para docentes]] de seis meses, de outubro a março, com uma mostra em abril, que considera uma decisão defensável de *não* usar IA como uma conclusão correta. Três guias o acompanham: um guia de campo com um assistente de perguntas e respostas embutido, um hub de evidências para docentes de Ciência da Computação e uma retrospectiva sobre 176 posts de um blog de ensino.

As ferramentas para estudantes cobrem prática de role-play com IA para conversas profissionais ([akesha/scenario](https://github.com/akesha/scenario)), um tutor construído para recusar a resposta e tutoriais no navegador sobre terminal e Git.

## Para quem é

Docentes e designers instrucionais que decidem o que a IA deve tocar em um curso, e formadores de professores que conduzem um programa de coorte em vez de uma oficina de uma hora. As ferramentas para estudantes servem a um curso em que o objetivo é o [[evaluative-judgment|julgamento]] sobre a saída da IA, e não a fluência com um modelo.

## Observações e ressalvas

- **Uma vitrine, não uma linha de produtos.** A galeria diz isso explicitamente: alguns itens são programas ativos, alguns são ferramentas em funcionamento, alguns são protótipos com dados fictícios. O app de tarô, o quadro de visão e os videoclipes na mesma página são trabalho pessoal.
- **Sem licença, quase nenhuma adoção.** Conforme consultado em 28 de novembro de 2026, os repositórios educacionais não declaram licença e não têm estrelas; apenas um repositório da conta tem licença MIT. O código público pode ser lido, mas não é licenciado para reuso.
- **O trabalho de uma designer.** Isto não é um ecossistema mantido com canal de suporte, e os itens variam entre ferramentas lançadas e protótipos.
- **As alegações de conformidade são da autora.** “WCAG 2.2 AA”, “alinhado à política de dados da IU” e “nenhum detector de IA, nunca” aparecem nas páginas; nenhuma delas foi auditada de forma independente.
- **O Course Coach dá conselho, não evidência.** Ele não consegue mostrar que um redesenho melhora a aprendizagem, e suas recomendações herdam o que disserem os [[assessment|materiais de avaliação]] anexados.
- **Alguns itens são restritos.** O Syllabus Studio exige login da IU, então leitores de fora da universidade veem apenas a descrição.
