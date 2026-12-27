---
title: "A Curriculum-Aware Generative AI Platform for Learning Scenario Design: Development and Exploratory Evaluation"
created: "2026-12-27T08:57:32-05:00"
updated: "2026-12-27T08:57:32-05:00"
published: "2027"
type: article
sources: ["raw/papers/nunes-curriculum-aware-genai-scenario-design-2026.md"]
authors: ["Maria Nunes", "Ângela Oliveira", "Filipe Fidalgo", "Paulo Serra"]
venue: "Education Sciences"
doi: "10.3390/educsci0004737458"
source_url: "https://doi.org/10.3390/educsci0004737458"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [mixed-methods-research]
discipline: [teacher education]
level: [k 12, higher ed]
audience: [instructors, curriculum designers]
foundations: [learning-design, curriculum-design, teacher-role, human-ai-collaboration]
pedagogy: []
technology: [generative-ai, rag]
assessment: [self-report-measures]
ethics: [privacy]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Nunes, Oliveira, Fidalgo, and Serra (2027) report the development and exploratory evaluation of Cenarium, a web platform that pairs retrieval of Portuguese curricular references with [[generative-ai|generative AI]] and a structured [[learning-design|learning design]] editor. Seventeen teachers used the platform on their own and mainly reported favorable perceptions of usability and curricular relevance, with most saying they built and revised a scenario in under 15 minutes. Most also judged that the generated scenario still needed moderate or substantial revision, and the study tested no learning outcomes, used no control comparison, and did not independently check curricular alignment.

## Key Findings

1. All 17 teachers created a scenario and exported a PDF, while editing, duplication, and rating were each used by fewer than half.
2. Fourteen of the 17 teachers reported taking less than 15 minutes to create and revise a scenario.
3. Thirteen of the 17 described the revision they needed as moderate or substantial, and only eight agreed the proposed durations and resources were realistic.
4. All 17 agreed the official curricular references were relevant.
5. Open comments described scenarios that were too theoretical for vocational subjects, too long, or reliant on generic external links.
6. The validation rules behaved as specified in 672 automated test cases, which check structure rather than pedagogical quality.

## A teacher-controlled workflow built around curriculum

Cenarium treats a scenario as a structured pedagogical resource rather than one block of generated text. Teachers choose manual or AI-assisted creation, then complete the same three-step form: pedagogical foundation, pedagogical options, and curricular integration. The last step surfaces Portuguese Essential Learning (AE) references for basic and secondary schooling, ANQEP references for vocational qualifications, and institution-specific course unit syllabi (FUC) uploaded by higher education providers.

In AI-assisted mode the backend combines the teacher's parameters, selected pedagogical options, retrieved curricular material, and application instructions into one request. The response must match a predefined JSON schema, and teacher-supplied values take precedence over conflicting model output. A separate worker runs generation; a failed generation leaves the previous draft intact. Administrators configure prompts, model chains, and fallbacks; the evaluation used Google Gemini with a Groq fallback and a limit of two generations per month, screening text for personal identifiers before external transmission as a [[privacy|privacy]] safeguard. The [[human-ai-collaboration|human–AI collaboration]] is deliberately asymmetric: the model proposes a draft and the [[teacher-role|teacher role]] remains the decision point.

## Positive usability, uneven confidence in feasibility

The evaluation involved 17 teachers recruited by convenience and referral who explored the platform freely, without researcher assistance or a fixed task list. Fourteen reported under 15 minutes for creation and revision, yet 13 said the revision required was moderate or substantial. Only eight of 17 agreed that the proposed durations and resources were realistic. Four teachers reported difficulties during AI-assisted generation, and several were unsure what to do afterwards. Vocational teachers described scenarios as overly theoretical and poorly fitted to available teaching time.

The authors treated these [[self-report-measures|self-reported]] perceptions as formative evidence. The design had no control group, no timed comparison with conventional planning, and no independent classroom assessment, so the results cannot establish time savings or learning effects. Feedback from the first two teachers led to interface changes, and responses were not analyzed by platform version.

## Curricular retrieval without a guarantee of alignment

Curricular suggestions are produced mainly by structured filtering and lexical matching. References are narrowed by educational year and subject, then ranked against the teacher's context and objectives, with an optional model-assisted reranking step. The teachers choose which suggested references enter the scenario, which is why the paper calls this curriculum-oriented [[rag|retrieval-augmented generation]] rather than a form of automatic alignment. It is a [[curriculum-design|curriculum design]] question as much as a retrieval one.

The authors state that retrieval "does not guarantee curricular alignment" and cannot substitute for pedagogical review. A suggested entry about the spatial distribution of physical and human phenomena does not belong to a lesson on the water cycle, even though the reference is valid. Curricular checks test whether applicable references exist and are consistent, not whether they are semantically right. The positive relevance ratings therefore say teachers found the reference set useful, not that the mapping was verified.

## Deterministic checks and the limited reach of the tests

Rule-based validation inspects temporal consistency, the completeness of pedagogical components, and the integrity of references linking operational objectives, activities, and assessment. Issues are classified as errors, warnings, or suggestions. A scenario with activities running past the planned total cannot be saved, while a shortfall produces a warning and still saves. The Triad Matrix ties each operational objective to an observable action, expected evidence, and success criterion; the worked example required pupils to identify at least two of three states of water.

The technical evidence covers these rules under controlled conditions: 672 automated cases passed, comprising 565 backend tests, 23 integration tests, 70 browser tests, and 14 tests of the compiled validation engine. Increasing a 45-minute plan's activities to 46 minutes blocked the save; reducing one activity from eight to seven minutes produced a warning. The tests demonstrate the behavior of selected implemented rules, not validation accuracy or educational quality.

## What this means for practice

- **Instructors.** Treat generated scenarios as proposals for professional review; in this sample most required moderate or substantial revision before classroom use.
- **Instructional designers.** Make objective, evidence, and success-criterion relationships explicit in the template, because the deterministic checks can only flag what the structure exposes.
- **Educational technology developers.** Separate schema validation from curriculum alignment, keep teacher-entered values authoritative, and preserve the draft when generation fails.
- **Researchers.** Compare AI-assisted planning with conventional planning in a controlled, timed design, and assess curricular alignment independently of teacher approval.

## Limitations

- The sample was 17 self-selected teachers recruited by convenience and referral, so no response rate could be computed.
- Creation times and revision needs were self-reported, with no control group or timed comparison.
- Teachers explored freely without supervision, so exposure to features varied and no formal interviews were conducted.
- Validation tests show rule behavior under tested conditions, not accuracy or pedagogical quality.
- Curricular integration covers the Portuguese system only, so transfer would need other systems' curriculum sources.

## Citation

Nunes, M., Oliveira, Â., Fidalgo, F., & Serra, P. (2027). [*A Curriculum-Aware Generative AI Platform for Learning Scenario Design: Development and Exploratory Evaluation*](https://doi.org/10.3390/educsci0004737458). *Education Sciences, 17*(1), 18. https://doi.org/10.3390/educsci0004737458
