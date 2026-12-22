---
title: "Strategies for developing AI competencies in higher education"
created: "2026-12-21T20:09:18-05:00"
updated: "2026-12-21T20:09:18-05:00"
published: "2026-01-13"
type: article
authors: ["Miroslava Nadkova Petrova"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2025.1683909"
source_url: "https://doi.org/10.3389/feduc.2025.1683909"
evidence_context: educational
page_kind: [evaluation]
research_method: [delphi]
methods: [mixed-methods-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [curriculum designers, administrators, instructors, researchers]
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [problem-based-learning]
technology: [generative-ai, llm]
assessment: [academic-integrity, ai-detection]
ethics: [equity-in-ai-education]
institutions: [governance]
sources: ["raw/papers/petrova-strategies-developing-competencies-higher-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-detection, ai-literacy, critical-ai-literacy, digital-divide, equity-in-ai-education, generative-ai, governance, human-ai-collaboration, llm, mixed-methods-research, oral-assessment, problem-based-learning, process-oriented-assessment, rubrics]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Petrova (2026) asks whether a [[llm|large language model]] can stand in for an expert panel when [[higher-ed|higher education]] has to decide what [[ai-literacy|AI literacy]] students need and how it should be taught. The study runs a [[mixed-methods-research|mixed-methods]] LLM-based Delphi simulation in which twelve expert roles are prompted inside DeepSeek-V3 through four iterative rounds of thematic analysis, Likert rating and scenario voting, then submits the resulting framework to a panel of 8 human experts for validation against OECD criteria. The simulated panel produced a four-part package covering universal AI literacy, [[human-ai-collaboration|human-AI collaborative pedagogy]] built on [[problem-based-learning|problem-based learning]], [[equity-in-ai-education|equity-centered implementation]] and ethical guardrails for [[governance]], plus an implementation toolkit. Human experts rated most dimensions at or above 4.0, with ethical guardrails the weakest theme. All twelve roles were played by the same model, which also rated and analyzed its own answers. The contribution is methodological as much as curricular: a rapid, hypothesis-generating use of [[generative-ai|generative AI]] in consensus work that also shows, in the split over [[ai-detection|AI detection]] and [[academic-integrity|academic integrity]], where simulated agreement stops.

## Key Findings
1. A simulated expert panel produced a consensus framework for AI competency development in higher education.
2. Universal AI literacy for all students was the strongest validated theme, endorsed as a baseline regardless of discipline.
3. The framework pairs a shared core with disciplinary addenda instead of a single uniform standard.
4. AI-enhanced problem-based learning, dual-path assignments and red team challenges were endorsed as the pedagogical core.
5. AI detection tools remained the sharpest disagreement, with the panel limiting them to formative use under human review.
6. Human reviewers endorsed the framework across most OECD criteria, with sustainability the weakest dimension.

## How the simulation was run
DeepSeek-V3 proposed twelve expert roles spanning curriculum design, educational technology, leadership, student equity, sustainability, futures, instructional design, ethics, workforce development and a pre-service education student. Round 1 asked open-ended questions about current practice, barriers, teaching strategies and priorities for the coming decade, and the model performed an inductive thematic analysis over the pooled answers. Round 2 turned that analysis into 5-point Likert items and ranking tasks: themes with a median at or above 4.0 counted as validated, and themes below 3.5 were labeled disputed. Round 3 turned the four disputed themes into forced-choice scenarios, and Round 4 assembled the consensus framework, areas for further study and an implementation toolkit. Prompt wording was varied across runs and outputs compared with GPT-5. Default web parameters (temperature 1.0, top_p 0.9) block exact replication.

## Where consensus held and where it split
Six themes cleared the validation threshold: universal AI literacy (4.8), oral defense assessment (4.7), faculty training priority (4.6), bias audits for equity (4.5), AI-enhanced problem-based learning (4.4) and contribution rubrics (4.2). Four fell below and went to scenario voting: AI detection tools (2.9), standardization versus disciplinary flexibility (3.2), AI in mental health support (3.4) and holographic teaching (2.7). The simulated voting favored pragmatic, mitigation-focused options. Detection tools were approved for formative work only, with human review, bias audits and student opt-outs; competency standards became a core curriculum with disciplinary addenda and 20% of budgets reserved for local adaptation; mental health AI was confined to clinician-supervised chatbots with disclosure; holographic teaching was cut to discipline-specific pilots. The validated core, which amounts to [[critical-ai-literacy|critical AI literacy]], covers prompting, bias detection and ethics. The panel also endorsed demanding assessment, namely [[oral-assessment|oral defenses]], [[process-oriented-assessment|process portfolios]] and [[rubrics|contribution rubrics]], while conceding these alternatives are resource-intensive, which is why detection kept a narrow formative role.

## Validation by human experts
A follow-up round put the framework and toolkit to 8 participants with backgrounds in educational technology, curriculum design, ethics, leadership, sustainability, internationalization and faculty roles, using a 5-point Likert survey against six OECD criteria and open-ended prompts. Median ratings reached or exceeded 4.0 on every criterion for every theme except the sustainability of ethical guardrails, which sat at 3.5. Impact drew the highest median across all four domains, and universal AI literacy the strongest overall support, with relevance, coherence and effectiveness at or above 4.5. The toolkit's policy templates scored lowest (median 3.5); faculty, student and monitoring resources reached 4.0. Equity strategies (bias audits, device lending for the [[digital-divide|digital divide]] and multilingual options) were rated highly relevant by 87,5% of reviewers and effective by 75%. Reviewers wanted the guardrails tied to a human rights framework, with data protection assessments, vendor disclosures and a student rights charter.

## What this means for practice
- **Curriculum designers.** Build a mandatory first-year AI literacy course covering prompting, bias detection and ethics, then attach discipline-specific modules so STEM and humanities programs can adapt the same core.
- **Instructors.** Favor AI-enhanced problem-based learning, dual-path assignments and red team challenges, and assess with oral defenses, process portfolios and contribution rubrics rather than detection.
- **Assessment professionals.** Treat detection output as formative evidence only, with human review, appeal routes and bias checks, because the simulated panel scored it lowest of all themes.
- **Administrators.** Budget for faculty training and "AI Wrangler" certification with stipends, reserve part of the budget for local adaptation, and expect resistance from conservative institutional culture.
- **Policymakers.** Use the policy templates, institutional AI review board charters and transparency dashboards as a starting draft, but add a human rights framing before adoption.

## Limitations
- The four Delphi rounds involved no human participants: the model wrote the expert responses and then analyzed them, so the consensus is a simulation.
- The simulation ran DeepSeek-V3 through a web interface with default parameters, so the reasoning cannot be recreated exactly; the author recommends API-locked parameters.
- The validation panel was small (8 participants) and rated a framework rather than an observed implementation, so results give face validity only.
- The framework lacks a comprehensive human rights perspective, a gap the author flags, and offers no pilot data on learning outcomes or equity effects.
- Model capabilities change quickly, so the specific strategies risk going stale even if the validation procedure endures.

## Citation

Petrova, M. N. (2026). [Strategies for developing AI competencies in higher education](https://doi.org/10.3389/feduc.2025.1683909). Frontiers in Education, 10, 1683909.
