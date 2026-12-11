---
title: Pesquisa com métodos mixtos
created: "2026-08-24T02:10:00-04:00"
updated: "2026-12-10T20:26:29-05:00"
type: concept
research_method: [survey]
confidence: high
methods: [mixed-methods-research, qualitative-research, quantitative-research, research-methods-aied]
translation_of: concepts/mixed-methods-research
source_updated: "2026-11-30T08:22:50-05:00"
translation_note: "Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-30"
    agent: hermes-agent
connected_concepts: [research-methods-aied, qualitative-research, quantitative-research, educational-measurement, learning-gains, theory-development-aied, ai-ed-evaluation, student-experience]
connected_articles: [genai-over-reliance-learning-2026, t2i-competence-paradox-2026, fouad-bentley-trust-utility-gap-physics-2026, same-ai-different-pathways, genai-feedback-design-multisite-experiment, hazra-safetutors-pedagogical-safety-2026, becker-chatgpt-typology-physics-2026, edtech-privacy-deferral-2026, bluesky-aied-discourse-social-media-analysis-2026]
---

*Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa.*

> **Pesquisa com métodos mixtos** — o desenho e a prática de combinar intencionalmente vertentes [[quantitative-research|quantitativas]] e [[qualitative-research|qualitativas]] dentro de um único estudo, de modo que seus pontos fortes se complementem e suas fraquezas se compensem. Na [[ai-education|IA na educação]], desenhos com métodos mixtos são amplamente usados porque os efeitos da IA são simultaneamente mensuráveis ([[learning-gains|ganhos de aprendizagem]], [[student-engagement|engajamento]]) e carregados de sentido (confiança, [[agency|agência]], identidade) — e nem uma pesquisa nem uma entrevista isoladamente captura ambos.

## Perguntas para refletir

- Suponha que uma pesquisa mostre que os estudantes relatam alta satisfação com uma ferramenta de IA, mas as notas nos testes não melhorem. Qual número está "certo"? A página argumenta que combinar vertentes quantitativas e qualitativas deixa cada uma explicar a outra — como uma entrevista poderia explicar o que os números isoladamente não conseguem?
- Uma visão comum é que os números são objetivos e as entrevistas são anedóticas, então a evidência quantitativa é superior. A página, em vez disso, trata as duas como complementares — amplitude e precisão dos números, profundidade e sentido das palavras. Quando um número sem contexto engana mais do que uma entrevista?
- Um padrão de desenho (explicativo sequencial) coleta dados quantitativos primeiro e depois usa entrevistas para explicar resultados surpreendentes. Você consegue pensar em um resultado educacional que era intrigante numericamente até que relatos qualitativos revelaram o mecanismo?
- A triangulação é o valor central: quando vertentes independentes convergem, a confiança sobe e, quando divergem, a própria discrepância é informativa. Você já teve duas fontes de evidência sobre a mesma coisa se contradizendo — e o que aprendeu com o conflito?
- Os métodos mixtos conseguem capturar simultaneamente efeitos (quanto ganho de aprendizagem) e sentido (confiança, identidade, agência) — coisas que nenhuma pesquisa ou entrevista única captura isoladamente. Se você fosse estudar se uma ferramenta de IA ajuda os estudantes, que perguntas quantitativas e qualitativas você parearia, e em que ordem?

## Introdução

Desenhos com métodos mixtos integram a amplitude, a precisão e o poder causal dos métodos quantitativos com a profundidade, o contexto e o sentido dos métodos qualitativos. A proposta de valor é a **triangulação**: quando vertentes independentes convergem para a mesma conclusão, a confiança aumenta; quando divergem, a própria discrepância é informativa.

Em 394 estudos de [[generative-ai|GenAI]] no ensino superior, os métodos mixtos foram o desenho de pesquisa mais comum (213 estudos, 54%), seguidos pelos métodos quantitativos (109, 28%) e qualitativos (72, 18%) ([[mapping-genai-higher-ed-scoping-review|Lin et al. (2026)]]).

## Padrões de desenho comuns

- **Explicativo sequencial (QUAN → qual).** Os dados quantitativos são coletados primeiro, e depois os dados qualitativos explicam ou contextualizam achados quantitativos surpreendentes ou significativos. [[genai-over-reliance-learning-2026|Um estudo com métodos mixtos sobre GenAI e aprendizagem sustentável]] pareia pesquisas de três ondas com entrevistas de educadores para explicar o padrão quantitativo da melhoria à dependência excessiva.
- **Exploratório sequencial (QUAL → quan).** O trabalho qualitativo constrói teoria, gera hipóteses ou informa o desenho de instrumentos que são então testados quantitativamente. [[becker-chatgpt-typology-physics-2026|Uma tipologia qualitativa da adoção do ChatGPT]] produz categorias que podem informar o desenho de pesquisas posteriores.
- **Exploratório sequencial com invariância de mensuração.** [[trust-calibration-genai-collaborative-regulation-2026|Bu e Li (2026)]] codificam entrevistas para identificar as quatro dimensões do modelo, constroem um instrumento de 22 itens a partir delas, e então testam invariância configuracional, métrica e escalar por gênero e área disciplinar em uma amostra analítica de 642. O desenho mostra uma vertente qualitativa alimentando um [[self-report-measures|instrumento de pesquisa]] e um teste de invariância confirmando que os construtos se comportam da mesma forma entre grupos.
- **Convergente/paralelo.** As vertentes quantitativas e qualitativas correm simultaneamente e são integradas na análise. [[t2i-competence-paradox-2026|O estudo do paradoxo da competência]] usa grupos focais de instrutores, uma pesquisa com estudantes e entrevistas de acompanhamento em paralelo; [[fouad-bentley-trust-utility-gap-physics-2026|o estudo da lacuna entre confiança e utilidade]] combina evidência de pesquisa e de entrevista sobre a adoção de IA por estudantes de física.

- **Uma vertente quantitativa gerada por máquina.** [[zhang-interview-informed-llms-survey-response-modeling-2026|Zhang et al. (2026)]] geraram a vertente quantitativa do BREQ a partir das transcrições de entrevista dos participantes sob um desenho de convergência, uma rota de integração que não depende apenas do trabalho humano. As correlações LLM–humano variaram de média a alta (ρ = 0,5 a 0,73), RMSEs no nível do item, da pessoa e do teste quantificaram a distância das respostas humanas, e os itens redigidos negativamente 6, 7 e 11 marcaram o retorno mais claro da triangulação, sinalizando onde a evidência de entrevista e de pesquisa diverge.

## Como os métodos mixtos aparecem na base de conhecimento

- **Explicando mecanismos.** [[same-ai-different-pathways|Shen (2026)]] combina vertentes para desvendar os mecanismos da aprendizagem mediada por IA em contextos de disciplina-instituição, em que diferenças quantitativas isoladamente seriam opacas.
- **Complementando dados de resultado com experiência.** [[hazra-safetutors-pedagogical-safety-2026|A segurança do tutor de IA]] pareia indicadores quantitativos de dano com relatos qualitativos de dano [[pedagogy|pedagógico]]; [[t2i-competence-paradox-2026|Liu et al., 2026]] pareia resultados quantitativos de pesquisa com relatos qualitativos de negociação de identidade.
- **Integração sem agrupamento.** [[wang-reflective-ai-use-engagement-programming-2026|Wang e Zhao (2026)]] coordenam uma pesquisa (N = 131), codificação humana de 66 textos de Engajamento Crítico e registros de programação (N = 1.423) que vêm de amostras diferentes e nunca são fundidos, atribuindo ao ramo de rastro sem IA um papel de teste de limite, e não confirmatório — cada vertente recebe um trabalho inferencial distinto, em vez de ser relatada lado a lado.
- **Desenho e avaliação.** [[genai-feedback-design-multisite-experiment|Um experimento multissítio sobre desenho de feedback com GenAI]] combina mensuração de resultado experimental com feedback qualitativo de quem aprende, integrando estimativa de efeito quantitativa com orientação de desenho.
- **Evidência de processo dentro de um grande ensaio.** [[mata-sustaining-ai-enabled-student-support-2026|Mata et al. (2026)]] pareiam observação de sistema e discussões com administradores contra uma avaliação randomizada de quatro anos com 8.708 estudantes ao longo de oito semestres, com poder para detectar efeitos de 0,05 desvios padrão, de modo que o mesmo estudo explica as condições organizacionais que sustentaram um programa de [[conversational-ai|chatbot]] e relata nulos fortemente limitados sobre média de notas e persistência.

- Uma vertente também pode perder a comparação para a qual foi coletada. Em uma pesquisa emparelhada em três campi, 34 membros da equipe e 234 ou 235 estudantes responderam a dez itens paralelos, e os textos livres de 33 membros da equipe e 121 estudantes foram então agrupados em uma única análise temática. As avaliações podiam ser comparadas por papel; os relatos, não. A divergência entre eles — a equipe avaliando os detectores mais alto que os estudantes, embora o texto aberto de nenhum dos papéis os endossasse — ficou sem interpretação possível. A integração exige que a [[qualitative-research|vertente qualitativa]] carregue a variável de agrupamento que a vertente quantitativa compara ([[roe-genai-future-feedback-student-staff-perspectives-2024|Roe et al., 2024]]).

- **Triangulando um fenômeno de política.** Um estudo sobre a postergação da privacidade dos estudantes em EdTech pareia doze entrevistas semiestruturadas com uma auditoria documental de 48 plataformas pontuada por dois codificadores quanto à confiabilidade interavaliadores (κ de Cohen médio = 0,781), usando as entrevistas para explicar por que a privacidade é postergada e a auditoria para mostrar o padrão de divulgação que a postergação produz — um desenho convergente em que nenhuma vertente isoladamente conseguiria sustentar a afirmação ([[edtech-privacy-deferral-2026|Nair & Greenstadt, 2026]]).

## Pontos fortes e limitações

- **Pontos fortes:** a triangulação aumenta a confiança; amplitude quantitativa mais profundidade qualitativa; consegue explicar resultados inesperados e conectar mecanismo e magnitude; produz tanto efeitos quanto sentido; é adequada a fenômenos complexos e contextuais da IA na educação.
- **Limitações:** complexa, intensiva em recursos e metodologicamente exigente; a integração pode ser superficial se as vertentes forem meramente relatadas lado a lado, em vez de genuinamente fundidas; ainda herda as fraquezas de cada vertente (por exemplo, viés de autorrelato nas pesquisas, dependência do pesquisador nas entrevistas); exige proficiência nas duas tradições metodológicas.
- **Um limite de agrupamento que restringe a inferência.** [[human-ai-collaboration-academic-writing-2026|Alshehri et al. (2026)]] atribuem duas turmas intactas (n = 31, n = 22), então, com apenas dois agrupamentos, os testes t relatados ignoram o aninhamento intraclasse e modelos multinível não são estimáveis, tornando os testes de significância otimistas sobre o que o desenho consegue sustentar.
- **A escolha do instrumento pode inverter uma vertente computacional.** O VADER e um RoBERTa ajustado atribuíram valência oposta ao mesmo post (0,9413 fortemente positivo no VADER, −0,9209 no RoBERTa), de modo que a leitura quantitativa de um corpus pode depender de qual classificador é usado ([[bluesky-aied-discourse-social-media-analysis-2026|Geraili Meykola et al., 2026]]).

## Relação com o cenário mais amplo de métodos

Os métodos mixtos ficam entre as tradições [[quantitative-research|quantitativa]] e [[qualitative-research|qualitativa]], recorrendo aos pontos fortes de cada uma, ao mesmo tempo que acrescentam a disciplina de desenho da integração intencional. É uma resposta metodológica ao reconhecimento de que os fenômenos da IA na educação são tanto efetivos quanto carregados de sentido — e de que o campo avança mais rápido quando amplitude e profundidade são combinadas (veja [[research-methods-aied|métodos de pesquisa em AIED]]). Conecta-se à [[educational-measurement|mensuração educacional]] (instrumentos quantitativos), ao [[theory-development-aied|desenvolvimento de teoria na IAED]] (construção qualitativa de teoria) e à [[ai-ed-evaluation|avaliação da IAED]] (integrando evidência de resultado e de experiência).

## Ideias equivocadas comuns

- **"Os métodos mixtos são uma escolha de nicho na pesquisa em educação com IA."** Em **394 estudos de GenAI no ensino superior**, os métodos mixtos foram o **desenho de pesquisa mais comum (213 estudos, 54%)**, seguidos pelos quantitativos (109, 28%) e qualitativos (72, 18%). O desenho dominante do campo não é aquele que seus debates metodológicos pressupõem.
- **"Evidência observacional e de entrevistas consegue sustentar uma afirmação sobre o sistema."** Parear observação do sistema e conversas com [[administrator|administradores]] contra uma **avaliação randomizada de quatro anos com 8.708 estudantes ao longo de oito semestres**, com poder para detectar efeitos de **0,05 desvio padrão**, mostra o que a vertente qualitativa não consegue fazer sozinha: detectar um efeito pequeno de forma confiável. Misturar métodos não é uma forma de transferir poder entre vertentes.
- **"Triangulação significa que dois métodos fracos produzem uma afirmação forte."** O valor do pareamento é que cada vertente responde a uma pergunta diferente. Um desenho que executa ambas e depois relata o achado qualitativo como confirmação do quantitativo não triangulou, apenas repetiu.
- **A convergência pode ser uma regra de admissão, não uma narrativa.** [[liu-auditable-assessment-preservice-2026|Liu (2026)]] só contava uma prioridade de redesenho quando ela aparecia em pelo menos duas de cinco fontes independentes e em uma fonte voltada à implementação, de modo que a percepção sozinha não podia promovê-la.
