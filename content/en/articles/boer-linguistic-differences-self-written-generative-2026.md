---
title: "Linguistic differences between self-written and generative AI-assisted student texts in Dutch bachelor CS education"
created: "2026-12-21T14:19:29-05:00"
updated: "2026-12-21T14:19:29-05:00"
published: "2026-03-16"
type: article
authors: ["Jan Willem Boer", "Howard Spoelstra"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-13939-9"
source_url: "https://doi.org/10.1007/s10639-026-13939-9"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [cs education, learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, researchers, assessment professionals, institutions]
foundations: [human-ai-collaboration]
pedagogy: [student-ai-interaction]
technology: [generative-ai, educational-nlp]
assessment: [ai-detection, academic-integrity]
ethics: [ai-misuse-learning-harm]
institutions: [governance]
sources: ["raw/papers/boer-linguistic-differences-self-written-generative-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-detection, ai-misuse-learning-harm, assessment-validity, cs-education, educational-nlp, generative-ai, governance, higher-ed, human-ai-collaboration, llm, quantitative-research, student-ai-interaction, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Boer and Spoelstra (2026) examined whether linguistic properties can distinguish self-written Dutch texts from texts written with [[generative-ai|generative AI]] assistance, and whether teachers can make the same judgment. First-year Dutch bachelor computer science students wrote short technical texts in self-written and ChatGPT-assisted conditions, and teachers classified random subsets. The authors compared readability, perplexity and sentiment using [[educational-nlp|educational NLP]] and tested classification with discriminant analysis. Self-written texts were easier to read and showed higher perplexity; contrary to expectation, AI-assisted texts carried more evaluative language. Automatic classification reached 94% accuracy on a holdout sample, while teachers were correct on most texts but mislabeled a substantial share of self-written work as AI-assisted. Multivariate tests were not significant after correction, so the results are best read as a proof of concept for [[ai-detection|AI detection]] rather than evidence for [[academic-integrity|academic integrity]] procedures. The study also speaks to [[ai-misuse-learning-harm|AI misuse]], [[governance|institutional governance]], [[student-ai-interaction|student-AI interaction]] and [[human-ai-collaboration|human-AI collaboration]], and it used a [[quantitative-research|quantitative]] experiment.

## Key Findings
1. Self-written texts were easier to read than texts produced with ChatGPT assistance, and readability showed the largest group difference.
2. Self-written texts had higher perplexity than AI-assisted texts, though the effect was smaller.
3. AI-assisted texts contained more evaluative language than self-written texts, reversing the direction predicted from earlier work.
4. A discriminant model using readability, perplexity and sentiment classified text origin with high accuracy in a holdout sample.
5. Teachers classified text origin less accurately than the statistical model and agreed only weakly with one another.
6. Teachers recognized self-written texts more reliably than AI-assisted texts, yet wrongly flagged a noticeable share of self-written texts as machine-assisted.
7. Measures suggested by teachers, namely text length, content-word density and personal pronouns, also differed between groups.

## How the linguistic markers behaved
T-Scan supplied length-normalized Dutch measures: the LiNT readability score, forward and backward trigram perplexity normalized for sentence length, and a density average of three evaluative-word measures. Because distributions were non-normal and covariance matrices unequal, the authors used Brunner-Munzel analyses. The multivariate test was not significant at the Bonferroni-corrected alpha of 0.0083 (p = .021), yet univariate follow-ups found effects on all three measures. Readability separated the groups most strongly (p̂″ = 0.043, p < 0.001), with self-writers producing "simpler" texts. Perplexity was higher for self-writers (p̂″ = 0.684, p = 0.008), while sentiment was higher for ChatGPT writers (p̂″ = 0.272, p = 0.001). A robust linear discriminant analysis on standardized values reached a classification reliability of 0.94 (CI [0.70, 1.00], κ = 0.88), with readability the largest coefficient. The sentiment reversal may reflect genre: students may stay neutral about technical work, while ChatGPT supplies evaluative epithets such as "crucial", "powerful" or "valuable". Lexical tools also miss irony and implied judgment.

## Where the signal breaks down
The high classification figure sits awkwardly beside the nonsignificant multivariate test. The authors suggest the discriminant function gains accuracy by combining correlated variables, and that a small sample may let it learn sample-specific features. They call the result a proof of concept. Preprocessing raises another concern: punctuation, capitalization and spelling were normalized in both conditions for T-Scan, but self-written texts contained more errors, so the intervention may have affected them disproportionately. One self-written text with almost no punctuation created a perplexity outlier and was removed. The ChatGPT condition mixed several authorship patterns, and prompts were not collected, so findings concern mixed authorship. Teachers saw spelling and grammar errors, sentiment and personal pronouns as signs of self-writing, and longer texts with richer vocabulary as signs of ChatGPT. Their accuracy ranged from 47% to 100% (M = 75.6%, SD = 12.3), with Krippendorff's alpha of 0.37.

## What the study adds
The study tests interpretable markers in [[undergraduate-education|undergraduate]] Dutch writing, where detection tools perform worse than in English and often depend on opaque [[llm|large language model]] detectors. It also compares automatic and human judgment on the same texts: the model outperformed teachers, while teachers' reasoning supplied features the initial model lacked. The exploratory round added text length, content-word density and personal pronoun density; with these, classification reliability was again 0.94, with ChatGPT texts longer and more content-dense and self-written texts using more personal pronouns. The authors also warn that English detectors can be biased against non-native writers, a risk not tested here, and that one student prompted ChatGPT to "write the text as if a first-year student had written it", showing that markers can be masked. The work therefore bears on [[assessment-validity|assessment validity]] in [[cs-education|computer science education]] and [[higher-ed|higher education]].

## What this means for practice
- **Instructors.** Do not read polished prose as proof of generative AI use, because self-written texts here were easier to read.
- **Assessment designers.** Build tasks that capture process, drafts and oral explanation, and avoid decisions based on detector output alone.
- **Assessment professionals.** Treat the classification result as preliminary: the wide confidence interval and uncollected prompts leave too much uncertainty for misconduct findings.
- **Institutions.** Keep linguistic detection out of formal integrity procedures until it is validated on local languages, genres and student populations.
- **Researchers.** Replicate with larger samples, collect prompts, vary text genres and test whether markers are biased against non-native Dutch writers.

## Limitations
- The study recruited 66 students though the power analysis called for approximately 100, which may inflate effect sizes.
- Participants were first-year students in one Dutch computer science program writing short technical texts; generalization to other programs, levels or genres is uncertain.
- ChatGPT use was unsupervised and prompts were not collected, so the ChatGPT condition mixed several authorship patterns and threatens internal validity.
- Initial writing skills were not measured, and preprocessing corrected spelling and punctuation that differed by condition.
- Teacher classification was exploratory, with 21 teachers and no feedback on individual texts; inter-rater agreement was low.
- The authors note that bias against non-native writers was not studied and that students can prompt ChatGPT to mimic student writing.

## Citation

Boer, J. W., & Spoelstra, H. (2026). [Linguistic differences between self-written and generative AI-assisted student texts in Dutch bachelor CS education](https://doi.org/10.1007/s10639-026-13939-9). Education and Information Technologies, 31(11), 3683-3702.
