---
title: "LearnHarness"
created: "2026-11-02T15:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Programu ya kompyuta ya mezani ya bure na ya chanzo huria (AGPL-3.0) ambapo mawakala wa AI hupima kile mwanafunzi anachokielewa tayari, hupanga ramani ya utegemezi kuelekea lengo, hufundisha hatua moja ya hoja kwa wakati, na kubadilisha mazoezi — pamoja na grafu ya maarifa inayodumu ya mapendekezo na minyororo ya hoja ambayo vipindi vya baadaye husoma badala ya kuanza upya."
url: https://learnharness.ai
source_code: https://github.com/amosblomqvist/learnharness
author: "Amos Blomqvist"
author_url: https://github.com/amosblomqvist
resource_type: [ai tutor, application]
access: [free]
license: "AGPL-3.0"
last_verified: "2026-11-02"
foundations: [agentic-ai]
pedagogy: [mastery-learning, scaffolding, productive-failure]
technology: [generative-ai, intelligent-tutoring, llm]
audience: [learners, instructors, educational technology developers]
confidence: high
connected_resources: [deeptutor]
connected_videos: [learnharness-agent-harness]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-02"
    agent: hermes-agent
translation_of: resources/learnharness
source_updated: "2026-11-02T07:40:00-05:00"
translation_note: "Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa."
connected_concepts: [agentic-ai, intelligent-tutoring, mastery-learning, scaffolding]

---


*Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa.*

**LearnHarness** ni programu ya mezani kwa kujifunza kwa [[agentic-ai|msaada wa kikala]] inayopanga somo kuzunguka [[prior-knowledge|kile mwanafunzi anachokielewa tayari]] badala ya kuzunguka orodha ya mada. Mradi unaelezea hatua nne: **pima**, kuchunguza mawazo ambayo lengo linayategemea ili kubaini pale uelewa unapoishia; **panga**, kutoa ramani ya utegemezi kuelekea lengo na kuionyesha kama ramani ya somo; **fundisha**, kufanya kazi hatua moja ya hoja kwa wakati kwa mdundo wa tabiri–eleza–hakiki ili machanganyiko yarekebishwe kabla ya kitu chochote kujengwa juu yao; na **fanya mazoezi**, mtiririko wa matatizo unaolenga ugumu wa mwanafunzi mwenyewe.

## Unachoweza kufanya nacho

Pembejeo ya kipekee ni uwanja wa kufikiri: wanafunzi huandika au kuamuru hoja zao na mashaka yao badala ya kujibu pekee, jambo ambalo mradi unalichukua kama njia ambayo wakala huchora hoja badala ya kuwa rekodi ya sahihi/kosa. Pia inaweza kutafiti maswali chinichini, kuzalisha maelezo ya taswira na kujenga maonyesho ya mwingiliano.

Kinachokusanywa ni [[knowledge-graph|grafu ya maarifa]] ya mapendekezo na minyororo ya hoja, iliyounganishwa nyuma na vipindi vyake vya chanzo na kusomwa na mawakala wa ualimu na mazoezi ya baadaye kama muktadha; madokezo yanaweza kuingizwa. Mradi unasema grafu huhifadhi mawazo na viungo, si makadirio ya uwezo.

## Ni kwa nani

Wanafunzi wanaojitegemea wanaofanya kazi na nyenzo ngumu, na walimu au watengenezaji wanaotaka kuona jinsi [[intelligent-tutoring|mwalimu wa AI]] wa asili ya wakala anavyoonekana wakati maelekezo yake na hali yake vinaweza kukaguliwa. Ni TypeScript, inaendeshwa kutoka kwenye chanzo, na majaribio yake yameandikwa kuwa ya kuamua, bila miito ya modeli.

## Vidokezo na maelezo ya tahadhari

Bure inahusu programu, si uelekezaji wa modeli: wanafunzi huleta funguo za mtoa huduma, usajili, CLI ya Claude Code ya ndani au kiungo chochote kinacholingana na OpenAI, na humlipa mtoa huduma bila ongezeko la bei; kipimo cha moja kwa moja hukadiria gharama zinazojulikana za API pekee. Rekodi, mazungumzo na funguo hubaki kwenye mashine kama faili za kawaida, lakini mradi unaonya kuwa hifadhi ya ndani haimaanishi uchakataji wa nje ya mtandao, kwa kuwa maombi ya modeli, uamuru wa hiari na utafiti wa wavuti vyote hufikia huduma za nje. Kisanidi cha Windows x64 hakijatiwa sahihi, hivyo Windows itatoa onyo. Hakuna utafiti wa ufanisi ulioripotiwa, kwa hivyo hoja inategemea sababu zilizoelezwa badala ya matokeo yaliyopimwa; hazina ilikuwa na takriban nyota 4,800 ilipokaguliwa tarehe 2 Novemba 2026.
