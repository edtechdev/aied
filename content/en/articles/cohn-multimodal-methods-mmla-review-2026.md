---
title: "Multimodal Methods for Analyzing Learning and Training Environments: A Systematic Literature Review"
created: "2026-12-22T16:12:22-05:00"
updated: "2026-12-22T16:12:22-05:00"
type: article
authors: ["Clayton Cohn", "Eduardo Davalos", "Caleb Vatral", "Joyce Horn Fonteles", "Hanchen David Wang", "Austin Coursey", "Surya Rayala", "Ashwin T S", "Meiyi Ma", "Gautam Biswas"]
venue: "arXiv"
published: "2026"
doi: "10.48550/arXiv.2408.14491"
source_url: "https://arxiv.org/abs/2408.14491v3"
source_depth: full text
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
audience: [researchers, learning analytics designers, educational technology developers]
level: [k 12, higher ed, adult learning]
discipline: [learning sciences]
pedagogy: [collaborative-learning, embodied-learning]
technology: [multimodal, learning-analytics, sensor-and-gaze-analytics, llm, generative-ai]
assessment: [feedback, educational-measurement]
methods: [meta-analysis-systematic-review]
institutions: [governance]
ethics: [privacy, ethics]
sources: ['raw/papers/cohn-multimodal-methods-mmla-review-2026.md']
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
verified: [citation, numbers, links]
---

> **Synthesis:** Cohn et al. (2026) systematically review 122 empirical studies of [[multimodal|multimodal]] [[learning-analytics|learning analytics]] in authentic learning and training settings, split at ChatGPT's release into pre- and post-LLM corpora. From the studies they derive a four-part framework — environment, multimodal data, analysis, and [[feedback|feedback]] — five modality groups, three research archetypes, and a fusion taxonomy anchored to the observability line between observable evidence and inferred constructs. They report a shift toward language-centric pipelines in which [[llm|large language models]] and [[generative-ai|generative AI]] act as analytic layers, with natural language becoming the dominant modality, vision declining, and direct feedback becoming more common. Challenges in [[privacy|privacy]], [[governance|governance]], reliability, and pedagogical alignment are organized by decision point, and the review warns that its [[meta-analysis-systematic-review|systematic review]] corpus stops in August 2025 and straddles the post-COVID return to in-person settings. For [[collaborative-learning|collaborative learning]], [[embodied-learning|embodied learning]] and [[educational-measurement|educational measurement]] researchers, the taxonomy works as a design checklist for choosing modalities, fusion, analysis, and feedback.

*Systematic literature review of 122 applied studies (73 pre-ChatGPT, 49 post-ChatGPT) drawn from Google Scholar searches; the review reports no new primary data.*

## Key Findings

1. **The corpus is 122 applied studies split at ChatGPT.** Seventy-three pre-ChatGPT studies and 49 post-ChatGPT studies met the inclusion rules for multimodal data collected in authentic learning or training settings.
2. **The framework has four parts and five modality groups.** Environment, multimodal data, learning analytics and feedback form the pipeline; the data component organizes modalities into natural language, vision, [[sensor-and-gaze-analytics|physiological signals]], human-centered evidence and environment logs.
3. **Mid fusion is the norm, and the review defines it.** Fusion of processed but still observable features was the most common strategy in both eras, and locating fusion against the observability line resolves the ambiguity between early and late fusion.
4. **Language displaced vision after ChatGPT.** Natural language rose from 48% to 82% of studies while vision fell from 81% to 55%, a shift toward language-centric pipelines that co-occurs with the return to in-person research.
5. **Analysis shifted from model-based to model-free.** Model-based approaches dominated before ChatGPT and model-free approaches were more common after, while human-centered data rose to near-universal use.
6. **Direct feedback grew more common and more dialogic.** Every study produced indirect feedback; direct feedback to learners rose from fewer than half to about three in five, and LLMs made it stateful and conversational.
7. **Three archetypes organize method choices.** Designing and Developing Methods, Analyzing Outcomes, and Exploring Behaviors each imply a typical pairing of modality selection, fusion, analysis and feedback.

## How the review was built

Cohn et al. (2026) searched Google Scholar through SerpAPI with 21 query strings, taking the top 100 results per query, removing duplicates by Google Scholar UUID and excluding non-English records. That produced 2,120 records for Corpus A (2017 to October 2022) and 845 for Corpus B (November 2022 to August 2025). A programmatic filtering heuristic the authors call citation graph pruning reduced those sets to 1,063 and 559 papers; titles, abstracts and full texts were then screened with Kitchenham's multi-stage protocol, leaving 73 and 49 studies — 122 in all.

A study qualified when it collected or analyzed at least two modalities or two data-collection media and examined a learning or training setting with human participants. The authors kept physical classrooms, mixed-reality settings such as manikin-based nursing simulations, and technology-enhanced environments; they excluded immersive VR delivered through head-mounted displays, synthetic datasets, controlled laboratory tasks without instructional relevance, medical imaging, and architectures built only for model training. All 122 papers were coded for data-collection media, derived modalities, fusion strategy, analysis method, environment, participant structure, didactic characteristics, level, domain, and feedback. Modality groups and interaction structures were derived inductively during coding, and the analysis was a [[qualitative-research|qualitative]] thematic grouping by modality, environment, and analytic approach.

## The four-part pipeline

Cohn et al. (2026) decompose the pipeline into four components: the learning or training environment; multimodal data and the modalities derived from it; learning analytics, comprising fusion and analysis; and feedback to students, teachers and researchers. Roughly two-thirds of studies in both corpora used three to five modalities — 49 of 73 and 34 of 49 — a balance the authors read as enough to triangulate without making synchronization and annotation intractable. Modalities fall into five inductively derived groups: natural language (speech, prosody, transcribed speech, text), vision (gaze, pose, gesture, activity, affect), physiological signals (such as EDA, heart rate, EEG and EMG), human-centered evidence (surveys, interviews and participant- or researcher-produced artifacts), and environment logs.

Fusion is classified by its position relative to the observability line that separates observable evidence from inferred constructs. Early fusion combines raw data before modality-specific inference; mid fusion combines processed but still observable features, such as skeletal joint positions; late fusion combines inferred constructs such as planning or collaboration quality; hybrid fusion operates at several stages. Mid fusion was the most common strategy in both corpora (27 of 73 and 19 of 49 studies), hybrid fusion declined (19 of 73 to 8 of 49), and 20 of 73 and 15 of 49 studies reported no computational fusion or did not say how it was done.

Analysis is either model-based (supervised classification, regression) or model-free (qualitative coding, clustering, statistics, [[network-analysis|network analysis]], pattern extraction). Feedback is direct, delivered to learners by the system, or indirect, returned to researchers and designers. Every study in both corpora produced indirect feedback. The review also names three research archetypes — Designing and Developing Methods, Analyzing Outcomes, and Exploring Behaviors — and pairs each with expectations for modality choice, fusion, analysis and feedback.

## What changed after ChatGPT

Natural language rose from 48% (35 of 73) to 82% (40 of 49) of studies and became the dominant modality, while vision fell from 81% (59 of 73) to 55% (27 of 49). Physiological signals broadened from 27% to 47%, mostly as activity and motion data, and human-centered data went from 62% to 94%. Logs declined modestly from 41% to 35%, increasingly passed to LLMs as text; raw text appeared in one pre-ChatGPT study and in nearly a third of post-ChatGPT studies, almost entirely from LLM-mediated interaction.

Method and analysis changed with them. Model-based analysis dominated Corpus A (57 of 73; 78%) and model-free approaches were more common in Corpus B (33 of 49; 67%). Direct feedback to learners rose from 32 of 73 studies (43.8%) to 30 of 49 (61.2%) and became dialogic and stateful. Informal learning fell from 16% to 2% of studies and psychomotor tasks from 7% to 2%, while the settings moved from 70% virtual in Corpus A to 69% physical in Corpus B. The authors caution that the two corpora also straddle the post-COVID return to in-person research, so not every shift reflects LLMs alone.

They draw three implications for learning analytics: LLMs change what is measured, because non-linguistic signals are increasingly translated into text and the resulting constructs are mediated by models not designed to measure them; they change who interprets, since the rise of model-free analysis and human-centered data recenters human judgment; and they change how feedback is delivered, making interaction both the intervention and a new data stream. Four reporting recommendations follow: say which modalities are converted to text and how; validate LLM-mediated measures against non-LLM measures; compare LLM feedback with non-LLM or human feedback; and treat learner-LLM interaction logs as an analytic modality. The review also notes that pre-LLM engineered pipelines were more transparent, while LLMs trade that transparency for flexibility.

## Where the pipeline meets the classroom

Challenges follow the four decision points, with governance spanning them. Data collection suffers small samples, narrow demographics, unreleased datasets, sensor failure, incomplete recordings and transcription errors in noisy classrooms, and privacy costs are highest for minors; the review advises weighing informativeness against privacy, collecting derived features rather than raw recordings where possible, and planning for missing data. Fusion faces asynchronous streams, differing sampling rates and misalignments that cascade through the pipeline, and the reliance on mid fusion often treats enterprise intermediate outputs as ground truth; researchers should state where fusion occurs, validate intermediates against human annotation, and consider late or textual fusion that keeps each modality inspectable.

Analysis with LLMs brings nondeterminism, hallucinated content and model versions that change when providers update them; LLM codes and scores should be treated as measurements validated against human raters, with model versions, prompts and decoding parameters reported. Feedback raises pedagogical alignment: few studies checked alignment with curricular goals or teacher expectations, and the authors recommend grounding feedback in [[learning-theories|learning theory]], keeping it to [[scaffolding|scaffolds]] rather than answers, routing some feedback through educators, and evaluating it against comparison conditions. On governance, few studies described data stewardship beyond the study or consent covering automated or third-party processing; sending minors' multimodal data to third-party APIs raises consent and retention concerns, and the mitigations are data minimization, locally hosted or approved models, consent that names AI processing, and early engagement with administrators, teachers and families.

The review's own limits are stated: reliance on Google Scholar raises reproducibility questions, citation graph pruning risks excluding relevant work, versioning differs across manuscripts, and the search closed in August 2025, so later work is discussed but not coded. Distribution tables also do not sum to the corpus total because studies may receive multiple labels or none. Five future directions close the paper: physically active settings, [[longitudinal-research|longitudinal]] measurement, shared logging and reporting standards, interpretability that tests whether rationales are faithful to the evidence, and [[agentic-ai|agentic]] or multi-agent workflows that log each component's inputs and outputs.

## What this means for practice

- **Researchers.** Start modality selection from the target construct rather than available sensors, report where fusion sits relative to the observability line, and validate LLM-derived codes against human raters with model version, prompt and decoding settings reported.
- **Learning analytics designers.** Treat mid fusion as a reasonable default, keep per-modality inferences inspectable through late or textual fusion when possible, and log student-LLM interaction as a data stream in its own right.
- **Instructors.** Ask which signals a tool reads and where they are fused before accepting a claim about attention, collaboration or understanding, and check that any LLM feedback is constrained to scaffolds rather than answers.
- **Administrators.** Ask for the governance record a study rarely reports: consent covering AI-based processing, data minimization, institutional approval for third-party models, and a plan for who sustains the system after the study ends.

## Limitations

- **Search and corpus construction.** The review relied on Google Scholar through SerpAPI, used a citation-graph pruning heuristic that may have excluded relevant work, drew only on English-language records, and closed its search in August 2025, so later work is discussed but not coded.
- **A confounded comparison.** The pre- and post-ChatGPT corpora also straddle the post-COVID return from virtual to physical research settings, so the reported shifts cannot be attributed to LLMs alone.
- **Exclusions narrow the picture.** Immersive VR, synthetic datasets, laboratory tasks without instructional relevance, medical imaging and model-training-only architectures were excluded, and the corpus is dominated by STEM+C and [[higher-ed|university]] settings with professional and psychomotor work thinly represented.
- **Descriptive, not pooled.** The review reports distributions across 122 studies and treats coding categories as non-exclusive, so counts do not sum to the corpus total and no effect size or quality weighting supports the comparisons.
- **Archetypes are patterns, not tested guidance.** The three archetypes were derived from recurring configurations in the corpus rather than controlled comparisons, and the authors say they structure methodological reasoning rather than prescribe choices.
- **Categorical boundaries.** Learning versus training and other environment categories were placed by fuzzy qualitative judgment, and modality groups were derived inductively, so the boundaries are interpretive rather than fixed.

## Citation

Cohn, C., Davalos, E., Vatral, C., Fonteles, J. H., Wang, H. D., Coursey, A., Rayala, S., Ashwin, T. S., Ma, M., & Biswas, G. (2026). [*Multimodal Methods for Analyzing Learning and Training Environments: A Systematic Literature Review*](https://arxiv.org/abs/2408.14491v3). arXiv. https://doi.org/10.48550/arXiv.2408.14491
