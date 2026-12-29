---
title: Sustainability
created: "2026-08-28T14:40:00-04:00"
updated: "2026-12-29T08:15:04-05:00"
connected_podcasts: [learnification-trap]
connected_videos: [critiques-of-ai-in-education]
connected_resources: [learn-with-ai]
type: concept
foundations: [ai-education]
technology: [generative-ai]
ethics: [ethics, sustainability]
discipline: [teacher education]
level: [higher ed, k 12]
confidence: high
institutions: [educational-policy-ai, governance]
reviewed_by: [editor]
connected_concepts: [ethics, governance, ai-education, higher-ed, k-12, teacher-education, teacher-role, learning-design, engineering-education, critical-thinking, cognitive-offloading, agency, open-source, critiques-of-ai-in-education]
connected_articles: [lim-ai-wearables-environmental-empathy-2024, gillette-partnership-ethics-genai-higher-education-2026, daniel-ai-sustainability-scoping-review-2026, alsuhaymi-sustainable-education-ai-digitalization-2026, liu-ai-sustainable-engineering-education-2026, riandi-teacher-ai-green-energy-education-2026, talebzadeh-ai-green-education-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, llm-environmental-impact-student-usage-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, komodromos-generative-ai-pedagogical-sustainability-2026, de-koning-greening-genai-higher-education-2026, alqurni-sustainable-adoption-artificial-intelligence-metaverse-2026, pinzon-salazar-integrating-gamification-artificial-intelligence-sustainability-2026, dewa-thinking-acting-rationally-hcai-sustainability-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-29"
    agent: hermes-agent
---
> **Sustainability** — the intersection of two concerns: how AI can be used *for* sustainability outcomes in education (AI for sustainability, including Education for Sustainable Development and green education), and how to make AI itself *sustainable* (sustainable AI, reducing the environmental, ethical, and social footprint of AI systems in education). As both users and developers of AI, educational institutions must advance environmental and social goals while ensuring responsible, ethical AI use.

## Questions to Consider

- The field separates two pathways: 'AI for sustainability' and 'sustainable AI.' Can you think of a way an AI tool could advance one goal while undermining the other?
- Training and running [[llm|large language models]] carries a real carbon and water footprint. When an institution promotes sustainability as a value while deploying energy-intensive AI, what tensions arise — and who should weigh them?
- Before you read on, how would you define 'sustainable education'? It is treated as a value-based, human-centered project distinct from using education as an instrument for sustainability — how do those differ?
- If education is expected to build [[learners|learners]]' 'sustainability consciousness,' what role might AI play in that — and could AI integration in the curriculum teach sustainability while its own footprint quietly contradicts the lesson?
- What would it mean for an educational institution to be genuinely sustainable in its AI use, and which of its decisions (procurement, deployment, teaching) do you think matter most?

## Introduction

Sustainability in AIED spans three overlapping framings: **sustainable education** (a value-based, human-centered educational project), **sustainability in education** (using education as an instrument for sustainability), and **education for sustainable development** (ESD, the global policy agenda, especially [[k-12|Sustainable Development Goal 4]]). AI intersects each of these differently — and the field distinguishes two core pathways: **AI for sustainability** (AI as a tool to achieve sustainability outcomes) and **sustainable AI** (reducing AI's own environmental and ethical footprint).

The environmental pathway has a documented gap: [[gillette-partnership-ethics-genai-higher-education-2026|Gillette et al. (2026)]] report that [[generative-ai|genAI]]'s environmental consequences were not discussed in the university's [[educational-policy-ai|policy documents]] at the study site, and argue that institutional guidance omitting them fails to address the concerns teachers and students hold.

De Koning and Nederhand (2026) argue that the environmental impact of generative AI is largely absent from higher education policy, and that user behavior—choosing whether and how often to prompt—is an underused lever alongside efficiency improvements in hardware and software ([[de-koning-greening-genai-higher-education-2026|De Koning & Nederhand, 2026]]).

## The two-part taxonomy

The scoping review by [[daniel-ai-sustainability-scoping-review-2026|Daniel et al. (2026)]] organizes the field into two interconnected yet distinct pathways:

- **AI for sustainability** — using AI to advance sustainability outcomes. In education this includes AI for energy management, climate monitoring, green campus programs, and AI-integrated curricula that build learners' sustainability consciousness (e.g. the AI-SEE framework for sustainable [[engineering-education|engineering education]]). It is grounded in the global agenda of Education for Sustainable Development.
- **Sustainable AI** — reducing the direct environmental and ethical impacts of AI itself. This covers the carbon and water footprint of large language models, energy-efficient and on-premise deployment, and the ethical and governance frameworks needed to ensure AI's use in education is itself responsible and sustainable.

## Using AI for sustainability in education

A growing body of work treats AI as a tool *for* [[environmental-education|sustainability education]] and outcomes:

- **AI-integrated curricula that build sustainability consciousness.** [[liu-ai-sustainable-engineering-education-2026|Liu et al. (2026)]] propose the AI-SEE framework (intelligence-driven, green-empowered, responsibility-leading, practice-integrated), which integrates AI across the [[curriculum-design|curriculum]] as a cognitive [[scaffolding|scaffold]] and resource for system-level sustainability analysis. In a 144-student engineering case, it enhanced sustainability consciousness and produced behavioral [[student-engagement|engagement]] across personal, academic, professional, and social levels, with social diffusion beyond the classroom.
- **AI in green and sustainable education.** [[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]] found AI-assisted [[learning-design|instructional design]] under Sustainable Development Pedagogy constraints improved teacher workflows and [[pedagogy|pedagogical]] design. [[riandi-teacher-ai-green-energy-education-2026|Riandi et al. (2026)]] found that teachers' practical use of AI in science/green energy and their involvement in developing ESD-aligned materials — more than abstract AI knowledge or attitudes — predicted their capacity to integrate AI into [[k-12|green energy education]].
- **Sustainability as a value-based project.** [[alsuhaymi-sustainable-education-ai-digitalization-2026|Alsuhami & Atallah (2026)]] argue AI's contribution to sustainable education is conditional and governance-mediated: it supports sustainability only when adoption is subordinated to explicit educational values and human-centered purposes, rather than to technologization and commodification. This ties sustainability to [[ethics|ethics]] and [[critical-pedagogy|critical pedagogy]].

Evidence for the affective route is thinner than the framing. In a small demonstration, generative-filled images of a polluted landscape produced about twice the electrodermal arousal of a real photograph, while [[empathy|empathy]] and stewardship went unmeasured ([[lim-ai-wearables-environmental-empathy-2024|Lim et al., 2024]]).

## Making AI itself sustainable

Durable AI adoption may depend more on social conditions than environmental efficiency. [[alqurni-sustainable-adoption-artificial-intelligence-metaverse-2026|Alqurni (2026)]] modeled ten constructs combining AI and Metaverse use in higher education with environmental, social and governance concerns, surveying university students in Saudi Arabia and estimating partial least squares. Inclusive access and faculty readiness raised student acceptance, which mediated links to sustainable adoption; environmental efficiency had a modest direct association, while ethical use showed none. The model is cross-sectional and self-reported, so durability is inferred rather than observed.

The second pathway concerns AI's own footprint in educational settings:

- **Environmental impact of large models.** [[llm-environmental-impact-student-usage-2026|studies of LLM use]] document the carbon and water footprint of large language models, which is significant given high adoption among university students. This is the direct environmental dimension of sustainable AI.
- **Energy-efficient and on-premise deployment.** [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al. (2026)]] demonstrate that AI knowledge-base assistants can run on consumer-grade hardware with [[open-education|open educational resources]], reducing the environmental and cost footprint of AI in education — a concrete sustainable-AI design pattern.
- **Ethical and governance frameworks.** Sustainable AI is not only environmental: it requires [[governance|governance]] and [[ethics|ethics]] frameworks ensuring transparency, accountability, [[human-in-the-loop-ai|human oversight]], and [[equity-in-ai-education|equitable]] access, as [[daniel-ai-sustainability-scoping-review-2026|Daniel et al. (2026)]] note is often lacking in current university applications.

## Sustainable learning as a pedagogical goal

Gamification and AI in sustainability education need a theory of purpose, not only points. [[pinzon-salazar-integrating-gamification-artificial-intelligence-sustainability-2026|Pinzón-Salazar et al. (2026)]] present a conceptual analysis synthesizing household energy apps to corporate simulations and propose a framework with education as the transformative core where gamification, AI and sustainability meet. They distinguish instrumental gamification, aiming at compliance through rewards, from transformative gamification, aiming at critical consciousness and intrinsic commitment. Evidence rests on short, self-reported, pre-post designs, and the illustrative course case is descriptive. The framework is untested against outcome data.

A related strand frames sustainability not only as an environmental or institutional concern but as a property of learning itself. The wider argument that this reframing serves particular interests is gathered under [[critiques-of-ai-in-education|Critiques of AI in Education]]. [[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu et al. (2026)]] argue AI-assisted learning risks cognitive outsourcing and detachment from authentic contexts, proposing frameworks (E3-HOT) for **sustainable learning** — learning that persists, transfers, and remains connected to real problems rather than being short-circuited by [[cognitive-offloading|cognitive offloading]]. This connects sustainability to [[agency|agency]] and [[critical-thinking|critical thinking]].

A preprint proposes a related model for keeping AI use sustainable in higher education. Dewa (2026) describes HCAI-RTA, which links AI literacy and critical thinking to responsible AI use and sustainable outcomes, and reports three learner clusters in a public Kaggle dataset ([[dewa-thinking-acting-rationally-hcai-sustainability-2026|Dewa, 2026]]). The preprint is not peer-reviewed and reports no SEM path estimates, so its clusters and framework are hypotheses for local testing rather than evidence that literacy or governance produces sustainability.

- **A gatekeeping account.** [[komodromos-generative-ai-pedagogical-sustainability-2026|Komodromos (2026)]] defines pedagogical sustainability as durable learning value produced under economic, social, environmental and institutional conditions that can be maintained, then makes that value a non-compensable gate rather than one pillar among five.

## Connections to other concepts

Sustainability and AI in education sits at the intersection of [[ethics|ethics]], [[governance|governance]], [[ai-education|AI education]], and the environmental/energy sciences. It draws on [[teacher-education|teacher education]] and [[teacher-role|teacher role]] for capacity-building, on [[learning-design|learning design]] for pedagogy, and connects [[cognitive-offloading|cognitive offloading]] and [[critical-thinking|critical thinking]] through the "sustainable learning" lens. Because both pathways are cross-cutting, sustainability is a foundational theme that appears across [[higher-ed|higher education]], K-12, and professional contexts.

## Implications for Practice

Administrators can require carbon and water figures in the AI policy and in every procurement request, since guidance that omits them leaves a tension students and staff already see unaddressed.

Teacher educators can build a workshop around making a sustainability teaching resource with AI rather than around AI concepts. Teachers' grasp of the technology mattered less for green-energy teaching than their practical involvement in producing aligned materials.

Faculty developers can add a screening step to any AI-assisted curriculum design, checking whether generated tasks widen sustainability thinking or recycle the textbook's usual examples. A model inherits the priorities of its source material unless a reviewer intervenes.

Instructors can give classes a task that uses AI on a campus or systems problem and requires students to check its output against real constraints, so the tool serves the sustainability content rather than becoming the lesson.

Administrators can choose a local deployment on ordinary machines with openly licensed material for routine assistants. The same arrangement lowers energy and spend together and keeps student data on site.

## Common Misconceptions

- **"Abstract AI knowledge predicts teachers' capacity to teach sustainability."** [[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]] found that teachers' **practical use of AI** in science and green-energy contexts and their **involvement in developing ESD-aligned materials** — **more than abstract AI knowledge or attitudes** — predicted their capacity. Knowing about AI and being able to build with it diverged, and the practical route predicted more.
- **"AI-assisted instructional design under a sustainability pedagogy produces sustainability pedagogy."** The same work found that AI-assisted [[learning-design|instructional design]] under Sustainable Development Pedagogy **constrained** design in specific ways rather than expanding it. A model trained on conventional materials reproduces conventional framings unless the design work corrects for it.
- **"Sustainability is a topic, not a cross-cutting theme."** Because both pathways run across levels, sustainability appears in [[higher-ed|higher education]], K-12 and professional contexts — which means it is a foundational theme that has to be addressed inside each discipline rather than taught as a separate subject.
