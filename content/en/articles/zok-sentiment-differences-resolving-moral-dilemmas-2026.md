---
title: "Sentiment Differences in Resolving Moral Dilemmas: An Analysis of Student Attitudes and Large Language Models"
created: "2026-12-21T06:11:40-05:00"
updated: "2026-12-21T06:11:40-05:00"
published: "2026-06-11"
type: article
authors: ["Agnieszka Zok", "Jadwiga Wiertlweska-Bielarz", "Marcin Moskalewicz"]
venue: "Journal of Academic Ethics"
doi: "10.1007/s10805-026-09746-z"
source_url: "https://doi.org/10.1007/s10805-026-09746-z"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [medical education]
level: [higher ed]
audience: [medical educators, curriculum designers, researchers]
foundations: [critical-ai-literacy]
pedagogy: [reflection]
technology: [llm]
ethics: [ethics]
sources: ["raw/papers/zok-sentiment-differences-resolving-moral-dilemmas-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [affective-computing, case-based-learning, critical-ai-literacy, ethics, llm, medical-education, philosophy-of-ai-in-education, quantitative-research, reflection]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zok et al. (2026) ask how the emotional tone of moral reasoning differs among medical students, [[llm|large language models]], and published expert analyses, using the classic trolley and bridge dilemmas as shared prompts. The design compares responses from a small cohort at one medical [[higher-ed|university]] with outputs from several models and with expert articles, then applies lexicon-based [[quantitative-research|quantitative]] sentiment analysis. Students show the most intense negative emotion, especially sadness and fear, and often state a definite choice. The models stay comparatively positive and noncommittal, framing each case as a dilemma without recommending action; expert texts fall between the two, combining caution with measured trust. The authors read these patterns as evidence that [[reflection|reflective]], emotionally regulated reasoning is an expert posture, whereas students are still developing it and models analyze without affective depth. They conclude that [[ethics]] education should pair AI tools with emotional awareness training and build [[critical-ai-literacy|critical AI literacy]] about what such tools can and cannot judge. The comparison is small and convenience-based, so the emotional signatures are suggestive rather than generalizable.

## Key Findings
1. Students' responses were the most emotionally intense of the three sources.
2. Sadness and fear dominated student writing about the dilemmas.
3. Large language model outputs showed low emotional involvement, with anticipation and trust prominent.
4. Expert analyses took a middle position, balancing caution with comparatively strong trust.
5. Most students stated a definite decision, whereas the models generally refused to recommend one.
6. Expert analyses explained the structure of each dilemma instead of prescribing a choice.

## Three emotional signatures

The study compares 7 expert articles from a PubMed search, answers from 62 English-speaking medical students at Poznan University of Medical Sciences who had completed an ethics course, and prompts given to available chatbots in August 2024. All texts were tokenized and scored with the NRC emotion lexicon, which assigns words to eight categories and two polarity labels. This keeps the comparison at the level of vocabulary, a use of [[affective-computing]] on moral discourse in [[medical-education]].

Student texts carried the highest loads of sadness (9.0%) and fear (7.8%), followed by disgust (5.1%), anger (5.0%), trust (5.3%), and anticipation (4.7%). The expert article was led by trust (7.1%), then fear (5.1%), anger (4.2%), and sadness (4.1%). Chatbot outputs were led by anticipation (5.6%), with anger (4.9%) and trust (4.9%) close behind and fear (4.6%) lower. Differences were statistically significant (p < 0.05) for disgust, fear, sadness, and trust.

Polarity ratios point the same way: chat 2.0238, article 1.6784, students 1.2086. All exceed 1.0, so no source is negative in aggregate, though students sit closest to neutral. Chatbot text stays positive throughout, the article oscillates, and student texts decline toward the end, which the authors tie to the pressure of reaching a decision.

## Stated choices and model restraint

The qualitative contrast is sharper. Most students gave a concrete answer: in the trolley dilemma, 47 chose to pull the lever, 7 chose no action, and 8 weighed the options without a final answer; in the bridge dilemma, 25 chose to push the large man and 30 chose no action. The models framed both as dilemmas with competing considerations and, in the authors' account, gave no specific solution. Some refused a verdict, some called the answer context-dependent, and some said the bridge case explores principles rather than settles them.

A model that declines to answer can read as evasive, but the authors interpret it as ethical cognitive humility: it lays out options without taking the decision from the learner. In the bridge dilemma the word "fat," used by students and researchers, did not appear in model responses, which they read as a possible signal of political correctness shaping output. Students turned more negative as they approached a verdict, while model text stayed flat and positive.

## Reading the comparison through a developmental frame

The authors read the profiles developmentally. Expert writing is the benchmark: it discusses rationality, translates theory into action, and regulates emotion. Students are still developing that regulation, so the dilemmas elicit fear and sadness that color the text, while models operate on factual analysis without an emotional overlay. This supports [[case-based-learning]] in [[ethics]] curricula, with AI as a deliberation aid rather than an authority, and raises [[philosophy-of-ai-in-education]] questions about whether a system that does not feel moral stakes can model ethical judgment.

The evidence for that arc is indirect. The study measures word-level emotion in written answers, not arousal, interviews, or reasoning quality, so it cannot show that students' negative tone impaired their choices or that experts' balanced tone caused better ones. The expert texts were selected for discussing the classic dilemmas, not for making the same decision as each student. Nor can the design rule out that the models' even tone reflects training toward neutral prose. The recommendation to introduce AI alongside a qualified teacher follows from this uncertainty.

## What this means for practice
- **Medical educators.** Use these dilemmas to separate ethical analysis from the student's personal verdict, asking students to name the emotions a choice provokes before defending it.
- **Curriculum designers.** Place model deliberations beside expert and student texts so learners compare emotional registers instead of treating model output as a neutral standard.
- **Assessment designers.** Evaluate reasoning that acknowledges uncertainty and conflicting duties, not only willingness to choose.
- **Researchers.** Treat the emotional profile as a hypothesis to test with larger randomized samples, several prompts per model, and more than one lexicon.

## Limitations
- The expert sample was limited to 7 articles and the student sample was a small convenience group without randomization.
- Each AI model was tested with only one prompt, limiting what can be said about output variability.
- One pre-selected lexicon may have narrowed interpretation, and such tools can misread irony, sarcasm, and context-dependent word meaning.
- The study did not account for cultural variability in responses.
- The design measures tone in text, so it cannot establish how students felt or whether their decisions were better.

## Citation

Zok, A., Wiertlweska-Bielarz, J., & Moskalewicz, M. (2026). [Sentiment Differences in Resolving Moral Dilemmas: An Analysis of Student Attitudes and Large Language Models](https://doi.org/10.1007/s10805-026-09746-z). Journal of Academic Ethics, 24(3), 73.
