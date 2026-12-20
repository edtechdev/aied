---
title: "AI-assisted data extraction for systematic reviews in education"
created: "2026-12-20T04:05:00-05:00"
updated: "2026-12-20T04:05:00-05:00"
published: "2026-09-17"
type: article
authors: ["Schroeder, N.", "Jaldi, C. D.", "Zhang, S.", "Yamoah, K."]
venue: "Educational technology research and development"
doi: "10.1007/s11423-026-10710-2"
source_url: "https://doi.org/10.1007/s11423-026-10710-2"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [benchmark]
discipline: [learning sciences]
audience: [researchers, educational technology developers]
technology: [llm, human-in-the-loop-ai]
sources: ["raw/papers/schroeder-ai-assisted-data-extraction-systematic-reviews-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [human-in-the-loop-ai, llm, meta-analysis-systematic-review]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Schroeder et al. (2026) tested whether [[llm|large language models]] can extract data for a [[meta-analysis-systematic-review|systematic review]] in education without losing accuracy. Using an existing scoping review of 112 studies on pedagogical agents, the team compared two rounds of extraction against human coding: a pilot with three chat interfaces and eight sources, and a main study with three free API models and the full corpus of 112 studies, extracting 24 variables per study (nine explicit and 15 derived). Across both rounds, models handled explicitly stated details reasonably well but were much weaker when they had to categorize or infer data from predefined schemes, and agreement with human coders stayed well below levels accepted for research synthesis. Their conclusion is not that the tools are useless but that full automation is not defensible: they document the error patterns, then build and describe AIDE, a free open-source tool that requires a human to validate every extracted data point before it enters the coding form. The evidence base is one review's dataset, three models per round, and anecdotal rather than measured time savings.

## Key Findings

1. **Accuracy depended on what was extracted.** Models handled explicit details better than variables requiring a predefined category.
2. **Agreement with human coders fell short.** The best model matched the human coder on 72.14% of extracted values, and chance-corrected agreement stayed low.
3. **High precision masked weaker recall.** Models were usually right when they answered, but missed values the human coder found and sometimes called a present value absent.
4. **Errors leaned toward wrong values.** Models more often returned inaccurate data than said information was not reported, reaching 39% inaccurate extraction for the weakest model on derived variables.
5. **Prompt and model sensitivity limits generalization.** The authors discourage model-versus-model claims because results shift with prompts, settings, and model families.
6. **The remedy is mandatory validation.** AIDE requires a person to accept or edit each value, shows the model's source, and jumps to the cited page; a "record all" shortcut was omitted.
7. **Oversight is treated as permanent.** Even at 90% accuracy, the authors would not advise adopting LLM-extracted data without human validation.

## What the two studies measured

The pilot (spring 2024) compared Claude 2.1, ChatPDF, and GPT-4 on four journal articles and four conference proceedings about virtual characters in K-12 education. Each model extracted the same 24 variables — nine explicit and 15 derived. Simple agreement with the human coder was highest for Claude (84.90% overall, 93.06% on explicit variables, 80.00% on derived), followed by GPT-4 (74.48%) and ChatPDF (65.63%).

The main study (late 2024) used three free API models — Gemini 1.5 Flash, Gemini 1.5 Pro, and Mistral Large 2 — on 112 studies from a published scoping review of pedagogical agents. Gemini returned results for all 112. Mistral returned 103, three incomplete and one somewhat irrelevant; non-returned studies counted as non-matches, lowering Mistral's scores. Exact-match agreement across all 24 variables was 72.14% for Gemini 1.5 Pro, 71.13% for Gemini 1.5 Flash, and 62.28% for Mistral; accurate-match figures were 75.78%, 73.33%, and 66.44%.

## Where the models actually failed

For explicitly stated variables, exact-match agreement reached 83.23% (Gemini 1.5 Pro), 81.55% (Gemini 1.5 Flash), and 71.43% (Mistral Large 2); for derived variables requiring categorization it fell to 65.48%, 64.88%, and 56.79%. Precision stayed high — 0.89 to 0.95 for explicit variables, 0.90 to 0.92 for derived — while recall ranged from 0.67 to 0.88 and 0.58 to 0.70.

Inaccurate extraction ran from 7% (Gemini 1.5 Pro, accurate match, explicit data) to 39% (Mistral Large 2, exact match, derived data), and models said a variable was "not reported" 3% to 8% of the time when the human had extracted it. Chance-corrected agreement sat between 0.12 and 0.41 across the main analyses. They place this beside a large psychology study in which 20% of 186 variables failed to reach acceptable accuracy and 46% had mixed accuracy.

## AIDE and the human-in-the-loop workflow

The authors distinguish AI-in-the-loop work, where AI does the bulk and a human validates, from [[human-in-the-loop-ai|human-in-the-loop]] work, where humans do the bulk and AI supplements; the former fits data extraction. For a [[meta-analysis-systematic-review|systematic review]], AIDE enforces that sequence: the model makes a first pass on every field, and a researcher confirms or corrects each one before recording. The first version was a local R package; feedback identified three limitations: R was an obstacle for non-R users, API endpoints were hard-coded, and regex parsing failed on models that did not follow the schema.

The web version uses structured JSON outputs, stores API keys in session storage, and keeps per-item validation. Pressing Source shows the model's reasoning and scrolls the PDF to the cited page. The authors declined a "record all" button because models are not accurate enough for full automation, and they recommend reporting the software, model, and extent of validation.

## What this means for practice

- **Researchers.** Treat an [[llm|LLM]] as a pointer to source text, not a coder. Validate every extracted value against the PDF and report the software, model, and extent of validation.
- **Educational technology developers.** Build tools around per-item confirmation, visible source or rationale, and navigation to the cited passage; do not add a shortcut that bypasses validation.
- **Faculty developers.** Train review teams in the failure modes the study documents: derived categories, omitted values, and confident wrong answers.
- **Administrators.** Treat time savings as a hypothesis, not a budget line; the authors report only anecdotal evidence and call for measuring time, workload, and usability.

## Limitations

- Two studies use one review's dataset of 112 studies on pedagogical agents; the models were specific 2024-era systems and may not transfer to current models or fields.
- The pilot used eight sources, and the main study compares against one human coder rather than a double-coding design.
- Mistral Large 2 returned results for 103 of 112 studies; missing studies counted as non-matches, lowering its scores.
- Prompts were written as an average researcher might write them rather than optimized per variable; prompt tuning may cost more time than it saves.
- Time savings, usability, and perceived value are anecdotal, with no trial comparing AIDE with human-only extraction.

## Citation

Schroeder, N., Jaldi, C. D., Zhang, S., & Yamoah, K. (2026). [AI-assisted data extraction for systematic reviews in education](https://doi.org/10.1007/s11423-026-10710-2). *Educational Technology Research and Development*.
