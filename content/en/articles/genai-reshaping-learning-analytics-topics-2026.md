---
title: "Is Generative AI Reshaping Research Topics? Evidence from Fifteen Years of Learning Analytics"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-15T02:10:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Harish and Borchers (2026) ask whether [[generative-ai|generative AI]] has handed [[learning-analytics]] a new set of research problems or only a new set of tools for old ones. They answer by measuring explicit AI vocabulary across fifteen years of Learning Analytics and Knowledge conference papers and by clustering abstracts into six semantic regions aligned with the field's established topical centers. AI discourse rises steeply, yet recent GenAI work concentrates inside one established region — automated feedback and essay evaluation — instead of forming an independent topic. All six centers moved semantically further than resampling from their own history predicts, and the largest shifts include a Social Learning region whose recent papers never mention GenAI. The contribution is a test for reading a technology wave as a change in attention and method rather than as [[history-of-aied|a new period in the field's history]]. Topical movement, the authors caution, is not a GenAI effect by default.

## Key Findings

1. **AI vocabulary rose steeply and late.** Explicit mentions appeared in a small share of papers early on and in almost all of them by the end, with density climbing sharply in the last few years.
2. **GenAI concentrated in one established region.** The cluster aligned with Automated Feedback held most of the recent papers that referenced GenAI, and nearly all of that cluster's recent output used broad AI terminology.
3. **The other five regions absorbed GenAI thinly.** Within-region GenAI shares stayed low in most clusters, from none at all in Social Learning to modest figures in Outcome Prediction.
4. **Semantic change did not need GenAI vocabulary.** Every aligned center shifted further than within-baseline resampling predicted, and Social Learning moved most while citing GenAI in none of its recent titles or abstracts.
5. **Broad AI growth tracked semantic movement; GenAI labels did not.** Centers that gained more broad-AI mentions also moved more semantically, while recent GenAI prevalence showed almost no rank association with shift.
6. **Other cluster counts reproduced the pattern.** At a different cluster count the most GenAI-intensive group still drew most of its papers from the Automated Feedback region and paired recent LLM-based essay scoring with earlier [[writing-education|writing evaluation]].

## Fifteen years of rising AI vocabulary

AI entered learning analytics well before [[conversational-ai|chatbots]] did, through prediction, [[automated-assessment|automated assessment]], and [[adaptive-learning|adaptive systems]]. The measure of that presence is deliberately literal: the standalone token “AI” and the exact phrase “artificial intelligence,” counted across the full text of the LAK proceedings. Both the raw count and the yearly density are normalized by word volume, so the increase is not an artifact of more or longer papers. Density stayed low through the 2010s, dipped once, and then climbed steeply in the most recent years.

The paper-level measure is steadier than density. The share of papers mentioning AI rose from a quarter in the earliest year to nearly nine in ten at the end, and in one year it rose even while density fell.

## Where generative AI landed

AI prevalence rose unevenly across the six regions, and one region accounts for most of the recent GenAI activity. In the cluster aligned with automated [[feedback]], broad AI terminology appeared in nearly all recent papers, and most of those used GenAI or [[llm|LLM]] terminology. Counted the other way, most recent papers whose titles or abstracts referenced GenAI sat in this one region.

Outcome Prediction was the second most AI-intensive region, with a smaller share using broad AI terminology and fewer still using GenAI. The remaining four were largely untouched by GenAI: [[multimodal|multimodal analytics]] and [[visualization|dashboards]] had a few papers, [[self-regulated-learning|self-regulated learning]] had one, and Social Learning had none. Broad AI terminology reached roughly a third of Social Learning papers and a similar share of the multimodal ones.

## Semantic movement without GenAI labels

The authors then asked whether the regions that gained the most AI vocabulary also moved the most in meaning. Semantic shift — one minus the cosine similarity between each region's period centroids — varied widely, from small shifts in Dashboards & Theory and SRL & Study Strategies through moderate shifts in Outcome Prediction and Multimodal Analytics to larger shifts in Automated Feedback and Social Learning.

Social Learning therefore moved further than any other region while generating no GenAI references at all, which is the paper's central caution: topical movement is not a GenAI effect by default. Across the six regions, growth in broad-AI prevalence ranked with semantic shift, but recent GenAI prevalence on its own did not. With six clusters the authors treat both associations as [[limitations-in-aied-research|exploratory]].

Against within-baseline resamples per region, all six observed distances exceeded the upper tail of their baseline distributions.

## Testing the pattern against other cluster counts

The six-cluster solution was not the only one examined. At five clusters the most GenAI-intensive group held a large share of papers drawn from the Automated Feedback region, and most of its recent papers used GenAI terminology. At seven clusters that group shrank to a small recent set, almost all GenAI, and nearly all of its papers came from the same region. Its centroid-nearest members pair automated writing evaluation from the mid-2010s with recent work on LLM-based and human-AI essay scoring.

The seven-cluster solution subdivided the six rather than cutting across them. Most of its groups drew the large majority of their papers from a single aligned center, and the two remaining groups both came largely from Outcome Prediction. A GenAI-intensive subgroup inside [[ai-feedback-quality|AI feedback]] research is therefore the strongest alternative reading, and it sits inside a longer trajectory on [[automated-essay-scoring|automated writing evaluation]] rather than beside it.

## What this means for practice

- **Researchers.** Test a new technology against topical structure before calling it a new research direction: measure where its vocabulary lands relative to the field's existing centers.
- **Researchers.** Treat rising AI terminology as evidence of adoption only: density rose more than thirtyfold from its earliest level while the six topical centers held.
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
