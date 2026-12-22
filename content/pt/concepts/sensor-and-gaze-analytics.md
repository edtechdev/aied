---
title: Analítica de sensores e do olhar
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-10T20:08:15-05:00"
type: concept
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [student-engagement, self-regulated-learning, embodied-learning]
technology: [affective-computing, learning-analytics, multimodal, student-modeling, machine-learning]
assessment: [assessment-validity, educational-measurement, remote-proctoring, automated-assessment]
methods: [ai-ed-evaluation]
ethics: [privacy, bias-mitigation, neurodiversity, equity-in-ai-education]
level: [higher ed, k 12]
confidence: medium
translation_of: concepts/sensor-and-gaze-analytics
source_updated: "2026-12-04T11:30:18-05:00"
translation_note: "Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
connected_concepts: [student-modeling, learning-analytics, multimodal, affective-computing, student-engagement, self-regulated-learning, embodied-learning, educational-measurement, automated-assessment, assessment-validity, remote-proctoring, academic-integrity, privacy, bias-mitigation, neurodiversity, equity-in-ai-education, accessibility, machine-learning, cognitive-psychology, intelligent-tutoring]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, nissan-nursing-empathy-computer-vision-2026, gaze-informed-ai-children, e3sense-multimodal-learner-engagement-sensing-2026, engagement-assessment-video, student-attention-estimation-fairness-2026, corbin-ai-glasses-wearable-ai-assessment-2026, eeg-familiarity-automated-assessment-2026, seeing-cognitive-representations-eeg-reconstruction, physiological-signals-exam-outcomes-ml, affective-text-wearable-student-health, tutorloop-sensor-cognitive-feedback-2026, arif-automated-online-proctoring-yolov11-2026, your-brain-on-chatgpt-cognitive-debt-essay-writing, kim-ai-embodied-learning-review-2026, bodonhelyi-mind-wandering-observability-2026, berns-conner-identifying-reading-disabilities-eye-movements-2026, edquen-barboza-application-artificial-intelligence-measure-attention-2026, cohn-multimodal-methods-mmla-review-2026]
---

*Esta é uma tradução automática da página em inglês e ainda não foi revisada por uma pessoa falante nativa.*

> **Analítica de sensores e do olhar** — o uso de rastreamento ocular, eletroencefalografia, atividade eletrodérmica, variabilidade da frequência cardíaca e postura derivada de câmera para inferir estados de quem aprende, como atenção, engajamento, carga cognitiva e afeto. Na [[ai-education|IA na educação]], esses sinais prometem uma visão contínua e não verbal da aprendizagem que quizzes e autorrelatos não conseguem fornecer. Eles também estão no centro do problema de inferência mais difícil do campo: um sensor registra um corpo, não uma mente, e toda afirmação sobre o que um estudante pensa ou sente é uma interpretação sobreposta a esse registro ([[kim-ai-embodied-learning-review-2026|Kim e Han, 2026]]).

## Perguntas para refletir

- Uma webcam pode mostrar que seus olhos ficaram dentro de um player de vídeo durante uma aula inteira. Isso significa que você estava prestando atenção?
- Se um tutor pudesse estimar sua carga cognitiva em tempo real, ele deveria agir sobre essa estimativa sem perguntar a você primeiro?
- O olhar de um estudante pode sair da tela por causa de um tique, de uma deficiência visual ou de uma norma cultural. O que uma sinalização de "baixa atenção" significa para esse estudante?
- Deveria ser permitido a uma universidade coletar dados cerebrais e cardíacos para melhorar cursos, e o que um consentimento real exigiria?
- Um número de "75% de acurácia de engajamento" soa preciso. Qual camada do engajamento o sensor de fato alcançou, e qual ele perdeu?
- O proctoring agora lê postura e movimento da cabeça. Onde está a linha entre detectar má conduta e julgar um corpo?

## Introdução

A analítica de sensores e do olhar descreve uma família de métodos que convertem medições físicas de quem aprende em inferências educacionais. As medições incluem onde os olhos repousam e por quanto tempo, a atividade elétrica do couro cabeludo, respostas das glândulas sudoríparas, a variação batimento a batimento da frequência cardíaca e a posição e o movimento da cabeça e do tronco. As inferências incluem atenção, engajamento, carga cognitiva, confusão, estresse e, em contextos de avaliação, suspeita. O foco é essa camada de medição: para o programa mais amplo e suas alegações, veja [[affective-computing|computação afetiva]]; para como um tutor deve agir sobre uma inferência depois de obtê-la, veja [[affective-tutoring|tutoria afetiva]].

O apelo é direto. [[self-report-measures|Autorrelatos]] são retrospectivos e grosseiros, e quizzes amostram a aprendizagem em poucos momentos. Sensores funcionam continuamente e custam pouco esforço consciente ao estudante. Essa combinação tornou o sensoriamento central para a [[learning-analytics|analítica de aprendizagem]] e a [[student-modeling|modelagem de estudantes]], e produziu uma literatura extensa em que o sensoriamento é tecnicamente impressionante e a interpretação é fina.

Uma [[meta-analysis-systematic-review|revisão sistemática]] de 23 estudos que combinam IA com [[embodied-learning|aprendizagem corporificada]] torna o desequilíbrio concreto. Análise e avaliação responderam por 40,0% dos papéis de IA codificados, e reconhecimento e detecção por 22,5%, enquanto feedback e coaching ficaram com 15,0%. Papéis de sensoriamento somaram 62,5% das etiquetas de papel contra 35,0% das participativas ([[kim-ai-embodied-learning-review-2026|Kim e Han, 2026]]). O campo é melhor em observar estudantes do que em mudar o que acontece em seguida.

## O que cada sinal de fato mede

**Olhar e fixação.** Rastreadores oculares informam para onde o olho aponta, quanto tempo ele permanece, quando faz sacadas e quão amplamente se dispersa. Sistemas baseados em tela, como o WebGazer, estimam o olhar a partir de uma webcam, enquanto óculos rastreiam o olho diretamente. O TutorLoop converte o olhar em duas quantidades: atenção como a porcentagem de pontos de olhar dentro da área de conteúdo, e carga de trabalho como entropia do olhar, com o raciocínio de que um olhar disperso acompanha a carga cognitiva ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Ollie, um assistente informado pelo olhar para crianças, em vez disso define áreas de interesse em uma figura e dispara narração quando a criança olha para uma delas ([[gaze-informed-ai-children|Wu et al., 2026]]).

**Eletroencefalografia.** O EEG registra flutuações de voltagem pelo couro cabeludo com alta resolução temporal. É o único sinal dessa família que alcança a atividade cortical diretamente, e é por isso que atrai a pesquisa em avaliação. Sistemas educacionais práticos usam eletrodos secos e poucos canais: o E3Sense usou quatro canais secos de EEG a 125 Hz e analisou dois frontais ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). Equipamentos de nível de pesquisa tomam o caminho oposto: Kosmyna et al. (2025) usaram EEG de 32 canais para comparar estudantes escrevendo com um [[llm|LLM]], com um buscador ou sem ferramenta, e encontraram a conectividade neural mais fraca no grupo do LLM ([[your-brain-on-chatgpt-cognitive-debt-essay-writing|Kosmyna et al., 2025]]). Esse estudo é também o alerta mais claro sobre evidência de canal único, já que sua alegação central repousa em uma sessão cruzada opcional que apenas 18 dos 54 participantes frequentaram.

**Hiperscanning com fNIRS.** Registrar dois estudantes ao mesmo tempo mede a sincronia entre cérebros, não um único cérebro: [[ai-exemplar-attribution-creativity-education-2026|Xiaoyong et al. (2026)]] constatou que [[rubrics|exemplares]] atribuídos a humanos elevaram a sincronia pré-motora e a singularidade das ideias, a atribuição à IA as reduziu, e nenhum dos ganhos comportamentais sobreviveu à retirada.

**Atividade eletrodérmica.** A EDA mede a condutância das glândulas sudoríparas, um índice de ativação simpática. Ela responde a estresse, esforço e intensidade emocional, e não consegue distinguir entre eles. O mesmo constructo aparece em pulseiras e em eletrodos de testa fixados a poucos centímetros de distância por uma armação de rastreador ocular ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]).

**Frequência cardíaca e variabilidade da frequência cardíaca.** A frequência cardíaca acompanha a ativação, e a variabilidade entre batimentos indexa a recuperação autonômica. Em um estudo de um ano com 458 estudantes usando anéis Oura, a linguagem de exaustão emocional acompanhou menor eficiência do sono e menor variabilidade da frequência cardíaca ([[affective-text-wearable-student-health|Texto afetivo e sensoriamento vestível, 2026]]). Nenhuma das duas medidas identifica uma causa.

**Postura e movimento por câmera.** Um sistema de proctoring pode extrair dezessete pontos corporais por quadro e derivar desvio de postura, tendência de movimento da cabeça e movimento da parte superior do corpo ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). Isso mede movimento. Chamá-lo de comportamento suspeito é um passo separado e sem sustentação.

Esses sinais diferem em taxa de amostragem, ruído e custo de instrumentação. O E3Sense alinhou doze janelas de EEG, seis de olhar e três de EDA em uma representação compartilhada de 120 segundos com 166 dimensões ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). O EduGage operou sete tipos de dispositivo ao mesmo tempo e concluiu que combinações leves carregavam a maior parte do sinal utilizável ([[engagement-assessment-video|Leng et al., 2026]]).

## Para que os sinais são usados

**Detecção de engajamento na [[video-education|aprendizagem por vídeo]].** O E3Sense pediu a 30 estudantes universitários que avaliassem cinco segmentos por vídeo, produzindo 450 avaliações. Um modelo fundido alcançou 75,0% de acurácia balanceada dentro de um nível contra uma linha de base modal de 63,0% em participantes mantidos fora do treino ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). O EduGage relatou um MAE de 0,81 e 83,75% de acurácia dentro de um nível em 16 participantes e 715 janelas de sondagem ([[engagement-assessment-video|Leng et al., 2026]]). Ambos tratam a estimativa como aproximada.

**Estimativa de atenção em salas de aula.** Um [[multimodal|transformer multimodal]] fundiu imagens faciais com sinais vestíveis no DIPSER, um conjunto de dados naturalístico de 57 sujeitos, e alcançou um MAE de 0,283. Sua vantagem sobre uma linha de base apenas visual foi modesta, e os autores concluem que características faciais foram a fonte de informação primária ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]).

**Carga cognitiva e momento do feedback.** O TutorLoop usou atenção e carga de trabalho derivadas do olhar para escolher entre quatro [[feedback|tipos de feedback]] com um agente de [[reinforcement-learning|aprendizagem por reforço]]. Em 187 participantes, o sistema completo interveio menos que as linhas de base e ainda assim melhorou a atenção e reduziu a carga de trabalho ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**Proctoring e integridade.** O proctoring baseado em pose relata desempenho quase máximo em seu próprio conjunto de cenários rotulados: 99,56% de acurácia e uma AUC de 0,9957 ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). A IA vestível muda o mesmo problema pelo outro lado. Óculos inteligentes eliminam a queda do olhar e a mudança de postura das quais a vigilância depende, uma condição que Corbin e colegas chamam de transparência dupla ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin et al., 2026]]).

**Afeto e [[well-being|bem-estar]].** Sinais fisiológicos coletados durante provas previram categorias de nota, com random forest alcançando uma média de 0,96 em 30 replicações ([[physiological-signals-exam-outcomes-ml|Yamazaki e Rimal, 2026]]). Os principais preditores foram atividade eletrodérmica, movimento do acelerômetro e temperatura da pele. Isso é ativação e movimento, não compreensão.

**Pesquisa em avaliação.** O EEG foi testado como medida direta de familiaridade e de representação mental. As duas linhas são promissoras e ambas permanecem exploratórias, o que a próxima seção aborda.

## A lacuna inferencial

Todo uso acima depende de uma cadeia: um evento fisiológico ou comportamental, uma característica computada a partir dele, um modelo treinado em rótulos e uma alegação sobre um estado mental. Cada elo vaza.

O rótulo costuma ser o elo mais fraco. O E3Sense previu as próprias avaliações de segmento dos estudantes, e 63% dessas avaliações ficaram nos dois níveis engajados. Um modelo pode pontuar bem aprendendo a distribuição em vez do estado. Quando os pesquisadores acrescentaram as definições de engajamento dos próprios estudantes, a acurácia subiu de 64,6% para 71,5%, o que sugere que os rótulos e os sinais mediam parcialmente coisas diferentes ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]).

A [[assessment-validity|validação]] pode inflar o modelo. Um benchmark de quinze modelos para predição de familiaridade por EEG alcançou 0,9853 de F1 sob validação cruzada estratificada. O Group K-Fold independente de ensaio, que respeita a estrutura temporal, derrubou o pico para 0,6038 de F1 contra um nível de acaso de 25% ([[eeg-familiarity-automated-assessment-2026|Nanayakkara e Halloluwa, 2026]]). O primeiro número descreve vazamento; o segundo descreve aprendizagem.

**A inflação é sistemática, e não um erro de um laboratório.** Reexecutar 14 conjuntos de dados sob um único protocolo independente de pessoa cortou a acurácia relatada no campo rumo ao acaso. No conjunto China EEG, uma AUC de 87,6% da avaliação original dependente do usuário passou a 59,1% quando os estudantes de teste eram não vistos, e nenhuma modalidade — EEG, vídeo facial, rastreamento ocular ou sinais fisiológicos — superou o acaso por muito ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi et al., 2027]]). Classificadores mais simples igualaram ou superaram modelos profundos e federados, que é a aparência de um sinal fino. A mente vagando é o caso de teste; o protocolo é o argumento, porque toda afirmação de que um sensor lê um estado mental é uma afirmação sobre generalizar para um estudante que o modelo nunca viu.

Um correlato neural não é uma nota. Imagens reconstruídas a partir de EEG se correlacionaram com o desempenho no teste em R² = 0,79 em 55 observações participante-vídeo. Itens respondidos corretamente também mostraram maior similaridade semântica que os incorretos. Ainda assim, um participante produziu reconstruções de alta qualidade e respondeu incorretamente, de modo que a qualidade da reconstrução não pode ser lida como acerto ([[seeing-cognitive-representations-eeg-reconstruction|Su et al., 2026]]).

Atenção não é aprendizagem. No TutorLoop, a atenção se correlacionou com a aprendizagem em r = 0,017, enquanto a carga de trabalho se correlacionou negativamente em r = -0,168 ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Um sistema que maximizasse o sinal de atenção teria otimizado algo próximo do ruído.

Um sinal também pode inverter o construto. Em 37 [[simulation|simulações]] de enfermagem gravadas, um detector de sorrisos se correlacionou negativamente com a [[empathy|empatia]] avaliada por observadores (r = −0.322), enquanto a detecção de contato físico concordou com quatro medidas de observadores entre 0.46 e 0.54; os observadores liam um sorriso dirigido a um paciente com dor como incongruência, e o modelo lia a ação facial ([[nissan-nursing-empathy-computer-vision-2026|Nissan et al., 2026]]).

Um sensor pode registrar copresença onde um estudo afirma interação: [[hur-computational-analysis-teacher-group-interactions-2026|Hur et al. (2026)]] constataram que um detector baseado em pose alcançou apenas 55% de recall, capturando 11 de 20 eventos que codificadores humanos identificaram em interações [[teacher-role|professor]]–grupo de estudantes. O professor estava presente dentro do limite do grupo em 49,2% dos segmentos codificados, enquanto os estudantes olhavam para o professor em apenas 25,4%, e nenhuma característica de áudio mudou em qualquer das comparações, de modo que o pipeline registrou copresença espacial, e não interação sustentada.

Um perfil fisiológico não é um diagnóstico. Modelos de estresse em provas preveem uma categoria de nota a partir de ativação e movimento, e os autores insistem que a saída pertence ao lado de circunstâncias pessoais e do contexto de saúde mental, não a uma decisão de alto impacto ([[physiological-signals-exam-outcomes-ml|Yamazaki e Rimal, 2026]]).

Por fim, coleta não é integração. Kim e Han constataram que a maioria dos estudos multimodais reuniu fluxos em paralelo, um deles alinhou afeto facial, olhar e detecção de face a posteriori, e nenhum fundiu suas entradas ao vivo enquanto um estudante usava o sistema ([[kim-ai-embodied-learning-review-2026|Kim e Han, 2026]]). Uma página de canais sincronizados pode parecer um modelo do estudante quando é apenas um registro.

## Ética de sensoriar quem aprende

**O consentimento é enfraquecido pelo poder institucional.** Um estudante que precisa assistir à aula ou fazer uma prova não pode recusar livremente uma câmera ou um vestível. Atributos demográficos podem nem ser oferecidos: os rótulos de gênero, idade e etnia do DIPSER foram inferidos de imagens por modelos de visão computacional, em vez de fornecidos pelos participantes ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). Inferir quem alguém é, para testar se um modelo o trata com justiça, é em si um ato de perfilamento.

**Dados biométricos não são dados comuns de analítica.** EEG, EDA e variabilidade da frequência cardíaca são adjacentes à saúde e, em muitas jurisdições, dados de categoria especial. Eles podem revelar sono, estresse e condições médicas além de qualquer coisa que um curso precise. Um sistema informado pelo olhar para crianças recebeu uma objeção de [[privacy|privacidade]] de um pai mesmo em um piloto pequeno ([[gaze-informed-ai-children|Wu et al., 2026]]).

**A expansão de finalidade é o caminho normal.** O monitoramento de bem-estar se torna sinalização de risco, e a sinalização de risco se torna evidência de nota. Corbin e colegas mostram a versão de avaliação dessa deriva: quando a exclusão física falha, a inspeção se move dos artefatos para os corpos, e os estudantes precisam provar que seus óculos são corretivos e seus dispositivos terapêuticos ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin et al., 2026]]).

**Falhas de justiça se concentram em corpos que diferem.** A estimativa de atenção por face depende de tom de pele, óculos e iluminação. A atenção baseada no olhar penaliza quem evita contato visual, incluindo alguns estudantes autistas e [[neurodiversity|neurodivergentes]]. O proctoring por pose sinaliza tiques, stimming e normas culturais de movimento. O estudo de proctoring não testa se a postura sinalizada corresponde a má conduta, nem se o detector trata com justiça [[inclusive-learning|estudantes com deficiência]] ou diferenças culturais de olhar ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). Regulamentação não é uma solução aqui; é uma forma de lavar o erro transformando-o em regra.

**[[equity-in-ai-education|Alegações de justiça]] precisam de evidência no nível do sujeito.** Um regularizador voltado a gênero reduziu a lacuna de MAE de validação de 0,02 para 0,005, e então aumentou tanto a lacuna quanto o erro do pior grupo em sujeitos mantidos fora do treino ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). Relatar uma única partição como prova de justiça é uma falha de desenho com custo de equidade.

**A privacidade pode ser projetada.** O TutorLoop rodou o WebGazer no lado do cliente, para que o olhar bruto nunca saísse do navegador ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Essa escolha mostra que parte do custo é arquitetural, não inerente. A pergunta mais difícil é se a inferência deveria existir.

## Ideias equivocadas comuns

**"O rastreamento ocular diz onde está a atenção."** Ele diz para onde os olhos apontam. O olhar pode repousar sobre um slide enquanto o estudante pensa em outra coisa, e pode sair da tela por razões não relacionadas à atenção. A medida de atenção do TutorLoop se correlacionou com a aprendizagem em r = 0,017, o que é próximo de nenhuma relação ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**"Um sinal fisiológico é uma leitura direta de um estado mental."** A EDA indexa ativação simpática, e a variabilidade da frequência cardíaca indexa recuperação autonômica. Nenhuma distingue estresse de esforço ou de empolgação. Um modelo que prevê notas de prova a partir de EDA, movimento e temperatura da pele aprendeu a assinatura de ativação do corpo, não a compreensão do estudante ([[physiological-signals-exam-outcomes-ml|Yamazaki e Rimal, 2026]]).

**"Alta acurácia de classificação significa que o sistema detecta o estado."** A acurácia depende dos rótulos, da partição e da taxa base. A predição de familiaridade por EEG caiu de 0,9853 para 0,6038 de F1 quando a validação respeitou os limites de ensaio ([[eeg-familiarity-automated-assessment-2026|Nanayakkara e Halloluwa, 2026]]). Os 99,56% do proctoring descrevem um conjunto de cenários rotulados sob medida, não exames ao vivo ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]).

**"Engajamento é uma coisa só, então uma nota pode representá-lo."** O constructo tem três vertentes, e um sensor alcança principalmente a primeira. O E3Sense descobriu que estudantes o definiam por indicadores cognitivos, comportamentais e emocionais em proporções diferentes, e essas definições mudaram a predição ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). Um número único esconde qual camada foi medida.

**"Se o modelo é justo na partição de validação, é justo na sala de aula."** Um regularizador que igualou o erro de validação entre grupos de gênero piorou a lacuna nos sujeitos mantidos fora do treino ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). Justiça é propriedade de uma implantação, não de um checkpoint.
