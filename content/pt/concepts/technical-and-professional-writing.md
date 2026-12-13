---
title: "Escrita técnica e profissional"
created: "2026-12-11T13:45:00-05:00"
updated: "2026-12-13T02:20:00-05:00"
type: concept
foundations: [ai-literacy]
pedagogy: [scaffolding]
assessment: [ai-feedback-quality, academic-integrity]
discipline: [engineering education, writing education]
level: [higher ed]
audience: [instructors, curriculum designers]
confidence: high
translation_of: concepts/technical-and-professional-writing
source_updated: "2026-12-12T04:07:28-05:00"
translation_note: "Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [writing-education, engineering-education, assessment, feedback, academic-integrity, ai-literacy, scaffolding, prompt-engineering, generative-ai]
connected_articles: [student-chatgpt-engineering-report-2024, uses-misuses-ai-writing-engineering-reports-2024, chatgpt-technical-writing-chemeng-lab-2025, student-adoption-genai-technical-communication-2025, adoption-genai-engineering-education-2025, ai-resilient-communication-udl-2026, genai-writing-framework-technical-comm-2025, dialogic-science-communication-llm-2026, chatgpt-software-documentation-audience-2025]
---

*Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa.*

> **Escrita técnica e profissional** — a escrita que um profissional faz no trabalho: relatórios de laboratório, memorandos, propostas, instruções e especificações, julgados pela precisão sobre um sistema e pela [[usability-research|usabilidade]] para um público nomeado. A [[generative-ai|IA generativa]] cobre a parte desse trabalho que não exige nenhum objeto externo, como a prosa de ligação, a estrutura e o registro, e nenhuma da parte que exige verificar um valor medido ou ler um instrumento.

## Perguntas para refletir

- Quando um relatório de laboratório lê bem mas suas referências estão erradas, que partes da nota deveriam mudar?
- Se um estudante consegue produzir um memorando limpo mas não consegue explicar o processo que ele descreve, o que o curso certificou?
- Quais convenções de gênero no seu curso um modelo conseguiria satisfazer sem saber nada, e quais exigem conhecer o sistema?
- Permitir IA em um curso técnico muda o quanto os estudantes escrevem, ou apenas o quanto a escrita parece polida?
- O que um empregador suporia sobre um egresso cujos relatórios foram polidos por IA durante quatro anos?

## Introdução

A escrita técnica e profissional é a escrita que um profissional faz no trabalho: relatórios de laboratório, documentos de projeto, memorandos, propostas, instruções, especificações e a comunicação científica que leva achados a não especialistas. Ela difere do ensaio no que o leitor tem direito de pressupor. Um ensaio é julgado pelo argumento e pela expressão; um documento técnico é julgado por se é preciso sobre um sistema, utilizável por um público nomeado e conforme a convenções que aquele leitor já domina.

Essa diferença importa para a [[generative-ai|IA generativa]], porque o modelo é forte exatamente na parte da escrita técnica que não precisa de nenhum objeto externo e fraco na parte que precisa. Ele consegue produzir prosa de ligação, estrutura de seções, registro e convenções de gênero a partir de um prompt. Não consegue verificar um valor medido, inventar uma citação que resolva ou ler o instrumento. A distância entre essas duas habilidades é o que os estudos abaixo medem, e ela é mais estreita do que o entusiasmo sugere e mais larga do que o pânico diz.

A evidência de engenharia e de comunicação profissional está aqui; o caso geral sobre o que a IA faz ao ensino de escrita está em [[writing-education|escrita]]; o contexto disciplinar está em [[engineering-education|educação em engenharia]]; e as questões de avaliação que ela levanta pertencem à [[assessment|avaliação]] e à [[academic-integrity|integridade acadêmica]].

## O que a evidência mostra

**Uma ferramenta permitida produziu relatórios mais curtos e mais limpos.** [[student-chatgpt-engineering-report-2024|Manteufel e Karimi (2024)]] compararam relatórios de termodinâmica da primavera de 2022, antes de o ChatGPT existir, com os da primavera de 2024, quando a divulgação era obrigatória e o uso era permitido. A turma posterior entregou 31 relatórios em 140 páginas, contra 28 relatórios em 169 páginas e 88.389 palavras, com menos entregas atrasadas, menos relatórios incompletos e menos problemas de gramática. As seções que não precisavam de fonte externa receberam nota igual ou superior a 3,96 de 5. A seção de referências recebeu 2,65, a única abaixo do neutro, e o vocabulário se inclinou para "comprehensive", que subiu de 2 usos para 76, e "crucial", que subiu de 18 para 93.

**Os instrutores conseguiam ver o estilo e não conseguiam ver a autoria.** [[uses-misuses-ai-writing-engineering-reports-2024|Manteufel, Hood, Crom e Karimi (2024)]] descrevem a versão da primavera de 2023 do mesmo curso, em que o ChatGPT era permitido em um relatório sobre energia sustentável. Os docentes julgaram a prosa melhor do que em semestres sem IA, com frases mais longas e parágrafos mais compactos. Seu único diagnóstico foi lexical: expressões que nenhum estudante diria em voz alta. O artigo não relata matrícula, número de relatórios nem protocolo de pontuação, e seu número de 3% de similaridade pertence a uma submissão da primavera de 2022, antes de a ferramenta existir.

**O uso opcional dividiu a turma pela qualidade do prompt, não pelo modelo.** [[chatgpt-technical-writing-chemeng-lab-2025|Das (2025)]] tornou o ChatGPT opcional em dois relatórios de laboratório de um curso de engenharia química do último ano com 24 estudantes. Um terço da turma o usou no primeiro relatório e uma parcela maior no segundo, que trazia um modelo farmacocinético; 8% não declararam. Três quartos das notas A foram para estudantes que escreveram sem auxílio, e nenhum escritor independente ficou abaixo de B. As diferenças acompanharam a especificidade do prompt e a compreensão do domínio pelo estudante, não o modelo: 70% usaram o ChatGPT gratuito, 15% um plano pago e 15% o Gemini.

**A adoção ultrapassou a confiança.** [[adoption-genai-engineering-education-2025|Ovi, Fierro e Smith (2025)]] pesquisaram todo o corpo discente da Colorado School of Mines duas vezes, 601 estudantes em maio de 2023 e 862 em setembro de 2024. O nunca uso caiu de 30,8% para 17,9%, e 45,1% eram usuários semanais ou diários na segunda onda. Os usos dominantes eram interpretativos e não generativos: explicar um tema, com 62,3%, substituir uma busca, com 55,7%, depurar, com 48,4%, contra redigir código, com 26,5%, e produzir um primeiro rascunho, com 20%. O apoio à integração da IA ao currículo chegou a 91,9%, enquanto 73% citaram a desinformação como preocupação.

**Uma aula mudou como os estudantes usavam a ferramenta, não se a usavam.** [[student-adoption-genai-technical-communication-2025|Lai e Karrobi (2025)]] acompanharam 88 estudantes de um curso de medições em laboratório na Universidade de Boston, com uma pesquisa pré e pós-curso espelhada em torno de uma aula e oficina sobre [[prompt-engineering|prompting]]. Um quinto nunca tinha experimentado a ferramenta antes. Ao final, quase 40% relataram nenhum uso para escrita, enquanto o uso frequente também subiu, de modo que a distribuição se polarizou. Os usos que sobreviveram foram os de superfície — edição, 28 menções, e brainstorming, 27 —, enquanto o uso como mecanismo de busca desabou de 15 para 3.

**A tarefa, e não a política, decidiu o que podia ser delegado.** [[ai-resilient-communication-udl-2026|Cavanaugh (2026)]] construiu um curso de comunicação técnica e profissional em torno de três passos: um rascunho humano antes de qualquer exposição à IA, um rascunho feito pela IA da mesma tarefa sem edição e, então, uma comparação estruturada. Para um comunicado à imprensa externo, 20% preferiram a versão da IA, 48% a própria e 32% um híbrido. Para um memorando interno à própria equipe do estudante, ninguém preferiu a versão da IA, 68% preferiram a própria e 32% o híbrido. A mesma ferramenta, o mesmo curso e um veredito diferente quando o público se tornou relacional.

**Os profissionais traçam a fronteira da automação no julgamento, não no tipo de tarefa.** [[genai-writing-framework-technical-comm-2025|Getto, Kelley e Vance (2026)]] transformam a questão em procedimento: inventariar a tarefa de documentação, submetê-la a quatro perguntas diagnósticas e então situá-la em uma fronteira entre o trabalho mecânico que um modelo pode assumir e o julgamento especializado que ele não pode. Suas tabelas de adequação colocam a documentação em quatro de uma escala de seis pontos, a pesquisa em cinco e o ensino em seis, o que é um julgamento de profissional e não uma medida. O valor do referencial é tornar a fronteira explícita antes de um prompt ser escrito, e seu limite é que nada no artigo testa se a fronteira se sustenta.

**Treinar o diálogo, e não o monólogo, é onde está o ganho mensurável.** [[dialogic-science-communication-llm-2026|Yacobson, Baram-Tsabari e Amir (2026)]] construíram um curso de comunicação científica em torno de um modelo que faz o papel de interlocutor, com 37 participantes praticando trocas de perguntas e respostas. O desempenho avaliado por especialistas subiu de 0,20 para 0,30 em uma escala de três pontos; a conexão interpessoal subiu de 0,18 para 0,33, a tomada de perspectiva e a escuta de 0,09 para 0,25, e o conteúdo de 0,42 para 0,49. Integridade e humildade não se moveram, de 0,11 para 0,13. É o padrão que um parceiro cooperativo prevê: as dimensões que um interlocutor disposto consegue recompensar melhoram, e a que exige ser contestado não melhora.

**Adaptar um documento para um leitor nomeado é o que o modelo faz bem, e a simplificação é o preço.** [[chatgpt-software-documentation-audience-2025|Bala, Sahling, Haase e Mendling (2025)]] reescreveram três conjuntos de documentação de [[open-source|código aberto]] com o ChatGPT-4, uma vez para gestores e uma vez para desenvolvedores, e depois pediram a 25 profissionais que avaliassem as três versões. O texto adaptado para gestores foi avaliado muito melhor para gestores — 4,75 contra 2,75 do original da Amazon em um item de cinco pontos — e claramente pior para leitores técnicos, que é o que o prompt pedia. As versões adaptadas para desenvolvedores foram avaliadas igual ou acima do original para leitores técnicos em dois de três documentos, de modo que a própria afirmação do artigo de que a adaptação para desenvolvedores falhou em parte não é o que sua tabela mostra. Os índices de legibilidade não distinguem as duas adaptações de modo algum, e as perguntas da pesquisa sobre erros factuais nunca foram relatadas.

## Por que o gênero decide o que a ferramenta consegue carregar

Lidos em conjunto, esses estudos localizam a competência do modelo com precisão. Ele domina as convenções de um gênero e o tecido conectivo entre alegações. Não domina o objeto sobre o qual o documento trata. É por isso que um relatório de termodinâmica fica mais limpo nas seções que descrevem o método e pior na seção que cita fontes, e por isso que o efeito aparece na prosa que uma rubrica mais pondera.

A rubrica é o mecanismo. As [[rubrics|rubricas]] de relatório técnico recompensam organização, clareza, completude e formato — as quatro coisas que um modelo fornece mais barato. Recompensam precisão e apoio evidencial, que o modelo não consegue fornecer e que são mais difíceis de pontuar em escala. Quando os instrutores avaliam a camada visível, a prosa visível melhor lê como trabalho melhor, e a nota deixa de evidenciar a engenharia por trás dela. A nota de 2,65 na seção de referências de Manteufel é o que acontece quando uma rubrica chega à camada que o modelo não alcança.

O resultado de Cavanaugh acrescenta a segunda metade: a delegabilidade é uma propriedade do critério de sucesso, não da ferramenta. Um comunicado à imprensa é julgado por convenções que um modelo viu milhares de vezes, de modo que um rascunho de IA é competitivo. Um memorando à própria equipe é julgado por uma relação e por um julgamento situado, de modo que o mesmo rascunho não é. O movimento instrucional que decorre disso é escrever critérios relacionais ou evidenciais, e não apenas formais, e então testar se os estudantes conseguem dizer quais de seus critérios sobreviveram à delegação.

A incerteza está no desenho da evidência. Seis destes nove estudos são casos de um único curso ou de uma única organização sem grupo de controle, um é uma seção transversal repetida em uma instituição, um é um referencial sem nenhuma avaliação e um é um experimento de documento avaliado por 25 profissionais. Nenhum relata uma pontuação cega da qualidade do relatório entre condições. A alegação mais forte que a literatura sustenta é sobre onde os ganhos e as perdas caem, não sobre o tamanho deles.

## Implicações para a prática

- **Instrutores de laboratório.** Pondere referências, incerteza e interpretação de dados acima do formato na rubrica do relatório. Essas são as seções que a IA não preenche, e elevar o peso delas é o que restaura a nota como evidência.
- **Coordenadores de curso.** Exija um rascunho humano antes da exposição à IA, como faz Cavanaugh, e colete a comparação. A reflexão é onde os estudantes mostram se conseguem dizer quais decisões foram deles.
- **Coordenadores de programa.** Audite quais gêneros o seu currículo envia à indústria. Memorandos, instruções e especificações são os que os empregadores leem, e são aqueles em que os rascunhos de IA são menos adequados.
- **Equipes do centro de escrita e de [[feedback|feedback]].** Peça o prompt antes do rascunho. A especificidade do prompt separou os usuários fortes dos fracos na turma de Das mais do que a escolha do modelo.

## Onde a evidência é escassa

Nenhum estudo aqui pontuou a qualidade do relatório às cegas, e nenhum acompanhou estudantes até a prática profissional. As pesquisas de adoção medem o que os estudantes dizem que fazem, não o que seus documentos mostram. A literatura de comunicação profissional que carregaria o lado retórico — teoria de público, edição técnica, desenho de instruções — é citada nos periódicos do campo, mas não foi ingerida aqui.

## Ideias equivocadas comuns

**"Se o relatório lê bem, o estudante aprendeu o conteúdo."** A evidência separa as duas coisas. Prosa limpa em uma seção que não precisa de evidência é a coisa mais barata que um modelo produz.

**"A IA não ajuda na escrita técnica porque erra os fatos."** Ela ajuda substancialmente na camada que não carrega fatos, que é a maior parte da contagem de palavras de um relatório. Esse é o problema, não o consolo.

**"Proibir a ferramenta restaura a evidência antiga."** Os estudantes chegam tendo usado a ferramenta em outros lugares. O movimento viável é desenhar critérios que a ferramenta não consegue satisfazer e testar por eles.

**"A [[ai-detection|detecção]] vai resolver a questão."** Nenhum desses estudos encontrou um sinal confiável além do vocabulário, e um deles constatou que mesmo esse sinal precisa de uma linha de base da fala do próprio estudante.
