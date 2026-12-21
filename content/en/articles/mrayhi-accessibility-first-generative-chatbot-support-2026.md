---
title: "An Accessibility-First Generative AI Chatbot to Support Inclusive MOOC Discovery and Early Onboarding"
created: "2026-12-21T05:01:26-05:00"
updated: "2026-12-21T05:01:26-05:00"
published: "2026"
type: article
authors: ["Salwa Mrayhi", "Mohamed Koutheair Khribi", "Mohamed Jemni"]
venue: "Open Praxis"
doi: "10.55982/openpraxis.18.3.1026"
source_url: "https://doi.org/10.55982/openpraxis.18.3.1026"
evidence_context: educational
page_kind: [evaluation]
research_method: [user study, thematic analysis]
methods: [mixed-methods-research]
discipline: [learning sciences]
level: [higher ed, adult learning]
audience: [instructors, researchers, educational technology developers, instructional designers]
pedagogy: [scaffolding]
technology: [generative-ai, conversational-ai, speech-and-voice-technologies, multimodal]
ethics: [accessibility, universal-design-for-learning, inclusive-learning, multilingual-learning]
sources: ["raw/papers/mrayhi-accessibility-first-generative-chatbot-support-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [accessibility, assistive-technology, cognitive-load-theory, conversational-ai, equity-in-ai-education, generative-ai, inclusive-learning, mixed-methods-research, multilingual-learning, multimodal, privacy, recommender-systems-and-learning-paths, scaffolding, speech-and-voice-technologies, universal-design-for-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Mrayhi, Khribi, and Jemni (2026) built and piloted RECMOOC4All Chatbot, the [[conversational-ai|chatbot]] interface of a MOOC aggregator, to test whether an [[accessibility|accessibility]]-first [[generative-ai|generative AI]] design can reduce friction during course discovery and early onboarding for learners with disabilities and multilingual needs. Rather than treating [[universal-design-for-learning|UDL]] as an aspiration, the prototype maps declared and inferred needs onto concrete supports: [[speech-and-voice-technologies|speech-to-text and text-to-speech]], [[multilingual-learning|multilingual]] mediation with glossary control, [[multimodal|multimodal]] text and voice input, and stepwise [[scaffolding|scaffolding]]. The evaluation is a [[mixed-methods-research|mixed-methods]] usability pilot with fifteen MOOC learners, some of whom reported disability-related needs. Routing, voice transcription, language identification, and translation performed reliably, and the interface surfaced accessibility attributes whenever metadata carried them. Participants rated the prototype useful and clear, and interaction telemetry was consistent with reduced early friction. The design is feasibility evidence, not effectiveness evidence: the sample is small, there is no control condition, and what the interface can tell learners depends on whether platform metadata records caption, language, and modality signals. The contribution is a demonstration that [[inclusive-learning|inclusive]] discovery can be engineered at the interaction layer.

## Key Findings
1. The live prototype routed discovery, assistance, and feedback requests to the intended workflow for most user queries.
2. Voice queries transcribed well enough on a controlled speech set for the chatbot to answer them, and low-confidence transcripts triggered clarification.
3. An ensemble of language detectors identified input languages accurately enough to select the translation route.
4. Glossary-constrained neural translation preserved MOOC and accessibility terminology better than the alternative translation model.
5. The chatbot surfaced caption, language, and modality indicators when course metadata carried them and displayed "unknown/not specified" when it did not.
6. Learners rated perceived usefulness, clarity, and accessibility support highly across text and voice sessions.
7. Accessibility-tagged retrieval beat a lexical baseline in an offline comparison.

## How the prototype was built
The system follows CRISP-DM across five modules: a conversational interface, a MOOC aggregator, learner modeling, a [[recommender-systems-and-learning-paths|recommender]], and an accessibility checker. The paper frames inconsistent captioning and missing accessibility signals during search as an [[equity-in-ai-education|equity]] problem. GPT-4o-mini routes intent and plans responses, Whisper transcribes speech, and OPUS-MT translates under LangGraph and LangChain. A rules-based policy turns a need into a feature: visual impairment activates text-to-speech and screen-reader-compatible output, cognitive impairment activates simplified language and low-density formatting that holds down [[cognitive-load-theory|cognitive load]], multilingual access activates glossary-controlled translation, and motor impairment activates keyboard-first and voice-input paths drawing on [[assistive-technology|assistive technology]]. The intent classifier was trained on 14,082 dual-labeled rows (Cohen's kappa 0.86 on the manual subset); the Q&A corpus ran from 2,526 items to 613 filtered pairs and 1,520 paraphrased instances, with 2,597 assistance pairs alongside. Language identification was benchmarked on 17,000 Wikipedia entries.

## What the pilot found
Intent detection reached 92.1% agreement with expected scenario intents. Whisper transcribed voice queries with a word error rate of 9.2%; response time averaged 823 ms for text and 1.24 s for voice. The language ensemble reached 95.82% precision on the Zarajamshaid benchmark, and OPUS-MT outperformed M2M-100 on BERTScore (F1 = 0.8962 versus 0.8155), becoming the default for Arabic, French, and Urdu. In the recommendation set, 87.5% of courses carried enough signals to be flagged as indicators present, and an offline comparison showed a 38% precision gain for accessibility-tagged queries over a TF-IDF-only baseline. Post-session Likert scores averaged 4.4/5; coded open responses reached a kappa of 0.81. Against an internal text-only baseline, session duration rose about 25%, bookmarking about 15%, and session completion among participants with disability-related needs about 31%. The pilot enrolled 15 participants, 8 women and 7 men; six (40%) reported disability-related needs (visual n = 3, cognitive n = 2).

## Where the evidence stops
These results cannot be attributed to the chatbot: the sample is small and uncontrolled, and the deltas compare against an internal text-only baseline over a short window. Accessibility-aware discovery is only as good as the metadata: the authors state that their WCAG 2.2 reference governs the chatbot's own flows, not the conformance of external course content, and "indicators present" is not a conformance finding. Language support is uneven: OPUS-MT and M2M-100 cover Arabic, French, and Urdu well but leave low-resource languages weak, and speech recognition degrades in noise or accents. Data handling was minimal-risk, with consent and pseudonymized logs, but no formal ethics committee review was obtained; the [[privacy|privacy]] safeguards are described rather than audited. The authors position their system against Khanmigo, Jill Watson, Coursera AI, and Duolingo AI as an aggregator-level interface that makes accessibility metadata and multimodal supports explicit, though the comparison rests on public feature descriptions.

## What this means for practice
- **Educational technology developers.** Treat caption, language, and modality indicators as first-class metadata fields and surface them in search.
- **Instructional designers.** Write the accessibility rules as an auditable mapping from learner need to interface support, and keep "unknown" visible.
- **Instructors.** Ask learners early about modality preference and language, because the adaptations relied on declared preferences and interaction signals.
- **Administrators.** Fund the metadata cleanup and auditing that make accessibility-aware discovery possible, and test pilots against a comparison condition.
- **Researchers.** Replicate with larger, controlled, multi-site samples and stratified disability groups before drawing conclusions about learning or equity.

## Limitations
- The pilot enrolled 15 participants with no control group and compared against its own text-only baseline, so differences are exploratory and not causally attributable.
- Accessibility-aware guidance depends on the completeness of provider metadata and checker outputs; the study does not establish WCAG conformance of course content.
- Coverage is strongest for Arabic, French, and Urdu, with low-resource languages and dialects unsupported and speech recognition vulnerable to noise and accents.
- The evaluation covers discovery and onboarding only and does not measure learning outcomes.
- No formal ethics committee review was obtained, and study-generated interaction traces are not public.

## Citation

Mrayhi, S., Khribi, M. K., & Jemni, M. (2026). [An Accessibility-First Generative AI Chatbot to Support Inclusive MOOC Discovery and Early Onboarding](https://doi.org/10.55982/openpraxis.18.3.1026). Open Praxis, 18(3), 441-461.
