---
title: "Optimisation of university instructors’ professional practice through AI agents: a systematic review"
created: "2026-12-20T17:45:45-05:00"
updated: "2026-12-20T17:45:45-05:00"
published: "2026-07-08"
type: article
authors: ["Bayanali Doszhanov", "Bakytzhan Zhumadilla", "Rakhmetulla Zhapparbergenov"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1893124"
source_url: "https://doi.org/10.3389/feduc.2026.1893124"
evidence_context: educational
page_kind: [synthesis, framework]
research_method: [literature review, thematic analysis]
methods: [meta-analysis-systematic-review]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, faculty developers, institutions, policymakers, researchers]
foundations: [agentic-ai, teacher-role]
technology: [generative-ai, llm]
assessment: [automated-assessment]
ethics: [trust]
institutions: [governance]
sources: ["raw/papers/doszhanov-optimisation-university-instructors-professional-practice-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [agentic-ai, automated-assessment, bias-mitigation, cognitive-offloading, generative-ai, governance, hallucination-risk, higher-ed, learning-analytics, llm, meta-analysis-systematic-review, rag, teacher-role, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Doszhanov, Zhumadilla and Zhapparbergenov (2026) report a narrative [[meta-analysis-systematic-review|systematic review]] of 102 sources on how [[agentic-ai|AI agents]] might support university instructors' professional practice, prompted by a literature with roughly nine student-focused studies for every one on educators. Searching Scopus, Web of Science and Google Scholar from January 2019 to April 2025, they map a shift from reactive analytics through [[generative-ai|generative AI]] to systems with memory, planning and tool use, distinguishing such agents from a static [[llm|large language model]]. Reported effects cluster around [[automated-assessment|assessment]] time savings, risk prediction and feedback, and the review proposes a three-level framework from operational offloading through analytical support to pedagogical design. Its central qualification is that adoption lags documented capability: [[governance|institutional policy]], training and [[trust]], rather than accuracy, frame the gap, including in Kazakhstani [[higher-ed|universities]] where awareness is high and use is low. The evidence is mostly short-term and geographically skewed, and the authors assign the [[teacher-role|instructor role]] a final right of veto over agent proposals.

*This page summarizes a review. It reports no new primary data: it synthesizes 102 sources into a narrative systematic review and a three-level framework for instructor and AI agent collaboration.*

## Key Findings
1. **The literature remains student-centered.** Studies of AI for students greatly outnumber those on instructors, the asymmetry the review starts from.
2. **Agents differ from language models in what they can initiate.** An agent pursues goals, holds memory and uses tools, while a prompt-driven model answers when asked.
3. **Documented effects concentrate on routine instructional work.** Time savings in marking, feedback, material drafting and risk prediction are best supported, though from short studies.
4. **Adoption depends on institutional conditions more than on accuracy.** Missing policy, limited training, workload and professional fear shape whether instructors use systems that already work.
5. **Optimization is stratified by pedagogical judgment.** The framework places low-stakes, reversible tasks first and whole-course design last, where evidence is thinnest.
6. **Computer science educators are a neglected diffusion point.** The review calls them likely early adopters, yet finds almost no research on them in that role.

## The evidence base and the agent turn

The review screened over 320 records from three databases, retained 93 peer-reviewed sources and added nine Kazakhstani hand-searches to reach 102. Appraisal used MMAT and the JBI checklist, excluding eight studies below 60%, with kappa = 0.84 and 0.79 at the two screening stages. They declined a meta-analysis because variables, contexts and metrics were too heterogeneous, naming selection bias as the cost.

Their chronology runs from reactive analytics in 2019 to 2021, through generative AI and integrity debates in 2022 and 2023, to agentic systems in 2024 and 2025. Following Wang et al. (2024), they describe an agent as a language model core with objective, memory, perception, execution and feedback; in the taxonomy they cite, instructor-assistant agents are least studied. A catch: [[rag|retrieval-augmented generation]] works only if someone curates the knowledge base, a job rarely assigned.

## Measured effects and the three-level framework

Effects cluster in assessment. A semi-automated Java system cut marking time per assignment from six minutes to two and a half (58.3%) and course-level marking from 53.5 h to 22.3 h; agreement with manual grading was r = 0.789 (p < 0.001) across 77 examinations. Automated writing evaluation showed a moderate effect on writing quality (g = 0.55). MoodleBot answered 88% of questions correctly at USD 1.65 per student per semester; [[learning-analytics]] predicted academic risk at 80%-95% accuracy; and generative AI use was associated with teaching practice (beta = 0.264; p < 0.01; n = 466).

The framework sorts tasks by pedagogical judgment, error cost and reversibility. Level 1, operational offloading, covers code checking and routine answers, where resistance is lowest. Level 2, analytical support, uses risk prediction to move support from reactive to proactive. Level 3, pedagogical design, includes agent-proposed course design; the authors call it least grounded and warn that [[cognitive-offloading]] here can erode agency. The levels map onto SAMR, RAT and TPACK, with instructors retaining a final veto.

## Adoption, institutions and the regional gap

Awareness does not become use. Among 114 Kazakhstani instructors, 87% knew about AI, 43% understood how it works and 31% used it for teaching, while 62% feared long-term harm to the profession. Among 840 students, 90% were aware of ChatGPT and 65% used it weekly. In a survey of 203 educators, 32.02% were Integrators and 36.45% Experts on DigCompEdu, while 2.96% were Innovators.

Internationally, 94% of universities had no generative AI policy, and 24% of instructors avoided it for lack of time and skills. Adoption is also tied to trust, fear of [[hallucination-risk|hallucination]], [[bias-mitigation|algorithmic bias]] and detector false positives that fall hardest on non-native English writers. The review flags a policy vacuum in Kazakhstan despite national digitalization programs.

## What this means for practice

- **Instructors.** Audit routine tasks for error cost and reversibility; keep final judgment over course design and grading standards.
- **Faculty developers.** Pair agent training with assessment design and digital content creation, and build skills for curating outputs.
- **Institutions.** Write explicit generative AI policy, assign ownership of knowledge bases and fund professional development.
- **Assessment designers.** Use automated grading for rule-based, auditable criteria, keep human review for high-stakes judgment, and test for bias against multilingual writers.
- **Policymakers.** Fund longitudinal and regional research, including Central Asian evidence, and evaluate instructor-facing agents.

## Limitations

- Narrative synthesis exposes the review to selection bias more than meta-analysis would; its protocol was not registered in PROSPERO.
- Several assessment figures rest on secondary sources the authors could not obtain.
- Most included studies are short, so long-term behavior change and effects on instructor effectiveness remain unknown.
- Evidence is skewed toward Anglophone and East Asian contexts, and the Kazakhstani samples are not representative.
- The review collects no primary instructor data, so it can name the gap but not fill it.

## Citation

Doszhanov, B., Zhumadilla, B., & Zhapparbergenov, R. (2026). [Optimisation of university instructors’ professional practice through AI agents: a systematic review](https://doi.org/10.3389/feduc.2026.1893124). Frontiers in Education, 11, 1893124.
