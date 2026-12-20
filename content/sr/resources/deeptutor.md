---
title: "DeepTutor"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Отворено издање DeepTutor оквира за агентно подучавање: један радни простор за подучавање, генерисање питања, вежбање до савладавања, истраживање и визуелизацију, са памћењем ученика које се може прегледати."
url: https://deeptutor.info/
source_code: https://github.com/HKUDS/DeepTutor
author: "HKU Data Intelligence Lab (HKUDS)"
resource_type: [ai tutor, developer tool, collection of tools, agent skill]
access: [free]
license: "Apache 2.0"
last_verified: "2026-12-20"
foundations: [agentic-ai, ai-literacy]
pedagogy: [mastery-learning, self-regulated-learning, scaffolding]
technology: [intelligent-tutoring, personalized-learning, rag, llm]
assessment: [automated-question-generation]
level: [higher ed]
audience: [instructors, learners, researchers, instructional designers, educational technology developers]
confidence: high
connected_resources: [openmaic]
connected_videos: [deeptutor-ollama-lifelong-tutoring]
connected_articles: [zhao-deeptutor-agentic-personalized-tutoring-2026]
connected_concepts: [agentic-ai, intelligent-tutoring, personalized-learning, rag, open-source, mastery-learning, knowledge-tracing, automated-question-generation]
translation_of: "resources/deeptutor"
source_updated: "2026-09-20T17:30:00-04:00"
translation_note: "Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent

---


*Овај превод је машински генерисан са енглеске странице и још га није прегледао изворни говорник.*

**DeepTutor** је отворена имплементација оквира за подучавање оцењеног у [[intelligent-tutoring|студији DeepTutor]]; израсла је далеко изван обима тог рада, у општи агентни радни простор за учење. Подучавање, решавање задатака, генерисање квизова, вежбање до савладавања, истраживање и визуелизација деле једно извршно окружење и један контекст сесије, тако да профил ученика који настане током решавања задатака условљава објашњења и вежбе које следе.

## Шта можете да урадите с њим

Десет режима — Chat, Ask Questions, Quiz, Research, Visualize, Solve, Course Study, Mastery Path, Immersive Reading и Immersive Watching — раде на истом окружењу и ослањају се на базе знања, књиге, нацрте, бележнице, банке питања и персоне који се могу поново употребити. Претраживање је намерно вишеструко: верзионисане RAG библиотеке над LlamaIndex, PageIndex, GraphRAG, LightRAG или удаљеним LightRAG сервером, уз самостално хостовану базу WeKnora, библиотеку Tencent IMA или MarginNote, или повезани Obsidian трезор. Памћење је прегледно, а не непрозирно: L1 трагови, L2 површински резимеи и L3 синтеза су видљиви и могу се уређивати, а Граф памћења повезује сваки резиме са доказима који стоје иза њега. Бинарни фајл `deeptutor` даје REPL у терминалу и емитује NDJSON за сваки агент који жели да њиме управља као алатом, а заједница EduHub дели вештине које се могу инсталирати.

## За кога је намењено

За наставнике и истраживаче у високом образовању који желе примењиву верзију оквира о којем рад извештава, за програмере који граде на прикључивом окружењу и за самоусмерене ученике спремне да воде сопствену инстанцу. Документација се налази на deeptutor.info.

## Напомене

Лиценца Apache 2.0, верзија 1.6.9 од септембра 2026. са око 40,000 звездица на GitHub-у. Објављена евалуација која стоји иза њега — просечно побољшање од 10.8% на метрикама персонализације у односу на јаке базне линије и 29.4% јаче опште агентно резоновање на пет основних модела, на TutorBench бенчмарку — сажета је на [[zhao-deeptutor-agentic-personalized-tutoring-2026|страници чланка]], а ограничења наведена на тој страници важе и овде. Као и код сваког отвореног AI стека, кључеве провајдера модела обезбеђујете сами, а десктоп или серверско постављање захтева Python 3.11 и Node.
