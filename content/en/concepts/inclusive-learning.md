---
connected_resources: [mglearn]
title: Inclusive Learning
created: "2026-08-09T07:47:05-04:00"
updated: "2026-12-21T07:06:59-05:00"
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
type: concept
foundations: [ai-education, learning-design]
ethics: [equity-in-ai-education, inclusive-learning, neurodiversity, universal-design-for-learning]
connected_faqs: [ai-disabled-neurodivergent-learners, ai-inclusive-equitable-teaching]
level: [special education, higher ed]
confidence: high
reviewed_by: [editor]
connected_concepts: [differential-effects-across-learner-groups, equity-in-ai-education, accessibility, assistive-technology, special-education, learning-design, universal-design-for-learning, neurodiversity, student-experience, ai-literacy, higher-ed, k-12, cs-education, assessment, academic-integrity, privacy, generative-ai, ai-education, educational-robotics, educational-nlp, sociocultural-learning, adaptive-learning, speech-and-voice-technologies]
connected_articles: [prompt-privilege-equitable-ai-access-2026, adhd-video-segmentation-computing-education, llm-question-generation-deaf-hard-of-hearing-2026, text-simplification-its, kutti-ai-voice-first-learning-companion, tactile-statistical-graphs-accessibility, pepper-robot-sign-language-lis-2025, behaviorally-adaptive-visual-diversion-assessment-2026, dyslexlens-dyslexic-learners-ai, neurodivergent-computing-students, genai-minoritized-knowledges-disability, embodied-string-learning-blindness-low-vision-musicians, suacode-african-students-motivations, ludia-udl-ai-thought-partner-2026, special-r1-rl-special-education, gemini-lualatex-physics-video-transcription-2026, khlaif-assistive-genai-visually-impaired-2026, assistive-tech-neurodivergent-higher-ed-review-2026, alenezi-ai-learning-analytics-inclusive-support-kuwait-2026, adigun-enabled-sign-language-interpretation-learning-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
---

> **Inclusive Learning** — the design and delivery of educational experiences that accommodate diverse learner needs, spanning physical, cognitive, sensory, and situational differences. In AI in education, inclusive learning [[research-methods-aied|research]] examines both how AI tools can remove barriers for disabled and neurodivergent [[learners|learners]] and how [[ai-technologies|AI systems]] themselves must be designed to avoid creating new accessibility gaps.

## Questions to Consider

- An accessible tool does not guarantee inclusive instruction, and assistive tech does not guarantee meaningful [[agency|agency]]. What is the difference between removing a barrier to a format and designing education so everyone can meaningfully participate?
- Inclusive learning is the umbrella, and the four concepts it holds each answer a different question. Where does AI in your own context sit — and which question are you actually trying to answer?
- One study found AI-segmented videos with fixed pauses eliminated the performance gap between ADHD and non-ADHD learners. How might designing for one group's needs improve learning for everyone?
- AI systems are described as risking new accessibility gaps even as they remove old ones. What kind of learner might a text-based, visual, always-online AI tool silently exclude?
- Inclusive assessment research exposes a tension between anti-cheating measures and accommodating learners with visual-processing needs. When security and accessibility conflict, how should the trade-off be decided — and by whom?
- Several tools invert the assumption that [[edtech-platform|edtech]] must be visual — e.g., [[speech-and-voice-technologies|voice-first]] companions for visually impaired learners. What assumptions about the 'default' learner might your own tools or materials be making?

## Introduction

Inclusive learning is the design commitment that education should be built so that all learners can participate meaningfully, rather than adapted after the fact for those who struggle. It functions here as an umbrella over adjacent but distinct concepts — [[accessibility|accessibility]] (can everyone perceive and operate the format?), [[assistive-technology|assistive technology]] (what tools bridge an individual's [[digital-divide|access gap]]?), [[universal-design-for-learning|universal design for learning]] (how should the design anticipate variability?) — and it engages [[neurodiversity|neurodiversity]] and [[special-education|special education]] as design contexts rather than exceptions. AI enters as both a promise (personalization, accommodation, translation) and a new source of exclusion (cost, data, language coverage, and the assumptions built into models).

## How the related concepts fit together

Inclusive learning is the **umbrella** concept; the pages below sit inside it, each answering a different question. They overlap but are not interchangeable — knowing which one a claim belongs to keeps the analysis precise:

| Concept | Core question it answers | Typical focus |
|---|---|---|
| **Inclusive Learning** *(the umbrella)* | How do we [[design-education|design education]] so all learners can meaningfully participate? | The broad design of instruction across learner variability |
| **[[accessibility|accessibility]]** | Can everyone perceive and operate the *format/medium*? | Captions, alt text, transcripts, contrast, keyboard/screen-reader compat, WCAG |
| **[[assistive-technology|assistive technology]]** | What tools/equipment bridge an individual's access gap? | Screen readers, TTS/STT, braille/tactile, captioning, AI accommodations |
| **[[special-education|special education]]** | How do we deliver instruction to learners with diagnosed disabilities? | IEPs, individualized accommodations, disability-specific tutoring — **primarily a [[k-12]] term (IDEA/entitlement)** |
| **[[universal-design-for-learning|universal design for learning]]** | How do we proactively build in flexibility from the start? | Multiple means of [[student-engagement|engagement]], representation, action/expression |

In practice: **UDL** is the design philosophy that *prevents* barriers; **accessibility** is the property that removes *format* barriers; **assistive technology** is the *tool* layer individuals use. **Special education** is the *instructional* domain for diagnosed disabilities — and it is primarily a **K-12** term, whereas in **[[higher-ed|higher education]]** (and increasingly K-12 too) the more common framing is [[universal-design-for-learning|Universal Design for Learning]]. **Inclusive learning** is the umbrella that holds them together around the shared goal of equitable participation. Accessibility alone does not ensure inclusive instruction, and assistive technology does not guarantee meaningful agency — which is why the umbrella has to span all of them.

Inclusive learning sits at the intersection of [[equity-in-ai-education|equity]], [[learning-design|learning design]], and [[special-education|special education]], and is supported by the concrete tool layer of [[assistive-technology|assistive technology]] and the design property of [[accessibility|accessibility]]. Unlike narrow accommodations that retrofit access onto existing systems, the inclusive learning perspective — grounded in [[universal-design-for-learning|Universal Design for Learning]] — argues that environments should be designed for the full range of human diversity from the start. Research explores how AI can enable this through automated content transformation, adaptive assessment interfaces, and tools designed with [[neurodiversity|neurodivergent users']] lived experience as the starting point.

### Key research themes

**AI-powered content accessibility** demonstrates how automated pipelines can reduce barriers. **[[adhd-video-segmentation-computing-education|Pimenova et al.]]** showed that AI-segmented [[video-education|instructional videos]] with fixed pauses eliminated the performance gap between ADHD and non-ADHD learners — strong evidence for Universal Design for Learning via automated content transformation. The study connects to [[neurodivergent-computing-students|Zastudil et al. (2026)]] research on how [[collaborative-learning|collaborative learning]] structures affect neurodivergent comfort. **[[llm-question-generation-deaf-hard-of-hearing-2026|Chen et al.]]** designed an [[llm|LLM]]-powered question-generation system for Deaf and Hard of Hearing learners, introducing Visual and Emotion question strategies that target moments of visual or emotional difficulty in video — while revealing the persistent mismatch between text-based AI prompts and DHH learners' sign-based first languages, underscoring the need for language- and culture-aware AI design. **[[text-simplification-its|MuTSE]]** tackles a complementary barrier — reading level — by evaluating LLM-based text simplification for [[intelligent-tutoring|intelligent tutoring]], matching content complexity to each learner's current level via a [[human-in-the-loop-ai|human-in-the-loop]] evaluation framework rather than relying on linguistic metrics that miss [[pedagogy|pedagogical]] quality.

Equation-heavy video can be made accessible rather than manually transcribed: a Gemini-plus-LuaLaTeX pipeline turned 16 instructional [[physics-education|physics]] videos into PDFs that passed PDF/UA-2 and ISO 32005 validation, with only one video needing a second attempt ([[gemini-lualatex-physics-video-transcription-2026|Looney & Duston (2026)]]).

**Sensory accessibility: blind, low-vision, and Deaf learners.** Several articles invert the assumption that edtech must be visual. **[[kutti-ai-voice-first-learning-companion|Kutti AI]]** makes spoken conversation the primary and sufficient modality for visually-impaired children — real-time struggle detection, [[multilingual-learning|multilingual]] answer matching, and offline-first on-device ASR remove both the visual dependency and the connectivity requirement. **[[tactile-statistical-graphs-accessibility|Obiuwevwi et al.]]** built a reusable pipeline that generates tactile 3D-printed statistical graphs for blind/low-vision students in under 250ms, with optional LLM-based chart extraction from images. **[[pepper-robot-sign-language-lis-2025|Bolla et al.]]** explored whether the Pepper social robot can produce intelligible Italian Sign Language, co-designing 52 signs with a Deaf student and expert interpreter — extending [[educational-robotics|educational robotics]] into communicative accessibility for Deaf learners while highlighting the challenge of reproducing the non-manual components (facial expression, posture) crucial to meaning. **[[khlaif-assistive-genai-visually-impaired-2026|Khlaif et al. (2026)]]** extend this line of work to higher education, finding in a [[qualitative-research|qualitative]] case study of 21 visually impaired [[undergraduate-education|undergraduates]] in Palestine that GenAI tailors pace, content, and delivery to individual profiles and converts complex academic texts across modalities. With learners viewing GenAI as complementing rather than replacing teachers, preserving human connection while enabling participation.

**Inclusive assessment design** grapples with the tension between security and accessibility. **[[behaviorally-adaptive-visual-diversion-assessment-2026|BAVD]]** proposes a theoretical framework for adaptive visual diversion that resists screen-capture cheating while accommodating learners with visual-processing needs — explicitly modeling the trade-off between anti-cheating measures and inclusive-learning principles. This connects to broader [[academic-integrity|academic integrity]] and [[assessment|assessment]] concerns.

**Neurodivergent learner experiences** center the voices of disabled and neurodivergent students. **[[neurodivergent-computing-students|Zastudil et al.]]** found that neurodivergent computing students need structured assignments, small consistent teams, and explicit role definitions — preferences that [[intelligent-tutoring|AI tutoring]] and collaboration tools must accommodate. **[[dyslexlens-dyslexic-learners-ai|DysLexLens]]** analyzed dyslexic learners' forum discussions, revealing that while they value AI for literacy support, they face significant accessibility barriers from inconsistent output quality and lack of equitable accommodations. Both connect to [[special-education|special education]] and [[student-experience|student experience]].

**[[cognitive-offloading|Cognitive offloading]] and the access-vs-development trade-off.** [[seung-basham-cognitive-offloading-swld-2026|Seung & Basham (2026)]] show that for students with learning disabilities, the same GenAI that lowers barriers to reading and [[writing-education|writing]] access (text leveling, summarizing, drafting support) can, if unguarded, substitute for the comprehension, planning, and monitoring practice these learners need most — an equity tension central to inclusive learning. Inclusive design must therefore consider not just whether a tool is *accessible* but whether it preserves the learner's opportunity to develop the very skills access is meant to enable.

**Dyslexia support: detection, assistance and [[personalized-learning|personalization]].** A 2026 interdisciplinary [[meta-analysis-systematic-review|systematic review]] (Dabaghi, D'Urso & Sciarrone, PRISMA-guided, 2018–2024, n=72) finds AI supporting students with dyslexia across detection, assistive support, and personalized learning — but with these strands evolving in parallel rather than in integration, driven more by technological opportunity than by consolidated educational theory. ML-based help-education tools span five areas (specific applications, [[student-engagement|engagement]], personalization, recommendation, generic support) yet emphasize technical performance and classification accuracy while overlooking ecological validity and practical classroom deployment. Detection research ([[sensor-and-gaze-analytics|EEG]], eye-tracking, ML models) shows diagnostic promise for early intervention but often requires specialized equipment and controlled environments, limiting scalability and accessibility in typical school settings. Open challenges include limited experimental validation, scalability, [[ethics|ethics]]/[[privacy|privacy]] concerns with sensitive student data, limited [[teacher-role|teacher]] support and training, and language/cultural barriers (most research targets English-speaking populations) — underscoring that inclusive learning must pair technical capability with validated, scalable, and ethically grounded deployment.

**Disability-centered AI critique** examines how AI systems can marginalize rather than include. **[[genai-minoritized-knowledges-disability|Tali-Otmani]]** argues that [[generative-ai|generative AI]] systems in higher education actively marginalize disability-centered ways of knowing due to Anglophone, Western-centric training data — connecting to [[equity-in-ai-education|equity]] concerns about epistemic justice.

**Formal diagnosis gatekeeping excludes the learners a tool claims to serve.** In [[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel et al.'s (2026)]] scoping review of 40 studies of digital assistive technologies for neurodivergent students, 28 made a formal diagnosis a condition of participation and only three treated the environment rather than the student.

**Accessible tools in practice** shows how AI can expand participation. **[[suacode-african-students-motivations|SuaCode]]** demonstrated that smartphone-based coding courses reach students in low-resource African contexts where fewer than 1% have coding skills. **[[embodied-string-learning-blindness-low-vision-musicians|Pimenova et al.]]** worked with blind and low-vision musicians to develop non-visual learning strategies, centering disability-led [[embodied-learning|embodied]] design. **[[ludia-udl-ai-thought-partner-2026|LUDIA]]** provides a no-cost, private, multilingual AI thought partner connecting educators with UDL principles. **[[special-r1-rl-special-education|Special-R1]]** extends [[reinforcement-learning|reinforcement learning]] to model cognitive and communicative diversity across disability profiles.

**Policy lags deployment.** None of the 100 top-ranked universities had an AI accessibility policy even though 93% deployed AI-powered campus services ([[chan-ai-institutionalization-index-global-universities-2026|Chan (2026)]]).

### Connections to related concepts

Inclusive learning is deeply connected to [[equity-in-ai-education|equity]] — accessibility is not merely a technical concern but a question of who gets to participate in learning. It connects to [[accessibility|accessibility]] as its concrete access layer and [[assistive-technology|assistive technology]] as the tool layer, to [[universal-design-for-learning|universal design for learning]] as its theoretical foundation, to [[special-education|special education]] for disability-specific approaches, to [[learning-design|learning design]] for how courses and tools are structured, and to [[neurodiversity|neurodiversity]] as the lens that reframes difference as diversity rather than deficit. Work on sign-language robots and tactile tools links accessibility to [[educational-robotics|educational robotics]] and [[educational-nlp|educational NLP]], while text simplification connects it to [[sociocultural-learning|sociocultural learning]] and [[adaptive-learning|adaptive learning]]. The [[ai-education|AI education]] and [[generative-ai|generative AI]] connections highlight both the promise (automated content adaptation) and peril (AI systems that reproduce exclusion).

Alenezi (2026) proposes ISF-LD for Kuwait and the GCC, linking AI and learning analytics with privacy, algorithmic bias, explainability, accessibility and institutional governance for students with learning difficulties; the framework treats inclusion and AI governance as one design problem rather than separate policy silos ([[alenezi-ai-learning-analytics-inclusive-support-kuwait-2026|Alenezi, 2026]]).

## Implications for Practice

- **Design for the excluded modality first, not last.** Building for blind/low-vision users from the start ([[kutti-ai-voice-first-learning-companion|Kutti AI]], [[tactile-statistical-graphs-accessibility|tactile graphs]]) produces tools that also work offline and in low-resource settings — accessibility as a catalyst, not a retrofit.
- **Co-design with the target community.** [[pepper-robot-sign-language-lis-2025|Sign-language robots]] and [[llm-question-generation-deaf-hard-of-hearing-2026|DHH question generation]] show community involvement surfaces barriers (e.g., sign-based first languages) designers can't anticipate — involve learners and communities in design.
- **Evaluate pedagogical quality, not just linguistic metrics.** [[text-simplification-its|MuTSE]] shows LLM output variability requires human-in-the-loop evaluation so that simplification helps rather than oversimplifies.
- **Use AI to close performance gaps.** [[adhd-video-segmentation-computing-education|AI-segmented videos]] eliminated the ADHD performance gap — deploy adaptive AI where evidence shows it equalizes outcomes.
- **Treat the security/accessibility trade-off explicitly.** [[behaviorally-adaptive-visual-diversion-assessment-2026|BAVD]] models how anti-cheating measures can inadvertently exclude learners with visual-processing needs — weigh integrity against access.
- **Access can turn on phrasing, not just format.** With the underlying task held fixed, model accuracy rose from 82.4% for low-literacy wording to 83.4% for expert phrasing, so requiring students to prompt better adds a new exclusion; a system-side rewriter that normalizes requests removed the significant gap without altering content ([[prompt-privilege-equitable-ai-access-2026|Jin et al. (2026)]]).
- **Guard against AI reproducing exclusion.** [[genai-minoritized-knowledges-disability|Disability-centered critique]] warns that Anglophone, Western-centric training data marginalizes disabled ways of knowing — audit AI tools for epistemic justice alongside [[equity-in-ai-education|equity]].
- **Interpreters evaluate AI interpretation through benefits, risks, and trust.** [[adigun-enabled-sign-language-interpretation-learning-2026|Adigun (2026)]] surveyed professional sign language interpreters in Sub-Saharan Africa and modeled their perspectives on AI-enabled interpretation for online learning. Perceived benefits, risks, and trust each predicted future perspectives, while a cultural influence construct did not mediate any path; the cross-sectional, interpreter-only design yields small effects but points to a hybrid model in which AI supports interpreters under professional oversight.

## Common Misconceptions

**"An accessible tool is an inclusive course."** Accessibility answers one question — can everyone perceive and operate the format — which is necessary and nowhere near sufficient. Inclusive learning also asks what tools bridge an individual's [[digital-divide|access gap]] and how the design should anticipate variation rather than retrofit for it. A screen-reader-compatible interface in a course whose assessment structure assumes a quiet room, reliable broadband and uninterrupted time has solved the display problem and left the participation problem intact.

**"Supplying assistive technology supplies agency."** The two are distinct: assistive tech does not guarantee meaningful agency. A tool that lets a learner complete the required task can also route them toward the narrowest version of it, and the difference between a scaffold and a ceiling is invisible in an adoption metric.

**"Students who struggle should simply learn to prompt better."** That converts a system defect into a learner deficit. With the underlying task held fixed, model accuracy rose only from **82.4% for low-literacy wording to 83.4% for expert phrasing** — a one-point difference — while requiring better [[prompt-engineering|prompting]] adds a new exclusion on top of the existing one. The leverage is in the system-side handling of language variation, not in remedial prompt training.

**"A tool built for well-resourced classrooms will serve low-resource contexts once translated."** Context changes the design constraint. [[suacode-african-students-motivations|SuaCode]] reached students in low-resource African contexts where **fewer than 1% have coding skills** by building for smartphones rather than desktop lab machines, which is a different design, not a smaller version of the same one.
