---
title: "DeepTutor"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Ang open-source na bersyon ng DeepTutor agentic tutoring framework: isang workspace para sa tutoring, pagbuo ng tanong, pagsasanay tungo sa mastery, pananaliksik at biswalisasyon, na may masisiyasat na memorya ng mag-aaral."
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
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

**DeepTutor** ang open-source na implementasyon ng balangkas ng tutoring na sinuri sa [[intelligent-tutoring|pag-aaral ng DeepTutor]], at lumago na ito nang malayo sa saklaw ng nasabing papel tungo sa isang pangkalahatang espasyo ng pagkatuto na agent-native. Ang tutoring, paglutas ng problema, pagbuo ng pagsusulit, pagsasanay tungo sa mastery, pananaliksik at biswalisasyon ay nagsasalo ng isang runtime ng kakayahan at isang konteksto ng sesyon, kaya ang profile ng mag-aaral na nabubuo habang naglulutas ng problema ang humuhubog sa mga paliwanag at mga aytem ng pagsasanay na sumusunod.

## Ano ang magagawa mo rito

Sampung mode — Chat, Ask Questions, Quiz, Research, Visualize, Solve, Course Study, Mastery Path, Immersive Reading at Immersive Watching — ang tumatakbo sa parehong runtime, kumukuha mula sa mga magagamit muli na knowledge base, aklat, draft, notebook, question bank at persona. Sadyang multi-engine ang retrieval: mga bersyonadong aklatan ng RAG sa ibabaw ng LlamaIndex, PageIndex, GraphRAG, LightRAG o isang remote na LightRAG server, kasama ang isang self-hosted na WeKnora base, isang Tencent IMA o MarginNote library, o isang naka-link na Obsidian vault. Masisiyasat ang memorya kaysa maging malabo ito: ang mga L1 trace, L2 surface summary at L3 synthesis ay nakikita at nae-edit, kasama ang isang Memory Graph na nag-uugnay sa bawat buod sa ebidensyang nasa likod nito. Ang isang `deeptutor` binary ay nagbibigay ng terminal REPL at nag-stream ng NDJSON para sa alinmang agent na gustong patakbuhin ito bilang kasangkapan, at may komunidad na EduHub na namamahagi ng mga maaaring i-install na skill.

## Para kanino ito

Mga guro at mananaliksik sa mas mataas na edukasyon na nagnanais ng maipapatupad na bersyon ng balangkas na iniuulat ng papel, mga developer na nagtatayo sa isang pluggable runtime, at mga mag-aaral na kusang nagtuturo sa sarili at handang magpatakbo ng sarili nilang instance. Nasa deeptutor.info ang dokumentasyon.

## Mga tala

Lisensyadong Apache 2.0, nasa bersyon 1.6.9 noong Setyembre 2026 na may humigit-kumulang 40,000 GitHub star. Ang nailathalang ebalwasyon sa likod nito — 10.8% na average na pagbuti sa mga sukatan ng personalisasyon kaysa sa matitibay na baseline at 29.4% na mas matibay na pangkalahatang agentic reasoning sa limang backbone model, sa TutorBench benchmark — ay binuod sa [[zhao-deeptutor-agentic-personalized-tutoring-2026|pahina ng artikulo]], at ang mga limitasyon ng pahinang iyon ay naaangkop din dito. Tulad ng alinmang open-source na AI stack, ikaw ang nagbibigay ng mga key ng model provider, at ang deployment sa desktop o server ay nangangailangan ng Python 3.11 at Node.
