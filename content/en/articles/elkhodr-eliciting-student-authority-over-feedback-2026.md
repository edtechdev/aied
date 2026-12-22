---
title: "Eliciting Student Authority over AI Feedback: The AI as Critic Mechanism in SAGE-Based Systems Analysis and Design Education"
created: "2026-12-21T03:45:38-05:00"
updated: "2026-12-22T07:40:10-05:00"
published: "2026-08-29"
type: article
authors: ["Mahmoud Elkhodr", "Ergun Gide"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-026-10022-7"
source_url: "https://doi.org/10.1007/s10758-026-10022-7"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [qualitative-research]
discipline: [information technology]
level: [higher ed, graduate]
audience: [instructors, assessment designers, curriculum designers, researchers]
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [scaffolding, metacognition]
technology: [generative-ai]
assessment: [assessment, feedback, feedback-uptake]
ethics: [accessibility]
institutions: [governance]
sources: ["raw/papers/elkhodr-eliciting-student-authority-over-feedback-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-22"
    agent: "Codex"
connected_concepts: [accessibility, ai-literacy, assessment, automation-bias, critical-ai-literacy, critical-thinking, feedback, generative-ai, governance, graduate-education, human-ai-collaboration, human-in-the-loop-ai, metacognition, qualitative-research, rubrics, scaffolding]
source_depth: full text
verified: [citation, numbers]
connected_faqs: [before-an-ai-draft, disagree-with-ai-feedback, check-learning-after-ai-feedback]
---
> **Synthesis:** Elkhodr and Gide (2026) examine the AI as Critic mechanism within the Structured AI-Guided Education framework, in which students create their own artifacts before receiving [[generative-ai|generative AI]] review and must justify what they accept, modify, or reject. The study analyzes eight de-identified group submissions from a [[graduate-education|postgraduate]] Systems Analysis and Design assessment delivered across several Australian offerings, combining unit-test records with revision logs, literature syntheses, and reflections. Through an Apply-Critique-Synthesize sequence that relies on [[scaffolding]] and treats [[assessment]] as evidence of [[human-ai-collaboration]], the authors report that groups rejected AI suggestions on contextual grounds of scope, platform constraints, risk, regulatory compliance, and [[governance]], and produced literature critiques and [[metacognition|metacognitive]] reflections absent from AI summaries. [[accessibility|Accessibility]] remained stimulus-bound: no test targeted it during unscaffolded design, while reflective cues restored attention across completing groups. The authors describe the design as making visible [[feedback|feedback-driven]] judgment rather than durable individual competence, and position [[ai-literacy]] within the broader SAGE program. Findings are [[qualitative-research|qualitative]] and bound to the assessment conditions, with no causal or longitudinal claims.

## Key Findings
1. Groups rejected AI suggestions on principled grounds of scope, platform constraints, risk priority, regulatory compliance, and phasing rather than deferring automatically.
2. Written acceptance, modification, and rejection rationales made student authority observable within submitted artifacts.
3. Student literature syntheses identified scalability, governance, auditability, and runtime limitations absent from the accompanying AI summaries.
4. Reflective statements explained why plausible AI output can miss business meaning, moving beyond descriptive lists of limitations.
5. Accessibility was absent from unscaffolded test design and returned uniformly when reflective cues were reintroduced.
6. Orchestration patterns converged across campuses while the specific reasoning grounds varied among groups.

## Why an AI critic changes the default dynamic
Most AI-integrated assessment casts the model as generator or tutor whose draft the student improves, which can normalize deference and risk [[automation-bias]]. In the Term 2 2025 assessment, students designed unit tests for the GreenHarvest Smart Kiosk before any AI interaction, then submitted selected tests to a tool framed as the client's Chief Technology Officer. The revision log required three accepted improvements, two rejected suggestions, and one added or revised test with rationales. All eight logs contained reasoned rejections, though the quota makes rationale quality, not rejection presence, the evidence. Rejections fell into five types: scope, platform context, security priority, regulatory compliance, and phasing. One group rejected CAPTCHA because it "would degrade usability"; another retained human approval because "regulatory validation requires human oversight." These are [[human-in-the-loop-ai]] arguments grounded in case knowledge unavailable to the model.

## From corrective editing to critical synthesis
The preceding SAGE study found a competency ceiling: 84% of groups showed non-passive orchestration, via Balanced Integrator (46%) or Selective Adapter (38%), but Critical Synthesizer behaviors were absent. In Task 2C, groups generated an AI summary of a recent peer-reviewed paper, then wrote their own critique. Their syntheses identified portability problems in data-dependent testing, unspecified approval pathways for AI-generated tests in regulated settings, auditability limits of opaque prioritization models, and dynamic-state limits of static assertions. One group called a reported 94 per cent risk-identification accuracy "misleading" because it depends on a stable historical dataset; another described deep-ensemble models as a "black box." Literature choices clustered on test prioritization (three groups) and automated test-case generation (three groups). Reflections such as "AI follows patterns, not intentions" show [[critical-ai-literacy]] and [[critical-thinking]].

## Accessibility stays dependent on cues
Task 1 deliberately omitted accessibility prompts; across the forty test cases, none explicitly targeted accessibility. Module focus fell on authentication (45%, n=18), search and input validation (35%, n=14), and database connectivity (20%, n=8). Negative tests made up 40% of the suite (n=16), with positive, boundary, and exception tests at 20% each (n=8), partly forced by the template; the key point is zero accessibility tests. When Tasks 2B and 2D reintroduced reflective cues, all seven completing groups named accessibility and usability. Attention was high when requirements work was scaffolded, suppressed during unscaffolded architecture modeling, absent from unscaffolded test design, and restored under reflection cues. The authors read this as stimulus-bound expression rather than conceptual loss, so non-functional qualities need recurring cues rather than front-loaded coverage.

## Convergence, compliance, and the assurance boundary
Across the five offerings, without a shared exemplar, groups converged on similar vulnerability families: authentication, boundary input fragility, and database outage handling. Thirty-one of forty test cases produced failure outcomes (77.5%), though one or two groups per offering cannot support campus-level claims. Because Task 2A required justifications and rewarded their quality, observed critique may partly reflect [[rubrics|rubric]] compliance rather than spontaneous judgment. Coding was performed by the first author without double coding or an inter-rater reliability statistic. AI as Critic makes judgment observable, while verifying durable individual ownership belongs to the SAGE Defend step, not evaluated here.

## What this means for practice
- **Instructors.** Require the artifact before AI consultation, and look for [[feedback-uptake|feedback uptake]] in the reasons for both accepted and rejected suggestions.
- **Assessment designers.** Require decision logs that record accepted, modified, and rejected suggestions with reasons, and re-cue accessibility at every lifecycle stage.
- **Curriculum designers.** Treat accessibility, usability, and governance as recurring performance expectations with testable artifacts across the lifecycle.
- **Institutions.** Pair AI as Critic tasks with an assurance step that verifies individual ownership, since observed judgment shows capability under scaffolding only.
- **Researchers.** Test whether the pattern holds when rubric cues are reduced, follow students across later units, and pilot the sequence beyond computing.

## Limitations
- The analysis covers eight purposively selected submissions from approximately 70 groups in one postgraduate Systems Analysis and Design unit, so patterns are not prevalence estimates.
- The assessment required accepted and rejected suggestions and awarded marks for justification quality, so critique may partly reflect compliance.
- Qualitative coding was done by a single author without formal double coding or an inter-rater reliability statistic.
- No longitudinal follow-up or individual-level data were collected, so durable individual competence cannot be claimed.
- The cohort was predominantly international postgraduate students, the sample over-represents Sydney, and cross-disciplinary translations are conceptual rather than piloted.

## Citation

Elkhodr, M., & Gide, E. (2026). [Eliciting Student Authority over AI Feedback: The AI as Critic Mechanism in SAGE-Based Systems Analysis and Design Education](https://doi.org/10.1007/s10758-026-10022-7). Technology, Knowledge and Learning.
