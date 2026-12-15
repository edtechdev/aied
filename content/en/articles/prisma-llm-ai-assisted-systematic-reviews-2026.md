---
title: "PRISMA-LLM: An Empirical Reporting Framework for AI-Assisted Systematic Reviews"
created: "2026-09-14T09:12:54-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [limitations-in-aied-research]
technology: [human-in-the-loop-ai, llm, prompt-engineering, rag]
ethics: [ai-use-disclosure]
sources: ['raw/papers/prisma-llm-ai-assisted-systematic-reviews-2026.md']
confidence: high
research_method: [bibliometric, secondary analysis]
audience: [researchers]
page_kind: [framework]
methods: [meta-analysis-systematic-review, research-methods-aied]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Zabaleta and Lin analyze SciLitBench, a corpus of hundreds of review-automation papers carrying thousands of annotation items, to show that [[meta-analysis-systematic-review|systematic review]] automation has shifted toward [[llm|LLM]]- and software-facing workflows while the information needed to audit those workflows is reported unevenly. Their central finding is a persistent accountability gap: since 2023, a large share of software/product papers reported no evaluation at all, compared with a much smaller share of LLM papers, and [[generative-ai|generative AI]] adoption in [[biology-education|life sciences]] and [[medical-education|medicine]] approached three-fifths in recent months. A second finding is that favorable assessments and unmet reliability requirements routinely coexist — about half of the positive-only LLM papers still reported at least one concern that the workflow fell below the bar required for its intended role. From these patterns the authors derive PRISMA-LLM, a three-layer framework that separates implementation disclosure from consequence-sensitive evaluation, and treat its five levels as disclosure tiers rather than risk tiers — a position that speaks directly to [[ai-use-disclosure|AI use disclosure]], [[human-in-the-loop-ai|human-in-the-loop AI]], and the wider problem of [[limitations-in-aied-research|reporting limitations]] in [[ai-assisted-educational-research|AI-assisted research]].

## Key Findings

1. Publication volume in review automation rose sharply after ChatGPT's release at the end of 2022, with a log-linear fit implying sustained monthly growth.
2. The corpus is concentrated in life sciences and medicine, which supplies about three-fifths of papers, followed by engineering and technology and social sciences and management; natural sciences and arts and [[humanities-education|humanities]] contribute very little.
3. Reporting richness — a descriptive index over five evaluation and limitation dimensions — averaged much lower for software/product papers since 2023 than for LLM papers or traditional, deep-learning, and BERT-oriented work.
4. Among papers published from 2023 onward, software/product-only papers had the lowest mean reporting richness and a large share reported no evaluation, while engineered, retrieval, adapted, or agentic LLM papers scored much higher and almost never reported no evaluation.
5. Across the method-complexity split in the latest rolling window, prompt-only LLM use was the most common mode, followed by software/product-only and engineered or structured LLM, with retrieval/adapted/agentic LLM, neural non-LLM, and rule or traditional ML far behind.
6. Model access remains overwhelmingly proprietary: most LLM usage relied on proprietary or hosted systems, a small share was mixed, and only a small fraction was open-weight, with no significant domain differences.
7. Among LLM papers with positive-only overall evaluations, about half reported at least one unmet high-bar concern; the share rose among positive-with-caveats and mixed/negative papers, while few descriptive or unclear papers did.
8. Limitation profiles differ by method: LLM papers more often reported an unmet high bar, parameter or prompt sensitivity, and limited validation, while software/product papers more often reported small or narrow data.

## Growth, Method Shift, and the Accountability Gap

SciLitBench provides a longitudinal view of how computational systems entered review practice. Publication counts were low and relatively flat for most of the corpus history, began rising around 2018–2019, and steepened after the public release of ChatGPT; the log-linear fit over January 2020 to June 2025 corresponds to the 4.7% monthly growth rate. The concentration in life sciences and medicine fits the longer history of [[meta-analysis-systematic-review|evidence synthesis]], where biomedical research generated the largest such literature.

Methodologically, the field moved from custom model-building, BERT, deep learning, traditional [[machine-learning|machine learning]], and rule-based systems toward [[llm|LLM]] and software products that use LLMs under the hood, such as Elicit and DistillerSR. Adoption also spread into review stages where errors can change the evidence base. The authors group stages into discovery/navigation, screening/selection (title-and-abstract screening, full-text screening, ranking), and evidence construction (data extraction, risk-of-bias or quality assessment, claim verification). In recent records, screening/selection and evidence construction account for a substantial share alongside discovery/navigation — automated outputs increasingly determine which studies are retained and what evidence is extracted from them. Domain-level LLM adoption in life sciences and medicine approached 60% in recent months, and mixed-domain records reached 70–80% in several recent windows.

Against that adoption curve, reporting has not kept pace uniformly. Software/product papers remain common but carry less paper-level evaluation and limitation detail, and the gap survives stratification by review stage: in screening and selection, software/product papers averaged 3.2 substantive evaluation items with 39.3% reporting none, whereas LLM papers averaged 7.3 items with a 3.8% no-evaluation rate. The authors read this as a practical accountability gap in which adoption can be straightforward even when the evidence needed to audit the adopted system is sparse. The analysis is descriptive, but it reframes [[research-methods-aied|research reporting]] as a precondition for audit rather than a stylistic nicety.

## Usefulness Is Not Adequacy for Delegation

The corpus separates two judgments that are easily conflated. Overall evaluations of LLM-assisted review automation were often favorable, yet favorable assessments did not imply that authors considered the systems adequate for unsupervised use. Among 118 LLM papers classified as positive only, 52% nevertheless reported at least one limitation indicating the workflow remained below the reliability or performance bar required for its intended role. The corresponding share was 67% among 57 positive-with-caveats papers and 79% among 38 mixed/negative papers; among the 35 descriptive or unclear papers the share was 14%. Because these are reported judgments rather than independent re-evaluation, they should be read as a recurring rhetorical pattern: "useful" is not the same claim as "adequate for delegation."

The same distinction appears in the limitation profiles. Prompt sensitivity is especially common in LLM papers (40%), while data scope remains prominent across both earlier and current approaches — small or narrow data was reported by 47% of traditional-ML papers and 52% of BERT papers. This matters for [[human-in-the-loop-ai|human-in-the-loop AI]]: a workflow may reduce screening burden or improve recall while still requiring verification at exactly the points where an error could alter the [[meta-analysis-systematic-review|evidence base]].

Reported performance evidence is heterogeneous rather than reassuringly clean. For screening and selection, median recall was 0.821 for custom ML/deep-learning/BERT/rule-based methods, 0.884 for LLMs, and 0.851 for software/products, while median precision was 0.742, 0.695, and 0.667 respectively. For data extraction, median recall was 0.769, 0.890, and 0.778, with median precision of 0.776, 0.881, and 0.678. Individual paper values span far wider ranges than these medians, and the comparison mixes different datasets, tasks, thresholds, and validation designs — an inventory of reported evidence, not a [[benchmark|benchmark]] comparison. The dispersion is precisely why the framework asks for task-specific performance together with the evaluation context needed to interpret it, and why [[hallucination-risk|failure modes]] and false positives/negatives belong in the results section rather than a passing mention.

## The Three-Layer Framework and Its Limits

PRISMA-LLM is organized to complement PRISMA 2020 rather than replace it. Its first layer is a universal checklist of 16 items (LLM-1 through LLM-16) covering system identification, task and disclosure level, inputs and document processing, prompts and settings, outputs and post-processing, human oversight, evaluation plan, processing counts, errors, limitations, reproducibility materials, and support and interests. Layer two is a five-level implementation-disclosure scheme: Level 1 off-the-shelf software; Level 2 prompt-only LLM use; Level 3 few-shot, structured, engineered, voting, ensemble, or LLM-as-judge workflows; Level 4 [[rag|retrieval-augmented]], adapted, fine-tuned, or single-agent workflows; Level 5 multi-agent or swarm systems. Each level accumulates the technical detail of the ones below it — from product and version at Level 1, through prompts and inference settings at Level 2, examples and schemas at Level 3, retrieval sources and parsing/chunking at Level 4, to agent roles, handoffs, termination, and cross-agent audit logs at Level 5.

Layer three is consequence-sensitive evaluation. Minimum evaluation breadth rises with implementation complexity, but implementation level is not a risk score. At any level, stronger validation is expected when AI outputs can change search retrieval, inclusion/exclusion, extracted evidence, risk-of-bias judgments, synthesis, or conclusions; when human verification is limited; when the system is proprietary or mutable; or when errors are difficult to reconstruct or reverse. An off-the-shelf product used to autonomously exclude records may therefore require more stringent validation than a [[agentic-ai|multi-agent]] system used only to draft text that authors fully check. This design choice is what separates implementation complexity from methodological risk, and it is why the authors insist on reporting task consequence, degree of human verification, system opacity, and reversibility explicitly.

The framework is positioned relative to adjacent proposals. PRISMA-S is the close precedent in recognizing that a technically consequential procedure requires dedicated detail; PRISMA-AI addresses reviews and meta-analyses of [[ai-technologies|AI systems]] in healthcare; PRISMA-trAIce covers AI-tool identification, human–[[student-ai-interaction|AI interaction]], performance evaluation, and limitations; PRISMA-DFLLM emphasizes domain-specific LLMs, [[llm-training-and-fine-tuning|fine-tuning]], and reproducibility; and L-PRISMA adds reporting for GenAI-assisted screening. PRISMA-LLM's distinguishing claim is that its graded levels derive from observed corpus patterns rather than expert deliberation alone.

The authors are explicit about the boundaries of their evidence. SciLitBench covers publications through June 2025, so 2025 results represent January through June; it is concentrated in life sciences and medicine and reflects the parent review's search and inclusion criteria. Reporting richness counts annotated evidence items, captures breadth with limited within-dimension depth, and is not a validated study-quality score. The complexity gradient may be confounded by study purpose, venue, task, publication year, or the fact that engineered workflows are more often themselves the object of method development. Crucially, paper-level absence of evaluation does not prove that no validation exists elsewhere — a product report, protocol, repository, or prior publication may carry it. And the checklist combines empirical observation with workflow experience and prior guidance without formal consensus development or prospective user testing. PRISMA-LLM is therefore not an official extension endorsed by the PRISMA Executive; it is a proposal offered for testing and revision. For [[ai-use-disclosure|disclosure]] practice in [[ai-education|AI in education]] and elsewhere, its practical contribution is a concrete vocabulary: what the system received and produced, what humans checked, where failures occurred, and how those failures could have affected the evidence base.

## What this means for practice

- **Researchers.** Disclose the workflow at the implementation level actually used — product and version at Level 1, prompts and inference settings at Level 2, retrieval sources and parsing or chunking at Level 4 — because 38.0% of software/product papers since 2023 reported no evaluation at all, against 9.3% of LLM papers.
- **Researchers.** Set validation by consequence rather than by tool complexity: an off-the-shelf product used to autonomously exclude records may need more stringent checks than a multi-agent system drafting text that authors fully verify, since the levels are disclosure tiers, not risk tiers.
- **Researchers.** Put failure modes and false positives and negatives in the results section rather than a passing mention: median screening precision was 0.667 for software/products, 0.695 for LLMs and 0.742 for earlier machine-learning methods, with individual papers spanning far wider ranges.
- **Researchers.** Name the human checks explicitly — who reviewed AI outputs, what proportion was independently checked, how disagreements were adjudicated, and who retained responsibility for consequential decisions.
- **Researchers.** Report parameter and prompt sensitivity (flagged by 40% of LLM papers in the corpus) alongside small or narrow data (45%) and limited validation (32%).

## Limitations

- **Corpus boundary.** SciLitBench covers publications through June 2025, so its 2025 results represent January to June only, and it is concentrated in life sciences and medicine — 548 of 888 papers (61.7%) — reflecting the parent review's search and inclusion criteria.
- **The reporting-richness index is descriptive.** Its 0-15 scale counts annotated evidence items, captures breadth with limited within-dimension depth, and is not a validated study-quality score.
- **Paper-level silence is not proof of absence.** A software or product paper that reports no evaluation may still have validation in a product report, protocol, repository or prior publication, so the 38.0% figure is a reporting pattern rather than an audit of practice.
- **No consensus development or user testing.** The checklist combines empirical observation with workflow expertise and prior guidance, and PRISMA-LLM is offered for testing rather than endorsed by the PRISMA Executive.

## Citation

Zabaleta, M. & Lin, B. (2026). [*PRISMA-LLM: An Empirical Reporting Framework for AI-Assisted Systematic Reviews*](https://arxiv.org/abs/2609.11559). arXiv preprint.
