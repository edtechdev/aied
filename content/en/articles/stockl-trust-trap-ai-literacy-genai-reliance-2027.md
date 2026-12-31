---
title: "The Trust Trap: Why High Perceived AI Literacy Does Not Prevent GenAI Reliance"
created: "2026-12-31T07:05:00-05:00"
updated: "2026-12-31T07:05:00-05:00"
published: "2027-01-01"
type: article
authors: ["Melanie Raphaela Stöckl", "Martin Brehmer", "Clemens Sauerwein"]
venue: "Proceedings of the 60th Hawaii International Conference on System Sciences"
source_url: "https://hdl.handle.net/10125/113656"
sources: ["raw/papers/stockl-trust-trap-ai-literacy-genai-reliance-2027.md"]
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [mixed-methods-research]
discipline: [information technology]
level: [higher ed]
audience: [instructors, assessment designers, researchers]
foundations: [ai-literacy, critical-ai-literacy]
pedagogy: []
technology: [generative-ai]
assessment: []
institutions: []
ethics: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-31"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Stöckl et al. (2027) examine how students' perceived [[ai-literacy|AI literacy]] and trust shape their evaluative engagement with [[generative-ai|generative AI]] outputs in project management tasks. The mixed-methods experiment presented 68 students with three dialogs: one containing fabricated facts, one containing a logical inconsistency, and one correct output. Students reported moderately high perceived AI literacy, yet many adopted outputs without evaluative engagement, and 117 task-specific chat logs from a subsample of 46 students showed that most relied on their first prompt and first response without revision. The study argues that perceived AI literacy and trust can coexist with limited [[critical-ai-literacy|critical evaluation]] and continued reliance despite [[hallucination-risk|hallucinations]].

## Key Findings

1. **Trust was lower for flawed outputs but remained relatively high.** Trust was lowest for the fabricated-facts dialog and highest for the correct dialog, yet students still rated the fabricated dialog as relatively believable.
2. **Most students relied on the first output.** In 77 of 117 chat logs (65.8%), participants relied on their initial prompt and first GenAI response without revision.
3. **Flawed dialogs did not substantially change interaction behavior.** The share of single interactions was similar across the fabricated, inconsistent, and correct conditions.
4. **Critical scrutiny was rare.** Only a few participants explicitly questioned GenAI outputs; some reinforced or adopted hallucinated information, and some delegated reasoning to the tool.
5. **Practical AI competence predicted trust and reliance, not scrutiny.** The "apply AI" dimension of perceived AI literacy was associated with trust and reliance, while other dimensions were not associated with critical scrutiny.

## Study design

The authors recruited 68 students from two universities in two European countries and asked them to complete project management tasks with GenAI. Each student encountered three fixed dialogs: T1 included partially fabricated results and a made-up reference; T2 included a logical inconsistency about a minimum viable product; T3 was factually and logically correct. Participants rated trust in each dialog at the pretest, completed the task phase, and rated overall post-task trust.

The quantitative analysis examined perceived AI literacy, intervention-specific trust, overall trust, and reliance. From the initial sample, 22 invalid chat exports were excluded; the final behavioral dataset comprised 117 valid task-specific chat logs from 46 participants. Two researchers independently coded the logs for interaction type, including single interactions, refinement requests, formatting changes, and critical scrutiny.

## What this means for practice

- **Instructors.** Do not treat self-reported AI literacy as evidence that students will critically evaluate outputs; design tasks that require verification and justification.
- **Assessment designers.** Make evaluative engagement visible in [[higher-ed|higher education]] tasks, for example by asking students to identify and correct plausible but flawed AI output.
- **Researchers.** Measure trust and reliance alongside perceived AI literacy, and use behavioral logs rather than self-report alone; [[automation-bias|automation bias]] can persist when students believe they are capable users.

## Limitations

The study is a controlled task experiment with 68 students from two European universities and a specific project management context. The sample is not representative, and the behavioral analysis covers 46 participants with valid chat exports. The dialogs were author-created rather than naturally occurring, and self-reported trust and AI literacy do not establish how students behave across longer real-world tasks. The paper shows a gap between perceived literacy and observed evaluation, not a proven intervention to close it.

## Citation

Stöckl, M. R., Brehmer, M., & Sauerwein, C. (2027). [*The Trust Trap: Why High Perceived AI Literacy Does Not Prevent GenAI Reliance*](https://hdl.handle.net/10125/113656). In *Proceedings of the 60th Hawaii International Conference on System Sciences*.
