---
title: "Protecting assessment validity in AI-augmented higher education: a governance framework for responsible integration"
created: "2026-11-30T08:03:34-05:00"
updated: "2026-11-30T09:40:00-05:00"
type: article
authors: ["Sadowski, B. M.", "Oliveira, M."]
published: "2026"
venue: "Assessment in Education: Principles, Policy & Practice"
source_url: https://doi.org/10.1080/0969594X.2026.2736625
doi: "10.1080/0969594X.2026.2736625"
sources: ['raw/papers/sadowski-assessment-validity-governance-framework-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [case study, survey]
page_kind: [framework]
level: [higher ed]
audience: [administrators, assessment designers, assessment professionals, faculty developers, instructors, researchers]
discipline: [psychology education, writing education]
pedagogy: [scaffolding]
technology: [generative-ai, rag, llm]
assessment: [assessment, assessment-validity, process-oriented-assessment, formative-assessment, evaluative-judgment, rubrics]
methods: [qualitative-research, quantitative-research, mixed-methods-research]
institutions: [governance, institutional-ai-infrastructure, regulation]
ethics: [equity-in-ai-education]
foundations: [cognitive-offloading, human-ai-collaboration, ai-literacy]
connected_concepts: [assessment-validity, cognitive-offloading, process-oriented-assessment, formative-assessment, generative-ai, rag, governance, institutional-ai-infrastructure, equity-in-ai-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Sadowski and Oliveira argue that the threat [[generative-ai|generative AI]] poses to university [[assessment|assessment]] is not cheating but [[cognitive-offloading|cognitive offloading]], and that the response therefore belongs to institutional [[governance|governance]] rather than to detection tools or instructor vigilance. Their evidence is a single-case study of a departmental Task Force at a European technical university (October 2024–April 2025) that ran two contrasting pilots: optional, unscaffolded [[rag|retrieval-augmented]] chatbots in a cognitive psychology course (35 users of 116 enrolled), which produced high satisfaction and no exam difference (*d* = 0.08), and [[process-oriented-assessment|process-focused assessment]] in three writing-intensive courses (70 students, 1,450 logged interactions), where interaction quality correlated with essay scores (*r* = .54). The framework maps each of Messick's six [[assessment-validity|validity]] facets to a governance mechanism and a concrete instrument.

*(Single-case study: two contrasting pilots in one department, differing on domain, sample, outcome measure, and scaffolding, so the comparison illustrates governance choices rather than testing them.)*

Assessment validity is a claim about an inference, not a property of a task. A grade is warranted when its evidence supports the interpretation someone will make of it — that this student can construct an argument, evaluate evidence, synthesize a literature. Generative AI severs that chain quietly. Identical essays can come from sustained critical engagement or from pasting an assignment into a chatbot and accepting what comes back, and the essay carries no trace of which. Institutions have mostly answered the artifact, with [[ai-detection|detection software]], honor codes and permitted-use tiers, leaving the inference unexamined. Sadowski and Oliveira argue the inference is what governance should protect, and they specify the instruments.

## Key Findings

- **The threat is offloading, not misconduct.** The efficiency paradox is high-quality output at minimal cognitive engagement, which makes output-focused assessment unreliable evidence of learning. Earlier offloading targets absorbed subroutines; generative AI absorbs composite processes — argument construction, synthesis, evaluation, rhetorical organization — so the artifact survives while the process it was meant to certify vanishes.
- **Unscaffolded access produced satisfaction without learning.** 74% of the 19 survey respondents agreed the chatbot supported exam preparation, 68% reported time savings, and 84% found it convenient, yet exam scores showed no detectable difference between users and non-users.
- **Use was late and shallow.** Of 1,525 messages across 447 conversations, 85% fell in the final four days before the exam and the peak day alone accounted for 38%. Basic information retrieval made up 54% of interactions, practice-question generation 23%, study-strategy advice 12%, and conceptual exploration 11%.
- **Interaction quality tracked product quality.** Across 70 students, DRIVE-based interaction-quality scores correlated strongly with traditional essay scores, a moderate-to-large association by Cohen's conventions.
- **Four profiles separated partnership from delegation.** Two above-average profiles, Collaborative Intellectual Partnership and Targeted Improvement Partnership, showed conceptual elaboration and evaluative dialogue; two below-average, Basic Information Retrieval and Passive Task Delegation, showed minimal directive reasoning and uncritical acceptance of AI output. Passive delegation could accompany an acceptable essay, which is the variance product grading cannot see.
- **Accuracy and equity problems surfaced alongside.** 4% of AI responses contained incorrect information, 9% involved problematic rephrasing, and 6 essays cited non-existent AI-suggested sources; 41% of coded prompts were purely writing-oriented. Adoption was 30%, with survey-reported barriers of principled resistance (37%), privacy (32%), prior negative experience (26%), and access (21%).

## Six facets, six decisions

The framework's substance is a mapping, not a list of virtues. Each of Messick's (1995) six validity facets names a way an AI-mediated score can fail, and each is paired with one mechanism and one instrument, so the framework reads as six decisions an institution must answer.

**Content: may this tool be used for this outcome at all?** Course-level AI-use labeling against intended learning outcomes, operationalized as a mandatory tier classification (no, assistive, integrated AI) with an outcome-mapping checklist.

**Substantive: is the engagement observable?** Process visibility, operationalized as required submission of interaction logs alongside written products in high-stakes assessment.

**Structural: does the score mean the same across raters?** Validated [[rubrics|rubrics]] for interaction quality, with rater calibration and double-blind pilot scoring.

**Generalizability: does it hold across courses?** Cross-faculty validation infrastructure: centralized data-collection protocols and a baseline [[ai-literacy|AI-literacy]] survey.

**External: does it hold beyond this institution?** Cross-institutional benchmarking through shared anonymized log datasets and consortium-level validation studies.

**Consequential: are the consequences just?** Ethical review of AI-augmented assessment, an institutional review board with an explicit AI mandate, and an [[equity-in-ai-education|equity]]-impact assessment for every pilot.

Four enabling conditions sat underneath: research-assistant capacity (200+ hours to annotate 1,450 interactions), ethical oversight protocols from February 2025 covering privacy, consent, transparency and equity, 16 workshops reaching roughly 80 staff, and policy frameworks from December 2024 distinguishing three AI-adoption levels. None is a teaching intervention. They are the [[institutional-ai-infrastructure|infrastructure]] that made one measurable.

## Why a null result carries the argument

The chatbot pilot's most useful finding is the absence of one. High perceived usefulness with no performance difference is what an efficiency paradox looks like in data: the tool did what students wanted and not what the assessment needed. Because users self-selected, the authors claim no causation, only that the pattern fits the consequential facet, where an instrument functions technically and fails educationally.

Two of Messick's threats do the work. Construct under-representation occurs when an assessment stops capturing argument construction and synthesis because AI performs them; [[assessment-validity|construct-irrelevant variance]] occurs when scores reflect AI capability rather than student capability. Product assessment cannot separate the two, since both leave a well-formed essay behind. Logs can, because they record the directives a student issued, the outputs they rejected, and the concepts they brought in. That is why the profiles matter more than the correlation: a cohort can look homogeneous on essays and split cleanly into partnership and delegation on process.

The cost is time: teachers report around 15 minutes to score one log, roughly essay-marking scale, and inter-grader agreement on the interaction rubric was high. The weaker number is the prompt-classification taxonomy behind the profiles, at Cohen's κ = 0.44: adequate for exploration, not for high-stakes use. Process visibility also restores the [[formative-assessment|formative]] function, since the log that supports a grade supports a conversation about where prompting broke down.

## Where departmental governance stops

The Task Force could convene, fund, and study; it could not compel. April 2025 minutes recorded resources stretched past estimates, no authority to mandate adoption, benefits concentrated among early adopters, and scaling beyond departmental capacity. Those boundary conditions are the framework's edge: the department produced the evidence and could not generalize it.

The postscript matters. From September 2025 the university adopted the blueprint centrally, with a Portfolio Lead for AI in Education and Liaison Officers in each faculty; from September 2026 every course must be labeled by permitted AI-use tier aligned with intended outcomes, the content mechanism at institutional scale. Whether scaling preserves the validity-protection function is, by the authors' account, an open empirical question.

## What this means for practice

- **Administrators.** Put the six decisions into the approval template for any AI-in-assessment pilot: tier and outcome alignment, log submission, rubric calibration, cross-course protocol, benchmarking plan, and an equity-impact assessment that is mandatory rather than optional.
- **Assessment designers.** Do not read a null result as a green light. Satisfaction and convenience are not learning, and a tool that leaves the average unchanged may still widen the spread between students who engage and students who delegate.
- **Faculty developers.** Build capacity for reading interaction logs, not only for prompting. Offloading detection and rubric-based judgment of process were what the workshops had to teach, and 15 minutes per log is the workload to plan against.
- **Quality and policy staff.** Argue for annotation hours and standardized collection as research infrastructure, because individual instructors can cite a correlation but cannot generate one.

## Limitations

- The design is a single embedded case in one European technical university over six months, supporting analytical rather than statistical generalization; the authors label the findings exploratory.
- The pilots are not a controlled comparison. They differ in domain, sample, outcome measure, and scaffolding, so the contrast shows what two governance approaches produced, not what scaffolding caused.
- Pilot A's users self-selected (35 of 116) and the satisfaction survey drew 19 responses, a 16% rate, so the pattern may reflect who opted in.
- No demographic data were collected at the pilot level, which blocks disaggregated fairness analysis; the equity findings rest on informal reports of premium-tool use.
- The prompt-classification taxonomy reached only κ = 0.44, and the instruments are a starting menu for institutional adaptation rather than a validated protocol.
- A validity framework specifies what evidence would warrant an inference; it does not establish that logs are accurate records of student reasoning, and unlogged AI use falls outside its reach.

## Citation

Sadowski, B. M., & Oliveira, M. (2026). *Protecting assessment validity in AI-augmented higher education: a governance framework for responsible integration*. *Assessment in Education: Principles, Policy & Practice*. https://doi.org/10.1080/0969594X.2026.2736625
