---
title: "ChatGPT for Tailoring Software Documentation for Managers and Developers"
source_url: "https://doi.org/10.1007/978-3-031-72781-8_11"
created: "2026-12-11T14:50:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
published: "2025"
sources: ['raw/papers/chatgpt-software-documentation-audience-2025.md']
confidence: low
contributors: [editor]
evidence_context: educational
discipline: [writing education]
methods: [mixed-methods-research]
research_method: [design and evaluation study]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Bala et al. (2025) asked [[generative-ai|ChatGPT-4]] to rewrite three [[open-source|open-source]] documentation sets for two audiences, non-technical managers and developers, using a short prompt for each, then had 25 practicing managers and developers rate the originals and the rewrites. The manager versions were rated clearer, better suited to managers and worse for technical readers, as the prompts intended. The developer versions were not better than the originals for developers and for one set were worse, so only the manager audience was demonstrably served. Standard readability scores moved in the intended directions but barely differed between the two adapted versions while the human ratings diverged. The test is small: one model, one prompt per audience, three documents and a narrow panel of raters. The authors read the readability gap as evidence that formulas are no proxy for audience fit, and that a prompt for one reader can make a document worse for another.

## Key Findings

1. **Rewriting for managers worked.** Managers rated the adapted versions clearer, better detailed and better aligned with their needs than the originals on every rating scale they used.
2. **Rewriting for developers did not improve them.** Developers rated the adapted versions no better than the originals, and for one documentation set rated them worse.
3. **Readability scores could not tell the versions apart.** Manager and developer adaptations scored almost identically on standard readability measures, though their audiences' ratings diverged sharply.
4. **Structure was the visible gain.** The model turned flat or single-paragraph documents into headed, bulleted texts and added a takeaway summary at the end of the manager versions.
5. **The prompts steered both versions.** Both adaptations were rated more manager-friendly than the originals, whether or not that was the audience the prompt had targeted.
6. **A small panel of practitioners did the judging.** Twenty-five professionals compared each version with the source, and the reported tests of significance all involve the manager version.

## What was asked of the model

The authors took three open-source software documentation sets, from projects labeled Amazon, Euronym and Facebook, and rewrote each with ChatGPT-4. Two templates were used: one told the model the audience was non-technical managers, to avoid technical jargon and focus on why and what; the other told it the audience was developers, to highlight specifications, dependencies and technical detail. Each prompt was run a dozen times per audience per project, giving twelve versions of each. Three readability formulas were computed for every version, and the results were compared with the originals.

A survey then recruited 25 working professionals, 13 developers and 12 managers, mostly aged between 25 and 34. Each read one of the three originals and rated its understandability, level of detail, and fit for managerial and for technical readers, then read the two adapted versions in randomized order and rated them on the same scales, with additional questions on factual errors and omissions.

## What the ratings showed

The originals were judged better suited to developers than to managers. Both adapted versions, however, were rated better suited to managers than the originals were, the authors suggest because the model made them easier to read overall. For technical readers, the improvement was smaller and, in the Facebook documentation, reversed: developers rated that adapted version worse than the original. On detail, developers rated the adapted versions lower than the originals. In short, the manager rewrite delivered for its audience; the developer rewrite neither improved on the original for technical readers nor preserved its level of detail.

The text measurements tell a similar but blunter story. Manager versions were shorter, with fewer paragraphs, more headings and bullets, and lower difficulty scores. Developer versions scored as harder than the originals, which the authors say may signal technical jargon rather than worse [[writing-education|writing]]. Crucially, the manager and developer versions scored almost identically on every readability formula even though raters judged them very differently. The formulas measured the wrong thing for this purpose.

The significance tests reported concern only comparisons involving the manager version: it was rated less aligned with technical readers in the Facebook documentation, more aligned with managers in the Euronym and Amazon documentation, and less aligned with developers in Amazon.

## Why the manager version worked and the developer version did not

The manager prompt asked the model to drop jargon, condense, and lead with purpose; the adaptation it produces is largely a matter of restructuring and shortening, which the model does well. The developer prompt asked for more technical substance, and the model could not add what the original had omitted; it restructured the text and lost detail. Readability formulas reward shorter sentences and simpler words, so they registered the manager rewrite but were blind to the loss of technical content. For anyone teaching or commissioning documentation, the lesson is to judge an adapted document with its intended readers, not with a readability score, and to expect audience prompts to work asymmetrically: a model can translate down well, but it is a weaker instrument for adding depth.

## What this means for practice

- **Instructors.** Run the same document through two audience prompts and have students defend which version serves which reader; grade the argument, not the grade-level score.
- **Instructional designers.** Use readability metrics as a screening signal only, and build a [[rubrics|rubric]] that asks whether the technical content a specialist needs has survived.
- **Technical and professional writing leads.** Keep a human technical author on any developer-facing rewrite; the study found the model adds polish but can drop detail.
- **Researchers.** Twenty-five raters, three documents and one prompt per audience is a pilot; a blinded, larger panel with several prompts is needed before generalizing.

## Limitations

- Three short open-source documents, one model version and one prompt per audience.
- The twelve versions per audience came from repeating the same prompt, not from varied prompts.
- Twenty-five raters, most in one age band, with the authors reporting significance only for the manager-version comparisons.
- Raters saw the original and both adaptations, and the paper does not describe blinding them to which version was machine-written.
- Manager versions were much shorter and more formatted than the originals, so length and format are tangled with audience fit.
- The study is a short workshop paper with a low stated confidence; the ratings are practitioner judgments, not tests of whether readers understood more.

## Citation

Bala, S., Sahling, K., Haase, J., & Mendling, J. (2025). [*ChatGPT for Tailoring Software Documentation for Managers and Developers*](https://doi.org/10.1007/978-3-031-72781-8_11). In L. Marchesi et al. (Eds.), XP 2024 Workshops, LNBIP 524 (pp. 103–109). Springer.
