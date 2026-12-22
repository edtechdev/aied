---
title: "AI-Assisted Analysis of PowerPoint Slides: A Methodological Approach to Decolonising Business Education"
created: "2026-12-21T22:45:53-05:00"
updated: "2026-12-21T22:45:53-05:00"
published: "2026-07-21"
type: article
authors: ["Timothy Groves", "Jordan Allison", "Omar El Masri"]
venue: "Journal of Educational Computing Research"
doi: "10.1177/07356331261468611"
source_url: "https://doi.org/10.1177/07356331261468611"
evidence_context: educational
page_kind: [design case, framework]
research_method: [design and evaluation study, thematic analysis]
methods: [qualitative-research]
discipline: [business education]
level: [graduate, higher ed]
audience: [administrators, instructors, researchers]
foundations: [curriculum-design]
pedagogy: [critical-pedagogy]
technology: [generative-ai]
ethics: [bias-mitigation]
sources: ["raw/papers/groves-assisted-analysis-powerpoint-slides-methodological-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [bias-mitigation, business-education, critical-pedagogy, curriculum-design, generative-ai, human-ai-collaboration, llm, prompt-engineering, qualitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Groves, Allison and El Masri (2026) ask how a reproducible AI-assisted workflow could identify and audit colonial markers in MBA lecture slides, and they answer by building and testing one. In a sequential three-stage design at a single UK [[higher-ed|university]], eight educators produced a [[qualitative-research|qualitative content analysis]] of two MBA slide repositories while [[generative-ai]] models read the same decks; a comparative thematic synthesis of the two streams produced seven colonial markers, from language and terminology to case study and example bias. The markers were then operationalized in a low-code Langflow prototype that proved fragile, and rebuilt as a LangChain-Python pipeline adding optical character recognition, automated reporting and structured data output. AI themes converged substantially with expert readings, with educators supplying context the model missed, and two program leads who saw sample reports described them as accessible prompts for [[curriculum-design|curricular review]] rather than verdicts. The authors frame the tool as an augmentative diagnostic for [[critical-pedagogy|critical curriculum work]], warn that biased training data and prompt wording can reproduce what the audit targets, making [[bias-mitigation]] a design requirement, and offer no quantified reliability or effectiveness evidence.

## Key Findings

1. Seven colonial markers were derived from a comparative synthesis of expert analysis and AI analysis of MBA lecture slides.
2. AI-generated themes converged substantially with expert-identified themes even where the two streams used different labels.
3. Educator readings routinely exceeded AI outputs by supplying disciplinary context and structural explanation the model omitted.
4. The Langflow prototype surfaced plausible markers but produced imprecise slide citations, surface-level claims and lost chat histories.
5. The LangChain-Python rebuild addressed those failures through optical character recognition, normalized slide numbering, persistent storage and automated PDF and CSV reports.
6. Program leads received the reports as non-judgmental starting points for staff reflection on gaps and representation.
7. The evaluation rests on one institution, a small review team and two program leads.

## Reading slides as sites of coloniality

The paper treats the lecture slide deck as a durable curricular artifact rather than a neutral delivery format: slides package, stabilize and reproduce theoretical commitments, so the languages, examples, imagery and reading lists they carry become inspectable evidence. Reviewers from business, computing, education and criminology examined slide structure, theoretical framing, case selection, referencing and assumptions about prior knowledge without a predefined coding scheme. The resulting framework of seven markers, covering language and terminology, inclusivity and representation, capitalist and economic focus, Eurocentrism and Western dominance, epistemological dominance and knowledge production, historical context and oversight, and case study and example bias, extends Govender and Naidoo's account of epistemic renewal. Each marker carries subthemes, for instance English dominance, single-sided narratives, capitalism as default and geographical bias in examples, which is what makes the construct usable in a [[prompt-engineering|prompt]]: the model receives named categories instead of an open invitation to comment on coloniality.

## Where the model agreed, and where educators supplied the rest

Convergence was often close in substance and loose in wording. On a capital investment appraisal deck, the model flagged the emphasis on Net Present Value as a Western-centric preference for financial metrics; the educator agreed and located the assumption within critical accounting and decolonial economics. On project appraisal, the model read a top-down compliance with established business practice while the educator traced wider costs to development assumptions about local contexts. On personal development slides the model reported no explicit colonial terminology, and the educator agreed that the material did not yield to a decolonial reading, a useful case of appropriate restraint. On case examples, the model noticed Western companies and cities; the educator moved from representation to material consequence, noting that hybrid working is not equally available to students shaped by colonial legacies. Pattern recognition in the [[llm]] supplied breadth, while [[human-ai-collaboration]] supplied depth, and the authors treat that division as the point rather than a defect.

## Engineering for reproducibility, then testing reception

The Langflow prototype failed on image-based slides that yielded no machine-readable text, on irregular slide numbering that broke citations, and on chat histories cleared after each run, forcing manual copying. The rebuilt pipeline converted decks to PDF with a headless LibreOffice instance, fell back to OCR through pytesseract, and stored page-tagged text. Because long context shrank model output, feedback was generated one marker at a time, then reformatted into structured JSON by a smaller model, parsed into a dataframe and exported as CSV alongside a PDF report. Temperature was fixed at 0 for the final pipeline after a prototype run at temperature = 0.1, a trade-off the authors acknowledge between determinism and interpretive range. The [[qualitative-research|qualitative]] evaluation with two program leads found reports readable and non-threatening, though both described decolonizing activity in their [[business-education|business school]] as negligible, sporadic and superficial.

## What this means for practice

- **Instructors.** Use an audit report as a starting point for reviewing your own decks, checking examples, terminology and reading lists rather than treating flagged slides as findings of wrongdoing.
- **Curriculum designers.** Embed marker-based sweeps into periodic module review, and budget time for the interpretation the tool cannot supply.
- **Administrators.** Commission audits as diagnostic infrastructure, since program leads reported that decolonizing work depended on individual initiative and sparse institutional guidance.
- **Researchers.** Report agreement between human and AI coding explicitly, and test workflows across institutions before claiming scale.

## Limitations

- The evidence comes from one institution, two MBA slide repositories and a review team of eight, with no comparison condition.
- No formal inter-rater reliability statistics were calculated, so the consistency of manual coding is unquantified.
- Outputs depend on the human-designed framework and prompts, and the model assigned the same slide to several markers while truncating analysis of dense material.
- Fixing temperature at 0 improved reproducibility but may have suppressed subtle or ambiguous readings.
- The user evaluation involved two program leads and illustrative report extracts only, with markers 4, 6 and 7 not displayed.

## Citation

Groves, T., Allison, J., & El Masri, O. (2026). [AI-Assisted Analysis of PowerPoint Slides: A Methodological Approach to Decolonising Business Education](https://doi.org/10.1177/07356331261468611). Journal of Educational Computing Research, 64(8), 2307-2337.
