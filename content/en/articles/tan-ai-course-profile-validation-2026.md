---
title: "Towards AI-assisted validation of university course profiles: A work-in-progress framework for policy compliance"
created: "2026-12-24T06:12:25-05:00"
updated: "2026-12-24T06:12:25-05:00"
published: "2026"
type: article
authors: ["Xintong Tan", "Aneesha Bakharia", "Lizzie Li", "Hui Zhou"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3317"
source_url: "https://doi.org/10.65106/apubs.2026.3317"
evidence_context: educational
page_kind: [design case, evaluation]
research_method: [case study]
methods: [qualitative-research]
level: [higher ed]
audience: [administrators, curriculum designers, instructional designers, instructors]
foundations: [agentic-ai, curriculum-design]
technology: [llm, human-in-the-loop-ai]
assessment: [assessment]
ethics: [hallucination-risk]
institutions: [governance]
sources: ["raw/papers/tan-ai-course-profile-validation-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Tan et al. (2026) present a work-in-progress framework for checking university course profiles against institutional policy, and report a preliminary test of its [[llm|large language model]] component alone. A course profile records learning outcomes, [[assessment|assessment]] weightings and late-submission rules, and reviewers at The University of Queensland check each one by hand against university, faculty and school rules before publication. The framework pairs language-model semantic analysis with deterministic rules for numbers, structure and predefined requirements, coordinated as separate agents in a graph-based workflow. A prototype built on an external API-based model ran on one published profile and on modified versions with inserted violations. It raised 13 issues on the compliant baseline and missed a weighting change that pushed the total to 110%. The authors conclude that LLM-only validation is not reliable enough, and frame this as the first stage of a hybrid project.

## Key Findings
1. **LLM-only validation raised false alarms on a profile expected to comply.** The prototype reported 13 issues on the published baseline; several were not violations.
2. **The model miscounted assessments by reading a sequence as extra items.** A demonstration and a code review inside an existing project were counted as additional items.
3. **An injected arithmetic error passed undetected.** A weighting change that broke the 100% total produced a report listing other concerns instead.
4. **Identical inputs produced different verdicts.** A missing mandatory contact email was caught in one execution and missed when the case was repeated.
5. **Stated exceptions were honored inconsistently.** The model downgraded a limit breach to a warning where associate-dean approval was described, yet flagged an approved late penalty as an error.
6. **The authors' remedy is to decompose validation across specialized agents.** Deterministic code handles numbers and counts, while language-model reviewers judge policy language.

## Where the framework splits the work
Course profiles sit at the documentation end of [[curriculum-design|curriculum design]], and the proposed checker rests on a division of labor rather than one long prompt. The language model interprets policy statements and looks for semantic inconsistencies in profile prose, while deterministic rules handle what can be computed: whether weightings sum, whether required fields are present, and whether a predefined rule is met. Each rule gets its own agent and results are aggregated into one report; university policies are loaded for prompting or retrieval, while faculty and school rules are held separately for the planned deterministic layer.

The prototype lets a reviewer upload profile text and receive a report flagging suspected issues with explanatory feedback. Only the language-model component is implemented; the rule layer and the coordinating workflow are designed but unbuilt. The justification comes from compliance checking elsewhere: rule engines are accurate on defined constraints but struggle with ambiguous policy, while language models interpret meaning yet are prone to [[hallucination-risk|hallucination]], prompt sensitivity and weak structural reasoning. A review of [[agentic-ai|agentic workflows]] adds a precedent: splitting a checking task across specialized agents reduced error on enterprise documents.

## What the test cases showed
The evaluation was an exploratory case study. Four scenarios, the published profile plus three modifications, were run three times each through the same prompt, policy documents and rules on Claude Sonnet 4.5. On that baseline, one recurring error was an over-count: a demonstration and a code review belonging to an existing project were read as extra assessment items. The model also flagged an approved 100% late penalty as an error and advised seeking the approval already documented.

The modified cases probed different capabilities. A deleted mandatory contact email was found in one execution and missed when the case was repeated. A weighting change that broke the total went unreported, with other concerns listed instead. An extension breach with associate-dean approval was recognized and downgraded to a warning, but the approved late penalty stayed flagged. The numerical miss marks where rules belong; the inconsistent handling marks why one pass cannot be trusted.

## Why consistency, not just capability, is the problem
The authors read these failures as more than missing capability. Semantic false positives, such as treating an approved variation as a violation, sit where deterministic rules cannot reach, because a rule must know an approval clause overrides the default. Their answer is a workflow in which the two components cross-check each other and disagreement is surfaced rather than averaged away. They also flag model drift: an external, API-based model can give different outcomes for identical prompts over time, a problem for documents that must stand up in institutional [[governance|governance]].

The next stage decomposes validation into separate policy checks, assigns language-model reviewers to semantic rules, and routes weightings and counts to deterministic code. The target is real-time feedback for course coordinators before submission, saving time for administrative reviewers and learning designers. The final call stays with a person, since baseline false positives needed manual verification and the planned workflow supports review cycles with a [[human-in-the-loop-ai|human in the loop]].

## What this means for practice
- **Institutional leaders.** Fund this as a review aid with human sign-off, and ask for error rates against manual review before claiming workload savings.
- **Instructors.** Write approvals and exceptions explicitly into the course profile, since the prototype only occasionally noticed a stated approval.
- **Instructional designers.** Expect a first pass to over-flag, and budget time for false positives instead of treating the report as a to-do list.
- **Educational technology developers.** Route weightings, counts and structural rules to deterministic code, give each rule its own agent, and log repeated runs to catch drift.

## Limitations
- One published, anonymized course profile plus three hand-built test cases, so coverage of policy requirements is narrow.
- Analysis was qualitative: correctness was judged by manual comparison, with no precision or recall figures reported.
- Three runs per case were enough to spot inconsistency, not to quantify how often it occurs.
- The deterministic layer and the agentic workflow are designed but not implemented, so the hybrid claim is untested.
- An external, API-based model introduces drift risk that a single evaluation cannot capture.

## Citation

Tan, X., Bakharia, A., Li, L., & Zhou, H. (2026). [*Towards AI-assisted validation of university course profiles: A work-in-progress framework for policy compliance*](https://doi.org/10.65106/apubs.2026.3317). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 837–841).
