---
title: "AI in Education"
created: "2026-08-09T10:44:35-04:00"
updated: "2026-12-31T14:25:00-05:00"
type: concept
foundations: [ai-education, ai-literacy, teacher-role]
technology: [generative-ai, intelligent-tutoring, llm]
assessment: [assessment, feedback, ai-feedback-quality, feedback-literacy, dialogic-feedback, feedback-uptake, formative-assessment, peer-assessment, automated-assessment]
ethics: [equity-in-ai-education]
audience: [instructors, learners, faculty developers, administrators]
level: [higher ed, k 12]
connected_faqs: [top-10-findings-ai-education-instructors]

confidence: high
institutions: [educational-policy-ai]
reviewed_by: [editor]
connected_concepts: [primary-education, secondary-education, undergraduate-education, graduate-education, pedagogical-patterns, ai-literacy, automation-bias, human-ai-collaboration, pedagogy, case-based-learning, metaphors-and-analogies, learning-theories, ai-technologies, discipline-specific-aied, assessment, feedback, stakeholders, learners, ai-ed-evaluation, research-methods-aied, ai-assisted-educational-research, governance, educational-policy-ai, equity-in-ai-education, learning-sciences, ethics, misconceptions, interpreting-and-applying-aied-research, limitations-in-aied-research, meta-analysis-systematic-review, history-of-aied, philosophy-of-ai-in-education, theories-and-frameworks, theory-development-aied, sensor-and-gaze-analytics, ai-avatars-and-synthetic-instructors, civic-and-political-education, expectancy-value-theory, achievement-goal-theory, prerequisite-skills, cognitive-apprenticeship, ai-feedback-quality, feedback-literacy, dialogic-feedback, feedback-uptake, formative-assessment, peer-assessment, automated-assessment, discourse-analysis, audio-and-podcasts]
connected_articles: [rismanchian-ai-education-four-decades-aixed-2026, mishra-control-vs-agency-history-2025, genai-higher-education-systematic-review-2026, stanford-evidence-base-ai-k12-2026, genai-educational-outcomes-meta-analysis, perez-montesdeoca-genai-secondary-systematic-review-2026, luo-ai-readiness-graduate-research-self-efficacy-2026, guanilo-pareja-genai-doctoral-supervision-2026, chen-genai-self-directed-learning-graduate-seminar-2026, zaripova-genai-self-regulation-neuroai-competence-2026, ohaka-non-llm-ai-classroom-workflows-scoping-2026]
connected_notebooks:
  - title: "AI in Education"
    url: https://notebooklm.link.google/YWqTAVViBwzo
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-22"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-25"
    agent: hermes-agent
---

> **AI in Education (AIED)** — the broad, interdisciplinary field that applies artificial intelligence to teaching and learning, and studies its design, use, evaluation, and consequences. As the field's umbrella concept, AI in education encompasses **AI for education** (using AI to improve instruction and assessment) and **education about AI** ([[ai-literacy-development|developing AI literacy]] and critical understanding). It sits at the intersection of instructional technology, the [[learning-sciences|learning sciences]] — the empirical research field that asks whether a learner changed rather than only whether a tool performed — computer science, [[educational-policy-ai|educational policy]], [[ethics|ethics]], and [[equity-in-ai-education|equity]]. It is an introduction to the field and a map to every concept within it.

## Questions to Consider

- 'AI in education' spans two directions: AI for education (using AI to improve teaching) and education about AI (building literacy and critical understanding). Which is more familiar to you, and which do you tend to overlook?
- The field's history is framed as a recurring tension between control and learner agency. As you watch AI tools being adopted, where do you notice that same tension playing out today?
- AI in education sits at the intersection of technology, learning science, policy, ethics, and equity. Which of those lenses do you naturally apply when evaluating an AI tool — and which are you likely to forget?
- The field divides into strands: pedagogy, learning theories, technologies, disciplines, assessment, feedback, stakeholders, and governance. If you were mapping your own use of AI, which strand would you find yourself in?
- AIED includes teaching students to use AI critically as a goal in itself. In your context, is AI treated more as a subject to be taught or a tool to be used — and does that balance reflect what [[learners|learners]] actually need?
- Students may learn AI literacy by using AI critically, not just by learning about AI. How might hands-on, critical use build understanding that passive instruction cannot?

## Introduction

AI in education is the umbrella that all other concept pages collectively define. The field divides into the major strands below, each linking to the relevant concept pages.

A landmark [[history-of-aied|historical]] perspective, **[[mishra-control-vs-agency-history-2025|Mishra et al.]]** trace AIED from cybernetics and the 1956 Dartmouth conference through [[intelligent-tutoring|cognitive tutors]] and Papert's [[constructivist|constructionism]], arguing that today's [[generative-ai|GenAI]] debates re-enact the field's foundational control-vs-[[agency|agency]] tension.

## How the field is organized: the umbrella pages

The field's concept coverage is anchored by several **umbrella pages** that group related concepts into navigable strands. These are good entry points for exploring the field:

- **AI in Education** — the field's overview and map to all coverage.
- **[[ai-literacy|AI literacy]]** — the umbrella for understanding, using, and critically evaluating AI, spanning [[prompt-engineering|prompt engineering]], [[critical-thinking|critical thinking]], [[ethics|AI ethics]], and [[reducing-ai-misuse|responsible use]]. Alongside it, [[human-ai-collaboration|human–AI collaboration]] and [[agentic-ai|agentic AI]] frame how people and AI work together. Its power-and-resistance strand is [[critical-ai-literacy|critical AI literacy]].
- **[[pedagogy|Pedagogies and teaching strategies]]** — the umbrella for how teaching happens: the teaching methods and strategies AI operates within ([[active-learning|active]], [[collaborative-learning|collaborative]], [[project-based-learning|project-based]], [[problem-based-learning|problem-based]], [[experiential-learning|experiential]], [[game-based-learning|game-based]], [[socratic-method|Socratic]], [[scaffolding|scaffolding]], and more), including the distinct context of [[online-teaching-and-learning|online teaching and learning]].
- **[[learning-theories|Learning theories]]** — the umbrella for how learning happens: the theoretical frameworks ([[behaviorism|behaviorism]], [[cognitive-psychology|cognitivism]], [[constructivist|constructivism]], [[sociocultural-learning|sociocultural]], cognitive, [[motivation|motivational]]) that shape AI design and evaluation.
- **[[ai-technologies|Technologies]]** — the umbrella for the technical layer: the AI systems ([[llm|LLMs]], [[generative-ai|generative AI]], [[multimodal|multimodal]], [[educational-robotics|robotics]]) and techniques ([[rag|RAG]], [[prompt-engineering|prompt engineering]], [[reinforcement-learning|reinforcement learning]], [[llm-training-and-fine-tuning|model training]], [[agentic-ai|agentic orchestration]]) that power AIED. The learner-modeling family — [[knowledge-tracing|knowledge tracing]], [[cognitive-diagnosis|cognitive diagnosis]], [[simulating-students|simulating students]], and the systems that consume them ([[intelligent-tutoring|intelligent tutoring]], [[adaptive-learning|adaptive learning]], [[personalized-learning|personalized learning]]) — is grouped under the [[student-modeling|Learner Modeling and Adaptive Instruction]] umbrella within this technical strand.
- **[[discipline-specific-aied|AI in the disciplines]]** — the umbrella for how AI is applied across subject areas, grouped into four clusters. [[humanities-education|Humanities and arts]] covers history, philosophy, literature and languages, with [[arts-and-media-education|arts and media]] and [[music-education|music]] beside them. [[social-sciences-education|Social sciences]] covers civics, business and economics, and environmental studies. [[stem-education|STEM]] covers mathematics, physics, chemistry, biology, computing and engineering. [[professions-education|Professions]] covers the accredited programs — [[medical-education|medical and health professions]], [[nursing-education|nursing]], [[legal-education|legal education]], [[teacher-education|teacher education]], [[design-education|design education]] and [[libraries|librarianship]] — where assessment has to show that the certified judgment was the candidate's. The clusters apply across schooling levels as well as subjects. A [[writing-education|writing and communication]] group sits beside them — [[composition|composition]], [[creative-writing|creative writing]], [[technical-and-professional-writing|technical and professional writing]] and [[speaking-and-presentation|speaking and presentation]] — because those genres are assessed in every program rather than inside one cluster.
- **[[assessment|assessment]]** (with [[formative-assessment|formative]], [[summative-assessment|summative]], [[authentic-assessment|authentic]], [[oral-assessment|oral]], and [[automated-assessment|automated]] strands) — the umbrella for how AI both assesses learners and reshapes assessment validity and integrity.
- **[[feedback]]** connects the [[ai-feedback-quality|quality of comments]] with learners' [[feedback-literacy|ability to use them]]. [[dialogic-feedback|Dialogic feedback]] asks how a learner can shape the advice. [[feedback-uptake|Feedback uptake]] asks what the learner does with it in [[formative-assessment|formative]], [[peer-assessment|peer]] and [[automated-assessment|automated assessment]].
- **[[stakeholders|Stakeholders in AI education]]** — the umbrella for who the actors are: learners, [[teacher-role|teachers]], [[learning-design|learning designers]], [[administrator|administrators]], and [[educational-policy-ai|policymakers]].
- **[[ai-ed-evaluation|AI ed evaluation]]** and **[[research-methods-aied|research methods]]** — the umbrellas for how we know whether AI works: efficacy studies, [[benchmark|benchmarks]], [[rct|randomized controlled trials]], [[meta-analysis-systematic-review|meta-analysis]], and [[learning-gains|learning gains]] as the core outcome measure. Readers should also weigh the [[limitations-in-aied-research|cross-cutting limitations of this evidence]].
- **[[governance|AI governance]]**, **[[educational-policy-ai|educational AI policy]]**, and **[[equity-in-ai-education|equity]]** — the umbrellas for the institutional, regulatory, and fairness layer (see also [[regulation|regulation]] and [[privacy|privacy]]).

These umbrella pages are linked throughout the sections below; each strand below names both its umbrella and its constituent concepts.

## Two dimensions of AI in education

AI in education research spans two interconnected directions:

- **AI for education** — using AI systems to enhance teaching, learning, assessment, and administration. This includes [[intelligent-tutoring|AI tutoring]], [[adaptive-learning|adaptive learning]], [[personalized-learning|personalized learning]], [[automated-essay-scoring|automated essay scoring]], [[automated-question-generation|automated question generation]], [[automated-assessment|automated assessment]], [[formative-assessment|formative assessment]], [[learning-analytics|learning analytics]], and [[feedback|feedback loops]].
- **Education about AI** — teaching learners and educators to understand, use, and critically evaluate AI. The core is [[ai-literacy|AI literacy]], supported by [[prompt-engineering|prompt engineering]], [[critical-thinking|critical thinking]], [[ethics|AI ethics]], [[governance|governance education]], digital literacy, and [[reducing-ai-misuse|responsible use]].

These two dimensions are not separate: [[ai-literacy|using AI well]] requires understanding it, and teaching about AI is enriched by using it. This [[human-ai-collaboration|human-AI collaboration]] is a central theme.

## Foundations of AI in education

The field's cross-cutting and foundational concepts anchor its coverage and appear first in the sidebar. They open with an **Essentials** group — the concepts every reader should start with: the umbrella itself, [[misconceptions|misconceptions about AI]], [[ai-literacy|AI literacy]], [[agentic-ai|agentic AI]], [[cognitive-offloading|cognitive offloading]], [[framing-ai-use-for-students|how AI use is framed for students]], [[reducing-ai-misuse|reducing AI misuse]], [[academic-integrity|academic integrity]], [[teacher-role|teaching]], [[learning-design|learning design]], and [[educational-development|educational development]]. The **field** strand then covers [[history-of-aied|the field's history]], the [[limitations-in-aied-research|cross-cutting limitations of the evidence base]], [[philosophy-of-ai-in-education|its philosophy]], the [[theories-and-frameworks|theories and frameworks]] map, [[theory-development-aied|theory development]], and [[learning-environments-as-systems|learning environments as systems]], which treats a learning environment as a multi-level system whose parts interact. A tool or policy introduced at one level produces effects at the others. The cross-cutting themes — [[human-ai-collaboration|human–AI collaboration]], [[agency|learner agency]], [[learner-identity|learner identity]], [[design-thinking|design thinking]], [[curriculum-design|curriculum design]], [[critical-thinking|critical thinking]], and [[computational-thinking|computational thinking]] — cut across every strand, because the inaccurate mental models people hold about AI are upstream of [[ai-misuse-learning-harm|misuse]] and under-calibrated [[trust-calibration|trust]].

## Learning and instruction

Why would a student who cares about a course ask AI to finish the work? [[expectancy-value-theory]] looks at the chances of success, the value of the work and what the student would give up. [[achievement-goal-theory]] asks what doing well means to that student.

An instructor can identify [[prerequisite-skills|skills students need for the next lesson]] and use [[cognitive-apprenticeship|cognitive apprenticeship]] to demonstrate a difficult decision, coach a first attempt and give students a chance to make the decision independently.

- **Core pedagogies:** [[pedagogy|pedagogies and teaching strategies]] — the umbrella for teaching methods — along with [[pedagogical-patterns|pedagogical patterns]] (the tested sequences those methods resolve into), [[active-learning|active learning]], [[collaborative-learning|collaborative learning]], [[group-work|group work]], [[project-based-learning|project-based learning]], [[problem-based-learning|problem-based learning]], [[productive-failure|productive failure]], [[inquiry-based-learning|inquiry-based learning]], [[experiential-learning|experiential learning]], [[game-based-learning|game-based learning]], [[learning-by-teaching|learning by teaching]], [[scaffolding|scaffolding]], [[worked-examples|worked examples]], [[socratic-method|the Socratic method]], [[critical-pedagogy|critical pedagogy]], [[pedagogical-partnerships|pedagogical partnerships]], [[storytelling-in-education|storytelling]], [[learning-design|learning design]], [[online-teaching-and-learning|online teaching and learning]], and [[video-education|video in education]].
- **Learning theories and processes:** the [[learning-theories|learning theories]] umbrella ([[behaviorism|behaviorism]], [[cognitive-psychology|cognitivism]], [[constructivist|constructivism]], [[sociocultural-learning|sociocultural]], [[distributed-cognition|distributed cognition]], [[situated-learning|situated learning]], [[embodied-learning|embodied learning]], [[community-of-inquiry|community of inquiry]]) sits alongside learner-facing processes like [[self-regulated-learning|self-regulated learning]], [[self-determination-theory|self-determination theory]], [[motivation|motivation]], [[self-efficacy|self-efficacy]], [[self-directed-learning|self-directed learning]], [[metacognition|metacognition]], [[desirable-difficulties|desirable difficulties]], [[transfer-of-learning|transfer of learning]], [[prior-knowledge|prior knowledge]], [[icap-framework|ICAP cognitive engagement]], [[reflection|reflection]], [[refutation-text|refutation text]], [[retrieval-spacing-interleaving|retrieval, spacing and interleaving]], and [[activity-theory-aied|activity theory]]. The developmental frame cuts across these: [[developmental-psychology|developmental psychology]] explains why the same process looks different at five, fifteen and twenty-five.
- **Learner engagement and experience:** [[student-engagement|student engagement]], [[help-seeking|help-seeking]], [[social-emotional-learning|social-emotional learning]], [[well-being|well-being]], [[creativity|creativity]], [[problem-solving|problem solving]], [[mastery-learning|mastery learning]], and [[student-ai-interaction|student–AI interaction]] shape how learners actually encounter and are affected by AI, with [[empathy|empathy]] the affective outcome often claimed, rarely measured, while the [[social-norms-ai-use|social norms that settle around AI use]] decide how openly any of it can be discussed. Beyond the course, [[student-support-and-success|student support and success]] covers the institutional-side work — advising, outreach, referral, and the allocation of scarce support — where AI reliably moves task completion but not persistence or graduation.

## Technologies and techniques

The [[ai-technologies|Technologies]] page is the umbrella for the technical layer:

- **Models and techniques:** [[generative-ai|generative AI]], [[llm|large language models]], [[rag|retrieval-augmented generation]], [[multimodal|multimodal models]], [[educational-nlp|educational NLP]], [[reinforcement-learning|reinforcement learning]], [[knowledge-graph|knowledge graphs]], [[educational-robotics|robots in education]], [[conversational-ai|conversational AI]], [[simulation|simulation]], [[audio-and-podcasts|audio and podcasts]], and [[llm-training-and-fine-tuning|LLM training and fine-tuning]]. The underlying methods matter too: [[machine-learning|machine learning]] is where these systems are built, [[speech-and-voice-technologies|speech and voice technologies]] carry spoken tutoring and language practice, [[visualization|visualization]] covers dashboards and visual analytics for learners and instructors, and [[virtual-and-augmented-reality|virtual and augmented reality]] hosts immersive practice whose visual layer the model can now generate. Newer interaction styles belong here too — most prominently [[vibe-coding|vibe coding]], the natural-language-driven workflow in which the user specifies a program by prompting an LLM and judges the resulting behavior rather than reading or editing source. That reframes [[cs-education|programming]] as an act of expression and verification and lowers the barrier to [[teacher-role|end users]] building their own tools. Integration-depth frameworks such as [[samr-model|SAMR]] and adoption theories such as [[technology-acceptance-model|TAM]] classify how deeply AI is taken up and how much it transforms the task.
- **Learner modeling and adaptive systems:** the technical systems that represent and adapt to the learner are grouped under the [[student-modeling|Learner Modeling and Adaptive Instruction]] umbrella — [[knowledge-tracing|knowledge tracing]], [[cognitive-diagnosis|cognitive diagnosis]], [[simulating-students|simulating students]], [[intelligent-tutoring|intelligent tutoring]], [[adaptive-learning|adaptive learning]], [[personalized-learning|personalized learning]], [[recommender-systems-and-learning-paths|recommender systems and learning paths]], [[pedagogical-agent|pedagogical agents]], [[affective-tutoring|affective tutoring]], [[affective-computing|affective computing]], [[sensor-and-gaze-analytics|sensor and gaze analytics]], [[ai-avatars-and-synthetic-instructors|AI avatars and synthetic instructors]], [[human-in-the-loop-ai|human-in-the-loop AI]], and [[learning-analytics|learning analytics]]. These sit at the technical layer because they are the AI systems themselves, distinct from the pedagogies they enact.

- **Platforms, openness and adoption:** the layer around the model, where a teaching resource is licensed, hosted and paid for rather than built. [[open-education|Open education]] covers teaching with openly licensed content and the pedagogy that treats students as producers of it, which is where the license and adaptation questions that generated material now raises are argued. It sits beside openness in the software sense, platform-level analysis in [[edtech-platform|edtech platforms]], and the adoption research carried by [[technology-acceptance-model|TAM]].

## AI in the disciplines

Subject-area coverage is the largest part of the field. [[discipline-specific-aied|AIEd in the disciplines]] holds it, beside [[learning-sciences|learning sciences]], which is not a taught subject but the cross-cutting research field that studies learning itself and treats subject matter as one variable among others. Four clusters organize the subject pages:

- **Humanities and arts:** [[humanities-education|humanities education]], [[arts-and-media-education|arts and media education]], [[music-education|music education]], [[writing-education|writing education]], [[reading-education|reading education]], [[language-learning|language learning]] and [[english-education|English education (EAP/EFL/ESL)]].
- **Social sciences:** [[social-sciences-education|social science education]], [[civic-and-political-education|civic and political education]], [[business-education|business, economics, and management]] and [[environmental-education|environmental education]].
- **STEM:** [[stem-education|STEM education]], [[science-education|science education]], [[math-education|mathematics]], [[statistics-and-data-science-education|statistics and data science]], [[physics-education|physics]], [[chemistry-education|chemistry]], [[biology-education|biology]], [[cs-education|computer science]], [[engineering-education|engineering]] and [[information-technology|information technology]].
- **Professions:** [[professions-education|professions education]], [[medical-education|medical and health professions]], [[nursing-education|nursing]], [[legal-education|legal education]], [[teacher-education|teacher education]], [[design-education|design education]] and [[libraries|library and information science]].

The cluster a subject falls into also decides which page owns its evidence. [[vocational-education|Vocational education and training]] is filed under levels rather than here, because it names a qualification route more than a discipline.

## Levels and contexts

The same AI tool meets very different settings. Educational level stays separate from pedagogy so findings do not silently transfer: [[k-12|K-12 schools]], which now divides into [[early-childhood-elementary-ai-education|early childhood]], [[primary-education|primary education]] and [[secondary-education|secondary education]]; [[higher-ed|higher education]], which divides into [[undergraduate-education|undergraduate]] and [[graduate-education|graduate]] study; and the settings outside those ladders, [[adult-learning|adult learning]], [[vocational-education|vocational education and training]], [[special-education|special education]], and [[teacher-education|teacher education]]. [[education-levels|Levels of education]] compares them.

[[rural-education|Rural education]] is a setting that cuts across these levels, with its own access, staffing, and community constraints. Domain-adjacent concepts that cut across levels include [[universal-design-for-learning|universal design for learning]], [[neurodiversity|neurodiversity]], [[multilingual-learning|multilingual learning]], and [[social-emotional-learning|social-emotional learning]].

## The same tool, opposite design choices

Level is the variable that most cleanly reverses a design recommendation. Secondary evidence puts the teacher between student and tool: across 33 studies, gains came where students compared output, and faded where the tool produced the work ([[perez-montesdeoca-genai-secondary-systematic-review-2026|Pérez-Montesdeoca et al. (2026)]]).

Graduate evidence points the other way, toward partnership with an accountable human. Readiness facilitators reached research [[self-efficacy|self-efficacy]] through supervisor support (β = 0.201 indirect), not through tool use ([[luo-ai-readiness-graduate-research-self-efficacy-2026|Luo et al. (2026)]]). A doctoral review reaches the same design conclusion from ethics: legitimacy turns on the task rather than the tool, disclosure is proportional to intellectual significance, and governance is reviewed at milestones ([[guanilo-pareja-genai-doctoral-supervision-2026|Guanilo Pareja et al. (2026)]]).

What does not change is that a human holds the judgment. Students in a graduate seminar accepted AI output only after a knowledgeable gatekeeper checked it, which Chen reads as delegated rather than surrendered agency ([[chen-genai-self-directed-learning-graduate-seminar-2026|Chen (2026)]]). Frequency is the wrong cross-tier metric: it predicted graduate competence at β = 0.030 once ethics and self-regulation entered the model ([[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova et al. (2026)]]).

## Assessment and measurement

AI transforms both how we assess learners and how we evaluate AI systems themselves:

- **Assessment and feedback:** [[assessment|assessment]], [[formative-assessment|formative assessment]], [[summative-assessment|summative assessment]], [[authentic-assessment|authentic assessment]], [[eportfolio|e-portfolio]], [[feedback|feedback]] and [[feedback-literacy|feedback literacy]], [[ai-feedback-quality|AI feedback quality]], [[peer-assessment|peer assessment]], [[oral-assessment|oral assessment]], [[automated-assessment|automated assessment]], [[automated-essay-scoring|automated essay scoring]], and [[automated-question-generation|automated question generation]], and [[rubrics|rubrics]]. Rubrics are the instrument that carries the criteria: the stated dimensions and level descriptors that make a reading of a piece of work reproducible, and the specification a model reads when it marks. Because a model can now produce plausible finished work on demand, the field's attention turns to the capability that remains the learner's own: [[evaluative-judgment|evaluative judgment]], the capacity to appraise the quality of one's own work, peers' work, and AI output against reasoned criteria. It is the construct several feedback and authentic-assessment studies converge on: the hybrid feedback condition outperforming direct AI feedback in a multisite experiment, the sustainability gap in AI formative feedback, and the practical move of assessing the decisions students make rather than only the artifact. It is also a core reason AI-era redesign shifts from [[ai-detection|detection]] toward tasks whose integrity survives inspection. [[group-work|Group work]] is likewise assessed along both process and product, where teams must negotiate whose and what kind of AI engagement counts as acceptable.
- **Measurement and validity:** [[assessment-validity|assessment validity]], [[psychometrically-aware-ai|psychometrically aware AI]], [[educational-measurement|educational measurement]], [[item-response-theory|item response theory]], [[self-report-measures|self-report measures]] (the instrument behind a large share of this evidence, and a recurring limitation), [[ai-detection|AI detection]], [[remote-proctoring|remote proctoring]], and [[academic-integrity|academic integrity]].

## Research methods and evaluation

How we know whether AI works is its own strand, and the field treats it as one:

- **Research methods:** [[research-methods-aied|research methods in AIED]] as the umbrella, with [[qualitative-research|qualitative]], [[quantitative-research|quantitative]], [[mixed-methods-research|mixed-methods]], [[design-based-research|design-based]], [[usability-research|usability]] and [[longitudinal-research|longitudinal]] approaches, plus [[rct|randomized controlled trials]], [[meta-analysis-systematic-review|meta-analysis and systematic review]], and [[network-analysis|network analysis]], plus [[discourse-analysis|discourse analysis]].

The field's own research work is now a subject in its own right. [[ai-assisted-educational-research|AI-Assisted Educational Research]] covers AI used as an instrument for literature search, screening, qualitative coding, analysis, and writing, including practitioner research such as the scholarship of teaching and learning. It stays distinct from the designs used to study what AI does to learners.

- **Evaluation of AI systems:** [[ai-ed-evaluation|AI ed evaluation]] and [[benchmark|benchmarks]] for judging a system's capability, with [[learning-gains|learning gains]] as the outcome that matters, and the [[limitations-in-aied-research|cross-cutting limitations]] of this evidence and [[interpreting-and-applying-aied-research|how to read a single study]] as the cautionary counterweight.

## People

AI in education changes the roles of every stakeholder. The [[stakeholders|Stakeholders in AI education]] page is the umbrella covering all of them:

- **Learners:** [[student-experience|student experience]], [[career-development-and-readiness|career development and readiness]], and [[anxiety-and-stress|AI anxiety and stress]] shape how students encounter AI.
- **Families and communities:** [[parents-and-families|parents and families]] are the audience schools address most often about AI and the one with the least research behind the guidance, so their concerns belong in the stakeholder picture rather than outside it.
- **Instructors and teaching frameworks:** [[teacher-ai-competency|teacher AI competency]], [[tpack|technological pedagogical content knowledge (TPACK)]], [[samr-model|SAMR]], and [[educational-development|educational development]] address educator preparation and support.
- **Builders:** [[educational-technology-developers|educational technology developers]] — the product designers, software developers, learning engineers and analytics designers who turn a model capability into something an institution can procure. They are a distinct audience from the practitioners and administrators above, and they sit outside the institutions that adopt their tools, which is why defaults, co-design and post-funding maintenance are pedagogical questions rather than commercial ones.

## Institutions and policy

The institutional layer is where AI decisions are actually made and defended. It covers [[administrator|administrators]] and institutional leaders, [[educational-policy-ai|educational AI policy]], [[governance|AI governance]], [[change-management|change management]] as the work of making an adoption stick, [[regulation|AI regulation]], and the procurement and platform questions that follow from [[technology-acceptance-model|technology adoption]], [[open-source|open source]], and [[edtech-platform|edtech platforms]], alongside [[lifelong-learning|professional and lifelong learning]] and [[professional-training|professional training]].

## Equity, ethics, and responsible use

Fairness, access, and responsibility are central to AI in education:

- **Equity and access:** [[equity-in-ai-education|Equity]], [[differential-effects-across-learner-groups|differential effects across learner groups]] (the question of who a finding holds for), [[digital-divide|digital divide]], [[bias-mitigation|bias mitigation]], [[culturally-relevant-pedagogy|culturally relevant pedagogy]], [[multilingual-learning|multilingual learning]], [[inclusive-learning|inclusive learning]], [[accessibility|accessibility]], [[assistive-technology|assistive technology]], [[neurodiversity|neurodiversity]], [[universal-design-for-learning|universal design for learning]], and [[global-south|Global South]] studies. [[rural-education|Rural education]] is a related setting.
- **Ethics and responsibility:** [[ethics|AI ethics]], [[ai-misuse-learning-harm|AI misuse and learning harm]], [[legal-issues-and-risks|legal issues and risks]], [[ai-use-disclosure|AI use disclosure]], [[guardrails|guardrails]], [[privacy|privacy]], [[hallucination-risk|hallucination risk]], [[ai-sycophancy|AI sycophancy]], [[trust|trust]], [[trust-calibration|trust calibration]], [[automation-bias|automation bias]], [[reducing-ai-misuse|reducing AI misuse]], [[framing-ai-use-for-students|how AI use is framed for students]], [[pedagogical-safety|pedagogical safety]], [[sustainability|sustainability]], and [[cognitive-offloading|cognitive offloading]].

A [[meta-analysis-systematic-review|systematic review]] of the field's ethics literature ([[agarwal-ethical-values-norms-aied-2026|Agarwal et al. 2026]], 25 articles) consolidates AIED ethics into six main ethical values — non-discrimination, data stewardship, human oversight, goodwill, explicability, and educational aptness — and maps the ethical norms onto a stakeholder-by-value matrix. It finds end users largely passive in the ethical literature (student voices essentially absent) and calls for integrating ethics into AIED design and a greater focus on the educational (pedagogical) dimension of AIED ethics.

## Emergent and cross-cutting themes

Several themes cut across the field:

- **Trust and critical use:** [[trust|trust]], [[trust-calibration|trust calibration]], [[ai-sycophancy|AI sycophancy]], [[critical-thinking|critical thinking]], [[cognitive-offloading|cognitive offloading]], [[critical-pedagogy|critical pedagogy]], and [[reducing-ai-misuse|reducing AI misuse]] (see also [[framing-ai-use-for-students|how AI use is framed for students]]). How learners and teachers decide to adopt and rely on AI is modeled by [[technology-acceptance-model|technology acceptance]] research, while [[global-south|Global South]] studies foreground equity and cultural context in adoption. Empirically, how AI explains itself shapes this trust: [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor et al. (2025)]] showed that [[explainable-ai|explainable AI]] builds teachers' trust in AI recommendations through understandability, with domain-driven (curricular-language) explanations trusted and accepted more than data-driven feature-importance output.

- **Intention, belief and belonging:** whether students act on what they say they value is modeled by [[theory-of-planned-behavior|the theory of planned behavior]], which separates attitude, social expectation and felt control; whether they persist through difficulty turns on [[mindset|mindset]], and whether they stay in the discipline on [[belonging|belonging]]. All three are used more often to explain behavior after the fact than to design for it.
- **How AI is imagined:** [[metaphors-and-analogies|metaphors and analogies]] shape what educators and students expect from AI and can serve as a teaching method for [[ai-literacy|AI literacy]], as [[roe-perkins-furze-metaphors-critical-ai-literacy-2025|Roe, Perkins, and Furze (2025)]] show.
- **The evolution of the field:** the trajectory runs from early [[intelligent-tutoring|intelligent tutoring systems]] and [[knowledge-tracing|knowledge tracing]] to LLM-driven [[intelligent-tutoring|tutoring]], [[pedagogical-agent|agents]], and [[agentic-ai|agentic AI]]. That shift ran from tool-centric studies to sociotechnical frameworks ([[design-thinking|design thinking]], [[curriculum-design|curriculum design]], [[institutional-change-framework-ai|institutional change]]), and from hand-authored systems to user-driven workflows in which a learner or [[teacher-role|non-programmer]] specifies behavior in natural language ([[vibe-coding|vibe coding]]). [[rismanchian-ai-education-four-decades-aixed-2026|Rismanchian & Doroudi]] formalize this trajectory with their AI×Ed framework, tracing papers across four decades of proceedings to show that the field moved from a diverse mix, including substantial research treating AI as an analogy to human intelligence and learning, toward a near-exclusive focus on applied, data-driven, researcher-facing uses. The rise of [[llm|LLMs]] now appears to partly reverse that turn: three of the four "AI-as-analogy" papers at AIED 2024 were LLM-based.
- **Classroom AI is a workflow ecology, not only a chatbot.** A scoping review by [[ohaka-non-llm-ai-classroom-workflows-scoping-2026|Ohaka et al. (2026)]] mapped 27 documents on non-LLM tools across planning, instruction, feedback, assessment and monitoring; measured outcome evidence concentrated in intelligent tutoring, and no tool-specific study addressed the before-class stage.

- **Productivity and workload:** AI may speed drafting, feedback, and analysis while shifting effort into verification, coordination, and rework. The cross-role evidence separates task speed from total workload and learning: see [[productivity-and-workload|productivity and workload]].
- **Emotion, anxiety, and career futures:** AI induces and shapes emotional responses — [[anxiety-and-stress|AI anxiety and stress]] spanning proctoring surveillance, integrity fears, and career displacement — while [[career-development-and-readiness|career development and readiness]] addresses how education prepares learners for an AI-disrupted labor market (see also [[well-being|well-being]]).

## Field maturity

The field is in rapid evolution — from early intelligent tutoring systems to LLM-driven tutoring and agentic AI; from detection-focused academic-integrity tools to assessment redesign; from tool-centric studies to sociotechnical and equity-focused frameworks. The evidence base increasingly emphasizes rigorous [[research-methods-aied|research methods]], [[ai-ed-evaluation|evaluation]], [[rct|experimental designs]], and long-term outcomes.

## Connections

AI in education connects to every other concept in the field, since each of them describes a part of it. It is a useful starting point for navigating the full set of concepts.

## Implications for Practice

- Curriculum designers can sequence AI use by level, keeping the teacher between secondary students and the tool while giving graduate learners an accountable human partner and supervisor support.
- Instructors can design tasks in which students compare AI output with their own reasoning, since gains fade where the tool produces the work instead.
- Administrators can judge a tool by whether it moves persistence and completion rather than task completion alone, and ask which program and level a finding describes.
- Policymakers can require evidence from the relevant discipline and level before scaling a tool, because findings from one strand do not transfer across levels or subjects.
- Faculty developers can build teachers' capacity to explain AI recommendations in curricular language, since domain-driven explanations earn more trust than feature-importance output.
- Teacher educators can pair hands-on critical use with instruction about AI, since the two dimensions of the field enrich each other.

## Common Misconceptions

**"AI in education is one field with one evidence base."** It is an umbrella over distinct strands — disciplines, levels, assessment, research methods, institutions, equity — that differ in their methods, their outcome measures and their maturity. A finding from one strand does not transfer to another, which is why the strands are kept separate rather than merged into a single literature.

**"A tool that improves course outcomes improves student success."** The institutional strand shows the opposite pattern: in [[student-support-and-success|student support and success]], AI **reliably moves task completion but not persistence or graduation**. An intervention can win every in-course measure and leave the completion outcome flat.

**"Technology performance is evidence about learning."** The field sits at the intersection of instructional technology and the [[learning-sciences|learning sciences]], and the distinction between the two is exactly this: whether a learner changed, rather than only whether a tool performed. A demonstration is a claim about the tool.

**"Because AI is general-purpose, a finding anywhere applies everywhere."** Generality of the technology does not create generality of the evidence. The discipline, level and context strands exist because the same tool behaves differently across them, and an unchanged finding carried across a boundary is an extrapolation.

**"The field's maturity can be read off its publication volume."** Volume and maturity diverge; the research-methods strand documents recurring design weaknesses that volume does not fix, and frameworks multiply faster than they are tested.
