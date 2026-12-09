---
title: "Is Generative AI Reshaping Research Topics? Evidence from Fifteen Years of Learning Analytics"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-09T04:00:05-05:00"
type: article
authors: ["Harish, A.", "Borchers, C."]
published: "2026"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.09276"
foundations: [history-of-aied]
technology: [generative-ai, learning-analytics]
level: [higher ed]
audience: [researchers]
research_method: [bibliometric]
page_kind: [synthesis]
sources: ['raw/papers/genai-reshaping-learning-analytics-topics-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Harish and Borchers ask whether [[generative-ai|generative AI]] has handed [[learning-analytics]] a new set of research problems or only a new set of tools for old ones. They answer by measuring explicit AI vocabulary across 936 Learning Analytics and Knowledge conference papers from 2011 to 2025 and by clustering 934 abstracts into six semantic regions aligned with the field's established topical centers. AI discourse rises steeply, yet recent GenAI work concentrates inside one established region — automated feedback and essay evaluation — instead of forming an independent topic. All six centers moved semantically further than resampling from their own history predicts, and the largest shifts include a Social Learning region whose recent papers never mention GenAI. The contribution is a test for reading a technology wave as a change in attention and method rather than as [[history-of-aied|a new period in the field's history]].

## Key Findings

1. **AI vocabulary rose steeply and late.** Explicit mentions reached 20.35 per 10,000 words in 2025 against 0.61 in 2011, and the share of LAK papers mentioning AI rose from 25.0% to 88.1%.
2. **GenAI concentrated in one established region.** The cluster aligned with Automated Feedback held 36 of the 49 recent papers that referenced GenAI, and 48 of its 51 papers from 2024–2025 used broad AI terminology.
3. **The other five regions absorbed GenAI thinly.** Within-region GenAI shares in 2024–2025 ran from 0.0% in Social Learning and 2.2% in SRL & Study Strategies up to 15.8% in Outcome Prediction.
4. **Semantic change did not need GenAI vocabulary.** Every aligned center shifted further than within-baseline resampling predicted, and Social Learning moved most while citing GenAI in none of its recent titles or abstracts.
5. **Broad AI growth tracked semantic movement; GenAI labels did not.** Centers that gained more broad-AI mentions also moved more semantically, while recent GenAI prevalence showed almost no rank association with shift.
6. **Other cluster counts reproduced the pattern.** At seven clusters the most GenAI-intensive group drew 83 of its 85 papers from the Automated Feedback region and paired 2025 LLM-based essay scoring with writing evaluation from 2015, 2016, and 2021.

## Fifteen years of rising AI vocabulary

AI entered learning analytics well before [[conversational-ai|chatbots]] did, through prediction, [[automated-assessment|automated assessment]], and [[adaptive-learning|adaptive systems]]. The measure of that presence is deliberately literal: the standalone token “AI” and the exact phrase “artificial intelligence,” counted across the full text of 935 LAK papers, 6,937,091 words in all. That yields 4,006 explicit mentions in 475 papers, 50.8% of the LAK corpus.

Density was 0.61 mentions per 10,000 words in 2011, stayed below 1.0 through 2018, and then rose to 1.76 in 2019 and 3.11 in 2021. It reached 8.49 in 2022, fell to 3.55 in 2023, then climbed to 12.55 in 2024 and 20.35 in 2025, roughly 33.4 times its 2011 level. Raw mentions rose from 8 to 1,751 across the same span, and because both measures are normalized by yearly word volume, the increase is not an artifact of more or longer papers.

The paper-level measure is steadier than density. In 2011, 6 of 24 papers (25.0%) mentioned AI; by 2025, 89 of 101 papers (88.1%) did. Between 2022 and 2023 the share of papers mentioning AI rose from 62.9% to 71.8% even though density fell.

## Where generative AI landed

AI prevalence rose unevenly across the six regions, and one region accounts for most of the recent GenAI activity. In the cluster aligned with automated [[feedback]], broad AI terminology appeared in the titles or abstracts of 25.0% of papers in 2011–2021 and 94.1% in 2024–2025 — 48 of 51 papers — and 36 of those 51 (70.6%) used GenAI or [[llm|LLM]] terminology. Counted the other way, 36 of the 49 recent papers whose titles or abstracts referenced GenAI sat in this one region, 73.5% of them.

Outcome Prediction was the second most AI-intensive region, with 21 of 38 recent papers using broad AI terminology and 6 of 38 using GenAI. The remaining four were largely untouched by GenAI: 3 of 21 [[multimodal|multimodal analytics]] papers, 3 of 26 [[visualization|dashboards]] papers, 1 of 45 [[self-regulated-learning|self-regulated learning]] papers, and none of 14 Social Learning papers. Broad AI terminology reached 35.7% of Social Learning papers and 42.9% of the multimodal ones.

## Semantic movement without GenAI labels

The authors then asked whether the regions that gained the most AI vocabulary also moved the most in meaning. Semantic shift — one minus the cosine similarity between each region's period centroids — ran from 0.0324 in Dashboards & Theory and 0.0438 in SRL & Study Strategies through 0.0692 in Outcome Prediction and 0.0693 in Multimodal Analytics to 0.1238 in Automated Feedback and 0.1313 in Social Learning.

Social Learning therefore moved further than any other region while generating no GenAI references at all, which is the paper's central caution: topical movement is not a GenAI effect by default. Across the six regions, growth in broad-AI prevalence ranked with semantic shift (Spearman ρ = 0.83, p = .042; Pearson r = 0.72, p = .103), but recent GenAI prevalence on its own did not (ρ = 0.03, p = .957). With six clusters the authors treat both associations as [[limitations-in-aied-research|exploratory]].

Against 10,000 within-baseline resamples per region, all six observed distances exceeded the 95th percentile of their baseline distributions; Holm-adjusted upper-tail values were .0006 for five regions and .0011 for Dashboards & Theory.

## Testing the pattern against other cluster counts

The six-cluster solution was not the only one examined. At five clusters the most GenAI-intensive group held 194 papers, 106 of them (54.6%) drawn from the Automated Feedback region, and 38 of its 63 recent papers (60.3%) used GenAI terminology. At seven clusters that group shrank to 27 recent papers, 20 of them (74.1%) GenAI, and 83 of its 85 papers (97.6%) came from the same region. Its centroid-nearest members pair automated writing evaluation from 2015, 2016, and 2021 with 2025 work on LLM-based and human-AI essay scoring.

The seven-cluster solution subdivided the six rather than cutting across them. Five of its groups drew 88.6% to 97.6% of their papers from a single aligned center, and the two remaining groups both came largely from Outcome Prediction (82.0% and 63.5%). A GenAI-intensive subgroup inside [[ai-feedback-quality|AI feedback]] research is therefore the strongest alternative reading, and it sits inside a longer trajectory on [[automated-essay-scoring|automated writing evaluation]] rather than beside it.

## What this means for practice

- **Researchers.** Test a new technology against topical structure before calling it a new research direction: measure where its vocabulary lands relative to the field's existing centers.
- **Researchers.** Treat rising AI terminology as evidence of adoption only: density reached 33.4 times its 2011 level while the six topical centers held.
- **Researchers.** Check the regions where the technology is absent. Social Learning moved most of any region and cited GenAI in none of its recent papers, so a GenAI-sparse subarea can still be moving for other reasons.
- **Researchers.** Replicate the test on a journal or an adjacent conference before generalizing; only that comparison settles whether the pattern is specific to LAK.
- **Administrators.** Ask which established problem a GenAI analytics product addresses before funding it as a new capability; here the GenAI work concentrated in feedback and essay evaluation.

## Limitations

- The record is one venue: 936 LAK conference papers from 2011 to 2025, and the authors state it may not generalize to the Journal of Learning Analytics or adjacent venues.
- The AI measure is terminology-bound: the full-text count uses only “AI” and “artificial intelligence,” so it misses AI work that never uses those labels, and the broader title-and-abstract vocabulary can log a passing mention or miss an undocumented use.
- Cluster labels were aligned post hoc by one author against the six centers reported by Švábenský et al. (2026), and the k = 6 silhouette score of 0.0829 indicates substantial overlap among clusters.
- The association between AI growth and semantic shift rests on six aligned clusters — Spearman ρ = 0.83 at p = .042 — and the authors label it exploratory rather than confirmatory.
- Topical structure comes from 934 abstracts encoded with all-MiniLM-L6-v2, so content that appears only in the full text is invisible.
- The resampling holds the fitted cluster assignments and baseline centroid fixed across 10,000 draws per cluster, so it benchmarks the observed shifts without quantifying uncertainty in the clustering.

## Citation

Harish, A., & Borchers, C. (2026). [*Is Generative AI Reshaping Research Topics? Evidence from Fifteen Years of Learning Analytics*](https://arxiv.org/abs/2612.09276). arXiv preprint 2612.09276.
