---
title: Curriculum Design
created: "2026-06-02T10:44:35-04:00"
updated: "2026-12-28T07:31:03-05:00"
type: concept
connected_faqs: [incorporating-ai-literacy, skills-before-delegating-to-ai]
foundations: [ai-literacy, curriculum-design, learning-design, teacher-role]
pedagogy: [scaffolding, prior-knowledge, deskilling]
technology: [generative-ai]
discipline: [stem education]
audience: [instructors, faculty developers]
level: [higher ed]
confidence: high
connected_resources: [intelligent-textbooks, learning-commons]
reviewed_by: [editor]
connected_concepts: [pedagogical-partnerships, business-education, learning-design, ai-literacy, scaffolding, educational-development, teacher-role, higher-ed, k-12, stem-education, cs-education, generative-ai, agentic-ai, metacognition, prompt-engineering, collaborative-learning, pedagogy, recommender-systems-and-learning-paths, prerequisite-skills, cognitive-offloading, prior-knowledge, deskilling]
connected_articles: [ai-assisted-se-curriculum-syllabus-analysis-2026, ai-modeling-problem-generation-platform-2026, ai-particle-physics-education-redesign-2026, ai-video-dual-gatekeeping-2026, ase-26-agentic-software-engineering-curriculum, bursic-ai-residency-education-curriculum-2026, caruana-pre-university-ai-education-slr-2026, computing-assessment-genai-workshop-report-2026, critical-media-literacy-education-2026, curriculum-as-code-instructional-design-2026, finkelstein-principled-ai-education-2025, genai-curriculum-analytics-mapping-higher-ed-2026, hingle-collaborative-ai-literacy-2025, icet-ml-education-trust-2026, ithaka-sr-ai-skills-college-graduates-2026, karaismailoglu-ai-lesson-plans-science-experts-2026, kharbach-k12-ai-literacy-frameworks-scoping-review-2026, learnai-just-in-time-ai-cocreation-university-2026, lee-ai-convergence-curriculum-korean-university-2026, luo-tahir-chatgpt-steam-lesson-planning-2026, mcinnes-salvaging-constructive-alignment-genai-2026, mechanical-engineering-ai-curriculum-2026, niri-steam-ai-literacy-review-2026, refrain-amplify-genai-curriculum-2026, reshaping-cs-education-genai, rewriting-curriculum-genai-pedagogy-2026, rodafinos-llm-curriculum-audit-2026, rook-plumb-genai-curricula-student-insights-2026, the-scaffolded-ai-literacy-sail-framework-results-of-a-delphi-study-for-equitabl, tracing-genai-literacy-interaction-patterns, workforce-readiness-smart-manufacturing-wrl-2026, ying-genai-journalism-assessment-2026, zhou-constructive-alignment-genai-business-2026, polanco-dewitte-curriculum-tailoring-premium-2025, dombrovskis-ed-ai-how-course-development-2026, fudge-teaching-machine-learning-electrical-engineering-2025, valenzuela-ibarra-bottleneck-skills-curricular-design-2026, schweid-governed-generation-grade6-math-2026, pei-auditing-mathematics-curriculum-era-scientific-2026, chen-core-literacies-ai-age-2026, badiuzzaman-human-ai-subject-mapping-higher-education-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-22"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-28"
    agent: hermes-agent

---

> **Curriculum Design** — the process of planning and structuring what is taught across courses, programs, and institutions, including learning objectives, content sequencing, assessment strategies, and skill progression. In the AI era, curriculum design must balance foundational knowledge with emerging AI competencies, determining not just what students learn but how they learn to work with and critically evaluate AI tools.

## Questions to Consider

- Curriculum design asks what students should learn at the program level, while learning design asks how at the course level. When AI reshapes a discipline, which of these two layers do you think should change first?
- As [[generative-ai|generative AI]] automates implementation-level work, some argue curricula must shift toward system design, abstraction, and [[critical-thinking|critical evaluation]]. What do you think students would lose if low-level skills were de-emphasized?
- Curriculum redesign in the AI era is often framed as a balance between tool fluency and foundational knowledge. Where have you seen that balance tip too far in one direction?
- The SAIL framework treats AI literacy as scaffolded across ages and designed to address deeper 'digital divides' beyond access. How is embedding AI literacy across a whole curriculum different from adding a single AI course?
- If every discipline now needs AI competencies embedded within it, who is responsible for the curriculum change — instructors, programs, or institutions — and what do educators need to succeed at it?
- A curriculum is a sequence of skills across years, not just a list of topics. How does that longer view change whether an 'AI literacy unit' actually sticks?

## Introduction

Curriculum design addresses the *what* of education at the program level, complementing [[learning-design|learning design]] which addresses the *how* at the course level. The research explores how AI is reshaping curricula across disciplines — from software engineering to architecture to green education — and how educators are designing curricula that embed AI literacy without sacrificing disciplinary fundamentals.

An architecture for AI-assisted course development records which decisions came from the instructor, which from the model, and what evidence each rested on [[dombrovskis-ed-ai-how-course-development-2026|Dombrovskis]]. Its premise is that provenance, not output quality, is what erodes when a model touches outcomes, materials and assessment in sequence. The paper reports the design and explicitly does not test whether it improves a course.

## Key research themes

A course-by-course audit can trace each curriculum objective back to its source text while comparing it with occupational skill profiles, an approach that reframes AI curriculum review as restricted instrument use rather than autonomous evaluation. [[pei-auditing-mathematics-curriculum-era-scientific-2026|Pei (2026)]] built a generative-AI-assisted audit of a five-course high school mathematics pathway, extracting objectives with parsing and rule-based NLP, mapping them through a frozen ontology with a constrained LLM, and matching them to O*NET data science profiles. The exploratory case argues that traceability addresses hallucination risk. It is one pathway and one benchmark.

**Redesigning curricula for the AI era** is the central challenge. **[[reshaping-cs-education-genai|Lee et al.]]** synthesized findings from international workshops on reshaping undergraduate [[cs-education|CS education]], arguing that as GenAI automates implementation-level programming, curricula must shift toward system design, abstraction, and critical evaluation — while de-emphasizing low-level implementation details. **[[ase-26-agentic-software-engineering-curriculum|Gorsky]]** formalized Agentic Software Engineering as a distinct discipline with a 21-module curriculum focused on the "evolution of intent" and practitioner discipline required to manage [[agentic-ai|AI agents]]. Both connect to [[ai-literacy|AI literacy]] and [[scaffolding|scaffolding]].

Reviewing the change as systemic rather than additive, [[rewriting-curriculum-genai-pedagogy-2026|Sabani et al. (2026)]] triangulate a [[meta-analysis-systematic-review|scoping review]], bibliometric mapping of 209 records, 36 articles, and ten academic-leader interviews into five shifts — including knowledge transmission giving way to capability development and local experimentation to institutional governance.

**Curriculum mapping and analysis** uses AI to understand existing curricula. **[[ai-assisted-se-curriculum-syllabus-analysis-2026|Geng et al.]]** analyzed 23 syllabi from AI-assisted software engineering courses, identifying common themes — [[prompt-engineering|prompt engineering]], code review with AI, [[ethics|ethical considerations]] — and deriving design guidance that emphasizes balancing tool fluency with foundational knowledge. **[[coursegraph-cs-course-comparison-2026|CourseGraph]]** applies computational methods to compare CS course structures across institutions.

**Scope can be a property of the tool's output rather than of the syllabus alone.** [[wu-curriculum-grounded-rag-programming-rct-2026|Wu & Lee, 2026]] measure response dispersion, the share of constructs in an AI response the course has not yet taught, and cut it from 38% to 7% of presented constructs by constraining retrieval and prompting to course materials. Curriculum design therefore includes setting the boundary an assistant is held to, not only the sequence students follow.

Weighting changes what a curriculum analysis reports: [[genai-curriculum-analytics-mapping-higher-ed-2026|Jayalath et al. (2026)]] had GPT-o3-mini distribute 100% across seven enterprise skills for each of 48 assessments, reaching a Krippendorff's alpha of 0.81 against expert weights, but agreement turned negative for skills the descriptions never state explicitly (-0.19).

An audit can be a stage of its own rather than the front half of a redesign. [[rodafinos-llm-curriculum-audit-2026|Rodafinos (2026)]] sequences program review as four audit prompts that fit inside one meeting — a curriculum health check, a mission-fit test, a course-by-competency map and an outcome-tagging pass — then competency mapping from job postings and disciplinary standards, with revision held as an optional third stage. No competency becomes a core priority without at least two supporting signals, which keeps a labor-market scan from setting the curriculum. The governance layer is what makes the separation work: a Curriculum Evidence Pack held constant across runs, a prompt log recording version, operator and model, repeat-run checks, and a decision log linked to the approving body, so an [[llm|LLM]] output enters committee deliberation as a time-stamped artifact rather than a finding.

[[chen-genai-competence-framework-engineering-curriculum-2025|Chen et al. (2025)]] propose the amendment level as the unit of curriculum change: after a program review, every existing module is sorted into high, medium, or low amendment, which fixes whether staff rewrite content, add generative-AI applications to technical content, or leave content alone and redesign only the [[assessment|assessment]]. That classification is what turns a competence statement into a work plan and a cost estimate, and it makes the low-amendment module the modal case rather than an exception. It is a proposal; no program has run it, and the paper reports no outcome.

**Modular structure outlasts current content.** A pattern recurs where the field moves faster than the review cycle: a stable core of [[ai-literacy|AI literacy]], critical appraisal, bias detection and [[ethics|ethics]], with specialty and locally available tool content attached as modules and revisited every six to twelve months ([[bursic-ai-residency-education-curriculum-2026|Bursic et al. (2026)]]). [[graduate-education|Postgraduate]] [[medical-education|medical education]] is the stated case, but the principle generalizes: the program commits to competencies that survive tool turnover and schedules the tool-specific layer for replacement.

**Ethics content needs a coping framework, not just awareness.** Among 584 [[undergraduate-education|undergraduates]] with no AI curriculum, competence raised ethical awareness (β = 0.644), which raised [[anxiety-and-stress|anxiety]] (β = 0.439); naming problems without teaching how they are governed makes awareness the stressor ([[mu-ai-competence-ethical-awareness-anxiety-2026|Mu et al. (2026)]]).

**AI literacy integration** embeds AI competencies across disciplines. **[[the-scaffolded-ai-literacy-sail-framework-results-of-a-delphi-study-for-equitabl|SAIL]]** provides a scaffolded AI literacy framework applicable across all ages and educational stages, addressing second- and third-level [[digital-divide|digital divides]]. **[[tracing-genai-literacy-interaction-patterns|Chen et al. (2026)]]** examines how AI literacy develops through interaction patterns. **[[hingle-collaborative-ai-literacy-2025|Hingle et al., 2025]]** explores collaborative approaches to [[ai-literacy-development|AI literacy curriculum development]], connecting to [[collaborative-learning|collaborative learning]].

LearnAI shows what an embedded version looks like: a wide-exposure layer of short presentations inside 18 existing courses across five disciplines (293 students), paired with opt-in one-to-one co-creation sessions run by trained undergraduate peer tutors, so mixed-ability [[learners|learners]] meet AI tasks at their own level ([[learnai-just-in-time-ai-cocreation-university-2026|Qu et al. (2026)]]).

Integration in practice lags the frameworks. [[critical-media-literacy-education-2026|Santos-Albardía et al. (2025)]] found only 13.8% of surveyed education and journalism students said their coursework addressed critical media analysis, against 97.8% who rated it important, and their expert interviews traced the gap to [[teacher-education|teacher training]] that prioritizes technical and instructional skills over [[information-and-media-literacy|media education]].

A PRISMA review of 39 STEAM studies (2016–2025) found a parallel imbalance in AI-literacy elements: implementations developed technical literacies — fundamental AI concepts, [[computational-thinking|computational thinking]], [[statistics-and-data-science-education|data literacy]] — while underdeveloping ethical awareness, creative imagination, and creating, managing and designing with AI, so auditing each unit against them is the practical response ([[niri-steam-ai-literacy-review-2026|Niri et al., 2026]]).

[[student-experience|Student voice]] is another design input: 84% of 166 final-year business students wanted GenAI taught in their units and 85% saw it as essential for employability, while only 7% had learned about it from their university ([[rook-plumb-genai-curricula-student-insights-2026|Rook & Plumb (2026)]]).

A 42-study review of pre-university [[ai-education|AI education]] finds curricula moving from technical content toward competency-based models built on frameworks such as AI4K12 and the Five Big Ideas in AI, with [[ai-literacy|AI literacy]] treated as a cross-curricular competency while standardized instruments for assessing it remain absent ([[caruana-pre-university-ai-education-slr-2026|Caruana et al. (2026)]]).

Chen, Deng, and Chen (2026) propose a curriculum framework for ages 6 to 13 that makes the learning goal itself the unit of redesign. Five core literacies are each defined by a recurring question and a standard of evidence, and they are crossed with three cognitive processes and four age bands. A goal must name the intellectual work pupils do themselves, the knowledge and evidence it depends on, and the support available. Support that supplies the work rather than access to it cannot count as evidence of the goal. The paper is a conceptual synthesis, but it gives program designers an audit question for AI-era objectives ([[chen-core-literacies-ai-age-2026|Chen et al., 2026]]).

Instructors and employers agreed on the importance of only one of 26 AI skills — setting realistic expectations for AI-augmented work — and just three of the 26 were taught by half or more instructors, the report's evidence of an AI skills gap between higher education and employers ([[ithaka-sr-ai-skills-college-graduates-2026|Fried (2026)]]).

K-12 ML activity design stays at the surface: a review behind the ICE-T framework found that invisible use, button interaction, and model deployment account for almost 60% of coded supervised-learning activities, open-ended creation appeared only twice, and technical and societal perspectives co-occurred in only about 3% of activities ([[icet-ml-education-trust-2026|Haritz et al., 2026]]).

**[[discipline-specific-aied|Domain-specific]] curriculum innovation** applies curriculum design to specific fields. **[[genai-architecture-education|Kapsalis (2026)]]** explores how generative AI reshapes architectural design [[pedagogy|pedagogy]]. **[[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]]** examines AI integration in green education curricula. **[[connected-ai-lesson-planning-vietnam|Doan Viet et al. (2026)]]** and **[[llm-cultural-relevance-k12|Wang et al. (2025)]]** address [[culturally-relevant-pedagogy|culturally responsive curriculum design]].

**Embed AI inside the discipline rather than beside it.** A three-tier (introductory, application, advanced) AI curriculum folded [[machine-learning|machine learning]] into existing thermal-engineering topics across a 39.1-hour course rather than adding computer-science electives, avoiding extra load on mechanical-engineering students and releasing its syllabus, data and code openly ([[mechanical-engineering-ai-curriculum-2026|Li et al. (2026)]]).

A journalism case shows the values-first variant: a triadic values–processes–competencies scaffold moved students from human-only reporting to AI-integrated work, yet 8 of 9 (89%) reported confidence in ethical decisions while survey items on authorship and bias suggested only superficial understanding ([[ying-genai-journalism-assessment-2026|Ngu and Weller (2026)]]).

**[[governance|Institutional]] frameworks** address curriculum change at scale. **[[finkelstein-principled-ai-education-2025|Finkelstein (2025)]]** and **[[finkelstein-principled-ai-education-2025|Finkelstein (2025)]]** provide principles for integrating AI across educational programs. **[[ai-adoption-training-public-sector|Santana (2026)]]** examines barriers to AI curriculum adoption in public sector education.

**Sequencing AI across the program.** [[refrain-amplify-genai-curriculum-2026|Torres-Sahli et al.]] propose a "refrain, then amplify" framework that sequences generative AI at the program level: withhold a generative tool while a capacity is forming, then restore it to amplify that capacity once the student can direct it and judge its returns. Governed by a forming-versus-offloading criterion (whether a stretch of work builds a capacity or merely passes it through the tool), the framework links curriculum design to [[cognitive-offloading|cognitive offloading]], [[self-regulated-learning|self-regulated learning]], and [[academic-integrity|academic integrity]], with hard-to-fake checkpoints at each refrain-to-amplify hinge.

Which [[prerequisite-skills|prerequisite skills]] can a student skip practicing even if they check every AI answer? [[valenzuela-ibarra-bottleneck-skills-curricular-design-2026|Valenzuela-Ibarra (2026)]] identified 27 such operations among 124 examined across five first-semester courses. Nine of 77 skills combined operations that needed protection with others that could be delegated. An instructor can therefore set different expectations for different steps in the same assignment.

The lever for the highest stages is not more coursework: across 89 sponsored capstone projects, advancement from [[career-development-and-readiness|Workforce Readiness]] Level 6 to 7 was gated by industry-embedded experience — co-ops and Manufacturing Extension Partnership projects — so degrees need work-integrated learning rather than another technical elective ([[workforce-readiness-smart-manufacturing-wrl-2026|Smith et al. (2026)]]).

A curriculum-level consequence of model capability is that AI-resistant design expires. Computing educators described calibrating assignments against what the models could not yet do and watching the calibration lapse — one cybersecurity instructor's problems required genuine [[problem-solving|problem solving]] seven or eight months earlier and were then simply solved — with a facilitator estimating a shelf life of about one semester. The workshop's structural finding is that nearly every adaptation was made by an individual instructor within a single course, without the institutional coordination a durable curricular response would require ([[computing-assessment-genai-workshop-report-2026|Akbar et al., 2026]]).

**Whole-course alignment when generative AI is permitted.** A 2026 redesign of an introductory nuclear and particle [[physics-education|physics]] course ([[ai-particle-physics-education-redesign-2026|Mikhasenko et al.]]) integrated three activity types with distinct roles — lectures for concepts and notation, tutorials for standard analytic practice, and homework as an exploratory "research-shaped" component of unusually difficult, multi-method problems. The reported friction (an undeclared programming prerequisite, insufficient time to understand rather than merely obtain answers, and misalignment among lectures, tutorials, homework and [[summative-assessment|examination]]) illustrates that permitting generative AI forces curriculum alignment work across the whole course rather than a change to one assignment type. Their recommended structure keeps the AI-permitted exploratory work as bonus-bearing advanced tasks while the unaided written exam determines the grade.

**When a prerequisite arrives late, the course must supply it.** A redesign of Computing for Electrical Engineers at East Texas A&M ([[fudge-teaching-machine-learning-electrical-engineering-2025|Fudge et al. (2025)]]) places the course before Linear Algebra and Engineering Probability, so it teaches matrix math itself instead of assuming prior coverage. Computational skills are mapped for introduction and reuse across Intro to Engineering and Technology, Computing, Digital Circuits, and Applied ML rather than owned by one course. This is a design case, not a controlled test, but it shows what program-level sequencing looks like when the timetable and prerequisites cannot be aligned.

**Curriculum integration is the treatment, not the packaging.** A pre-registered Flemish [[rct|trial]] randomized 2,440 [[secondary-education|secondary]] students within classrooms to traditional instruction, a general-purpose [[conversational-ai|chatbot]], or a chatbot built for the financial-literacy module on the same model backbone. The generic tool matched traditional instruction (−0.004 SD), while the tailored tool raised immediate learning by 0.126 SD. It did so by lifting module completion 13.2 percentage points, where the generic tool moved nothing ([[polanco-dewitte-curriculum-tailoring-premium-2025|Polanco-Jiménez & De Witte, 2025]]). For curriculum designers the result reframes the build-versus-buy question: the return came from aligning exercises, [[feedback|feedback]] and scope to the taught sequence, not from the base model. The same study makes completion a curriculum-design outcome to watch, because most of the sample never finished the module and the learning estimate rests on how those missing scores are treated.

**Depth of alignment, not frequency of use, separates integration patterns.** Across 17 business-module cases, six embedded GenAI systematically across teaching, learning and assessment (constructive), nine did so inconsistently (blended) and two sporadically (ad hoc); the constructive cases reported the strongest engagement, capability and curriculum-relevance outcomes ([[zhou-constructive-alignment-genai-business-2026|Zhou et al. (2026)]]).

Schofield and Zhou (2025) propose a five-step alignment sequence for the module rather than the program: write the AI use into the intended learning outcome as a verb with an object and a standard, design the [[assessment|assessment]] that would evidence it, select the tool, build the activity, then monitor. The first step carries the argument, because constructive alignment supplies the structure and nothing else: it is silent on what [[ai-literacy|AI literacy]] consists of, so a module that lists a permitted tool has recorded a permission rather than an outcome. Monitoring is proposed as a step rather than an afterthought, and a module cannot align to a program outcome that does not yet exist ([[schofield-rethinking-ai-integration-higher-education-2025|Schofield and Zhou, 2025]]).

**Constructive alignment advice under critical scrutiny.** Where the sources above report on alignment in practice, [[mcinnes-salvaging-constructive-alignment-genai-2026|McInnes et al. (2026)]] read the guidance itself as a discourse. Their [[qualitative-research|critical discourse analysis]] of 14 pieces of gray literature published from November 2022 to April 2025 — mostly institutional pages and chapters from centrally positioned [[educational-development|learning and teaching units]] — found constructive alignment presented as an efficiency problem. Generative AI was "an effective and efficient way to draft [[rubrics|rubrics]]" that could "streamline the process", anthropomorphized as "an educational expert and assistant", a "sparring partner" or an "intelligent assistant in instructional design". Academic staff supplied only "subject matter expertise" and the tool took on "the heavy lifting of developing learning objectives, organizing course content ... and aligning course components". Copy-and-paste prompt recipes and numbered templates framed CA as a standardisable product, producing three failure modes: performativity (alignment that only looks aligned), erasure of situated and critical context, and shallow CA that conflates alignment with the constructive dimension. Their remedy re-sequences the curriculum-design workflow. Educators must understand CA well enough to direct, evaluate and reject AI output before delegating any part of it — and bounds any tool to an institutional [[rag|retrieval-augmented]] agent grounded in local policy, rubrics and graduate attributes, with a "liminal tutor" role that extends rather than replaces the [[educational-development|developer]] relationship.

**Generating curriculum-aligned modeling tasks.** AI-powered platforms can address teachers' lack of time and resources for designing high-quality [[math-education|mathematical modeling]] tasks by generating curriculum-aligned problems and pedagogical recommendations grounded in design principles and [[rag|retrieval-augmented]] generation — an approach illustrated with direct variation in secondary school mathematics ([[ai-modeling-problem-generation-platform-2026|Lo et al., 2026]]). Course readings themselves are now a generation target too. Sidorkin (2026) replaced a commercial textbook with weekly AI-generated readings in a graduate educational leadership course. Although students rated them useful and 75 percent agreed they learned more than in a comparable course, the 4,487 pages of logs carried APA-style in-text citations on only about 0.80 percent of pages and paired a named campus or system with assertive policy claims on roughly 1.03 percent of pages without a verifiable source. The curriculum-materials lesson is to treat generated readings as draft production under instructor review, to budget for the instructor labor of prompt design and verification, and to curate vetted sources into the assistant rather than leaving source quality for students to infer from context.

**AI-assisted lesson planning at the curriculum-into-classroom layer.** At the point where a curriculum becomes a taught lesson, [[luo-tahir-chatgpt-steam-lesson-planning-2026|Luo and Tahir (2025)]] experimentally compared teacher-generated versus ChatGPT-assisted plans in children's [[stem-education|STEAM]] [[arts-and-media-education|arts education]], finding AI-assisted plans rated significantly higher by six expert professors (median 20.5 vs. 17.6, p = .002, large effect). They show the payoff depends on how the teacher delegates: the recommended method fills content gaps in a self-outlined lesson (preserving teacher design [[agency|autonomy]]) rather than delegating the whole plan. They also contribute a Role–Instructions–End Goal prompt template for reproducible, quality-controlled generation — evidence that AI lesson planning is strongest when embedded within, not substituted for, the teacher's curriculum decisions. In science education, expert validation reaches a parallel verdict on platform design: [[karaismailoglu-ai-lesson-plans-science-experts-2026|Karaismailoglu, Surmeli, and Yildirim (2026)]] had eleven [[science-education|science education]] specialists rate ChatGPT-4 and an education-focused tool (Teacher's Buddy) on sixth-grade plans aligned to Turkey's revised curriculum and the Engineering [[design-based-research|Design-Based]] Learning model. The education-focused platform scored higher across all eight quality criteria — including feedback-intensive stages and curriculum alignment — evidence that embedding pedagogical structure into an AI yields better-aligned output. Yet some experts still preferred the general-purpose plan for its stronger social-emotional emphasis, and 7 of 11 judged the plans "applicable by correction" rather than directly usable. The choice of platform and prompt framing, not just the AI itself, shapes how well generated plans align to curriculum standards and process models.

**Governance need not cost lesson usability.** In a quasi-blinded comparison, 14 mathematics coaches rated a [[schweid-governed-generation-grade6-math-2026|Schweid et al. (2026)]] Grade 6 lesson generated from fixed cognitive-diagnostic specifications about the same or better for a novice teacher than Illustrative Mathematics or Eureka Math in 70% of 40 pairs. The study tests design quality, not student learning or whole-unit coherence.

Structure, not prompt phrasing, is what makes AI drafting reliable in production: [[curriculum-as-code-instructional-design-2026|Paiva (2026)]]'s Curriculum-as-Code pipeline pruned context aggressively and generated materials section by section across 28 project contexts, which cut instructor preparation time from roughly eight to two hours per instruction and left no conceptual or mathematical [[hallucination-risk|hallucinations]] for [[human-in-the-loop-ai|human review]] to catch.

[[lee-ai-convergence-curriculum-korean-university-2026|Lee, Ha & Lee (2026)]] censused a whole curriculum rather than sampling courses, and separated explicitly AI-articulated courses (1.5%) from latent candidates that already assumed AI (11.7%), a quantification of the articulation gap that program-level redesign arguments usually assert without measuring.

A co-designed alternative aimed at the middle of a degree produced four categories of capability, built by 16 undergraduate and postgraduate coursework students, 11 teaching academics and seven educational technology industry representatives across three workshops. The researchers chose the word capabilities rather than skills or competencies, made nothing necessary, and offered the list as a foundation for further conversation rather than outcomes to embed ([[bearman-capabilities-studying-with-ai-2026|Bearman, 2026]]).

## How should AI permissions change across courses?

Start with a decision students must make in the next course. Ask the instructors who teach it to bring an example of work they expect students to do on arrival. Map the [[prerequisite-skills|prerequisite skills]] back to a place where students can practice each one.

Consider a program that expects students to interpret survey findings in a capstone. A sequence might look like this.

| Where students practice | Decision students make | AI assistance and evidence of readiness |
| --- | --- | --- |
| Introductory statistics | Choose the denominator for a percentage. | Let AI format the table after students identify who belongs in the denominator. Give a new example with missing responses. |
| Research methods | Decide whether the sample supports a claim about a population. | Invite AI to suggest possible sources of bias after a first attempt. Ask students to defend one concern using the recruitment procedure. |
| Capstone | Decide which recommendation the evidence supports. | Let students critique an AI draft. Ask them to explain how a different response pattern would change their recommendation. |

Write the permission beside the decision it covers. For example, “You may use AI to format your table. Identify the denominator yourself and explain how you treated missing responses.” The next instructor can check [[prior-knowledge|what students bring]] with a brief unfamiliar example.

Badiuzzaman (2026) argues that permission rules arrive too late because they decide cases one assessment at a time. [[badiuzzaman-human-ai-subject-mapping-higher-education-2026|His Human-AI Subject Mapping Model]] asks a subject team to start with what students must learn independently, which generative AI capability the profession expects, and which cognitive work may be delegated. Eight layers connect human foundations, AI literacy, delegation boundaries, judgment, authentic practice, evidence, ethics, and equity; a matrix then maps independent, AI-assisted, and AI-collaborative modes onto Bloom's processes. The framework is conceptual and its worked example is a proposed design, not a tested curriculum.

If students have always received the denominator, they may never have learned to choose it. Before calling the problem [[deskilling|deskilling]], look for an earlier independent attempt. Agree on when to reduce [[scaffolding|scaffolding]] and what evidence would justify doing so.

## Connections to related concepts

Curriculum design connects directly to [[learning-design|learning design]] — curriculum defines what, instruction defines how. It connects to [[ai-literacy|AI literacy]] because embedding AI competencies is a primary curriculum challenge, to [[teacher-role|teacher role]] and [[educational-development|educational development]] because curriculum change requires educator preparation, and to [[scaffolding|scaffolding]] because well-designed curricula scaffold skill development across courses and years. The [[higher-ed|higher education]] and [[k-12]] connections reflect curriculum design's relevance across educational levels. At program level it is one of the levels [[learning-environments-as-systems|learning environments as systems]] treats as interacting with the course, the institution and policy.

**Choosing one AI literacy framework means choosing a vocabulary nobody has crosswalked.** In a scoping review of 50 K-12 frameworks, [[kharbach-k12-ai-literacy-frameworks-scoping-review-2026|Kharbach et al. (2026)]] found competency definitions converging on cognitive, affective, behavioral, ethical and social dimensions while the labels and constructs did not align. Only the ABCE framework approached a shared [[educational-measurement|measurement tradition]], validated across Hong Kong, Shanghai and Taiwan, and progression across grade bands was proposed repeatedly and tested nowhere.

## Implications for Practice

- Program leads can run a curriculum audit as a separate stage before revision, keeping a standing evidence pack, a prompt log, and a decision log so model output arrives at committee as a dated artifact.

- Curriculum designers can sort existing modules into amendment levels, separating those needing rewritten content from those needing added AI applications and those needing only a redesigned assessment.

- Instructors can treat the boundary of a course-grounded assistant as a curriculum decision and constrain its sources to taught material so it does not introduce unfamiliar constructs.

- Administrators can protect a stable core of AI literacy, critical appraisal, bias detection and ethics while scheduling tool-specific modules for regular replacement.

- Assessment designers can write the intended AI use into the learning outcome as a verb with an object and a standard before selecting a tool or building the activity.

- Faculty developers can require educators to understand constructive alignment well enough to direct, evaluate and reject model output before delegating any part of the design sequence.

## Common Misconceptions

- **"An [[llm|LLM]] can map a curriculum once validated at high reliability."** GPT-o3-mini distributed **100% across seven enterprise skills for each of 48 assessments**, reaching **Krippendorff's alpha of 0.81** against expert weights — and **agreement** broke down on particular skills. High overall reliability with uneven agreement is the pattern to check before trusting the mapping.
- **"Embedding AI literacy means adding a course."** LearnAI shows the embedded form: a **wide-exposure layer of short presentations inside 18 existing courses across five disciplines (293 students)**. The exposure was distributed across the curriculum rather than gathered into a unit.
- **"Students arrive already able to evaluate media critically."** Only **13.8% of surveyed education and journalism students** said their coursework addressed critical media analysis, against **97.8% who rated it important**. The gap between valuing a skill and being taught it is the curricular opening.
