---
title: "ChatGPT for Tailoring Software Documentation for Managers and Developers"
created: "2026-12-11T14:50:00-05:00"
updated: "2026-12-11T17:05:00-05:00"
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
---

> **Synthesis:** Bala, Sahling, Haase and Mendling (2025) asked ChatGPT-4 to rewrite three open-source documentation sets for two audiences, managers and developers, then had 25 practitioners rate the results. The manager versions were judged much better for managers and worse for technical readers, which is what the prompts asked for. The developer versions were judged about equal to the original for technical readers, not worse, so only one of the two audiences was demonstrably served. The readability metrics do not separate the two adapted versions at all, and the four significance tests reported all involve the manager version.

## Key Findings

1. **Restructuring was large and visible.** Amazon's original documentation had one paragraph and 420 words; the developer version averaged 22.67 paragraphs, 3.33 headers and 571.33 words, and the manager version 12.50 paragraphs and 479.08 words. Facebook's original ran to 1,857 words in 61 sentences, and its manager version to 562.42 words.
2. **Manager-adapted text was rated much better for managers.** On a five-point alignment item, the Amazon manager version scored 4.75 against 2.75 for the original, and the Euronym version 4.56 against 2.56.
3. **Manager-adapted text was rated clearly worse for technical readers.** The Facebook manager version scored 1.63 on technical alignment against 4.00 for the original; Amazon 2.50 against 3.88, and Euronym 2.56 against 3.22.
4. **Developer-adapted text held its own.** On the same technical-alignment item, the developer version scored above the original on two of three documents: Amazon 4.00 against 3.88, Euronym 3.56 against 3.22. It fell only on Facebook, 3.00 against 4.00.
5. **Only the manager version was tested.** The paper reports four significance tests, every one of them a comparison involving manager-adapted text. No developer-version comparison was tested, though the developer version is the one the paper says partly failed.

## Study Design & Method

The authors took three documentation sets — Amazon, Euronym and Facebook — and wrote one prompt template per audience. The manager template asked for a high-level overview, business benefits and no deep jargon; the developer template asked for technical specification, dependencies and the information needed to implement and modify the code. Both were zero-shot and derived from OpenAI's [[prompt-engineering|prompting guidance]]. Each template produced twelve versions per document, and the authors computed paragraph, header, list, sentence and word counts, plus the Coleman-Liau Index, Flesch Reading Ease and a difficult-word count using standard Python libraries. Code and data are on GitHub.

The expert survey drew 25 professionals, 12 managers and 13 developers, mostly aged 25 to 34 and mostly with three to ten years of experience. Each rater read one of the three originals at random, rated it on understandability, level of detail, alignment with management needs and alignment with technical needs, then rated the two adapted versions in randomized order. The survey also asked about factual errors, inconsistencies and omissions, and the paper does not report those answers.

## Only one audience was actually served

The paper's headline is that [[generative-ai|ChatGPT]] can tailor documentation for both audiences, with managers benefiting more. Its own tables support half of that and contradict the other half.

Start with the readability layer, which is one of the study's two pillars. If the two prompts had produced two different documents, the metrics should diverge between the developer and manager versions. They do not. The Coleman-Liau Index for Amazon is 10.66 in the original, 9.90 for developers and 9.91 for managers — a difference of one hundredth of a point between the two adaptations. Difficult words for Amazon: 71.00 original, 68.50 developer, 66.50 manager. For Facebook: 168.00, 89.50 and 88.50. Both adaptations moved the same distance in the same direction, and Flesch Reading Ease separates them only on two of three documents.

The paper describes the developer versions as scoring "consistently lower" on readability and the manager versions as the opposite. Table 2 shows both adaptations at nearly identical scores, lower than the original on two of the three indices. The quantitative layer therefore does not show audience tailoring at all; it shows paraphrase that simplified the text the same way twice.

The expert ratings do separate the two versions, and that is the study's real contribution: restructure a document for a non-technical reader and a non-technical reader rates it much better, while a technical reader rates it worse. That is a genuine and useful result about rewriting for an audience.

The developer half is where the evidence thins. The narrative says the original documentation was rated "better" for developers than the developer version, but the table shows the developer version at or above the original on two of three documents. And the paper never tests any developer comparison, so the claim that developer adaptation partly failed rests on one document's rating and no inferential test. The four tests it does report are all on manager text: Facebook technical alignment (p = .00015), Euronym manager alignment (p = .00039), Amazon technical alignment (p = .018) and Amazon manager alignment (p = .0027). The study demonstrates that a model can serve a non-expert audience it is explicitly aimed at; it does not demonstrate a two-way tailoring capability.

There is a second gap under the first. The survey asked raters about factual errors, inconsistencies and omissions relative to the source, which is the question that matters for documentation, and no result for those items appears. Without it, the study measures presentation and not accuracy, and a documentation team reading it cannot tell whether the adapted text is true about the software, which is the judgment [[ai-literacy|AI literacy]] has to supply when the tool will not.

## Connection to the broader knowledge base

This is the only study in the [[technical-and-professional-writing|technical and professional writing]] cluster that treats audience adaptation as the object rather than a by-product. The others measure whether students can write a report that is accurate about a system; this one measures whether a model can rewrite an existing document for a different reader. The two questions meet at the same place: presentation is the layer a model handles well and accuracy is the layer that decides whether the document is any use.

It also bears on [[writing-education|writing education]]'s genre claim. The genre here is software documentation, whose conventions the model reproduces readily — headers, lists, summaries, a closing takeaway for the manager version. What the study cannot show is whether the rewritten document says the same thing as the original, because the authors asked that question and did not report the answer.

## What this means for practice

- **Technical writers.** Treat audience rewriting as a real capability with a real limit: a model can move a document toward a named reader, and it will do so by simplifying, which costs the technical reader detail.
- **Documentation managers.** Ask for correctness review alongside any adapted version. This study's raters were asked about factual errors and the results were not published, so no evidence here supports shipping adapted text unreviewed.
- **Instructors.** Use the study as a worked case of why one prompt per audience is not a design. The two prompts produced near-identical measured text, which is the pattern to look for in students' own attempts.
- **Prompt designers.** Specify the reader and the retained content, not only the register. The manager prompt asked for the "why" and "what"; nothing in either prompt asked the model to preserve every technical fact.

## Limitations

Three documents from open-source projects, 25 raters split 12 and 13, single items per rating dimension and no reliability statistic. Raters knew which version they were reading, so the manager-version advantage carries demand characteristics that a blind design would remove. Twelve generations per document are averaged, which stabilizes the text metrics but says nothing about how much the twelve varied. Readability indices are proxies for difficulty, and the paper concedes that the developer versions' lower scores may reflect technical vocabulary rather than worse prose. The four reported t-tests are a subset of the comparisons the design implies, with no correction for multiple testing, and three documents are too few to tell a per-document reversal from noise.

## Citation

Bala, S., Sahling, K., Haase, J., & Mendling, J. (2025). *ChatGPT for Tailoring Software Documentation for Managers and Developers*. In L. Marchesi et al. (Eds.), XP 2024 Workshops, LNBIP 524 (pp. 103–109). Springer. https://doi.org/10.1007/978-3-031-72781-8_11
