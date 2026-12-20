---
title: "The potential of large language models for the assessment of cognitive engagement in informal online communities"
created: "2026-12-20T14:55:00-05:00"
updated: "2026-12-20T14:55:00-05:00"
published: "2026"
type: article
authors: ["Simon Krukowski", "H. Ulrich Hoppe", "Daniel Bodemer"]
venue: "Research and Practice in Technology Enhanced Learning"
doi: "10.58459/rptel.2027.22034"
source_url: "https://doi.org/10.58459/rptel.2027.22034"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study, secondary analysis]
methods: [mixed-methods-research, quantitative-research, qualitative-research]
discipline: [science education]
audience: [researchers, instructional designers, assessment designers, administrators]
foundations: [human-ai-collaboration]
pedagogy: [icap-framework, collaborative-learning, student-engagement]
technology: [llm, learning-analytics, educational-nlp, generative-ai, prompt-engineering]
assessment: [educational-measurement]
sources: ["raw/papers/krukowski-llm-cognitive-engagement-online-communities-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [educational-nlp, explainable-ai, human-in-the-loop-ai, icap-framework, learning-analytics, llm, prompt-engineering, qualitative-research, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Krukowski et al. (2026) ask whether [[llm|large language models]] can stand in for trained coders when measuring cognitive [[student-engagement|engagement]] in the forums of informal learning communities, where no grades or assessments exist to anchor the construct. They adapt the [[icap-framework|ICAP]] coding scheme to two Zooniverse citizen science projects and an astronomy subreddit, have two raters code a deliberately balanced sample, and compare three open-weight models prompted with the scheme against those ratings. Model agreement with humans was substantial and its confidence intervals overlapped the human–human comparison, while a fine-tuned BERT baseline trained on the same small sample reached only fair agreement. The authors read that baseline cautiously, as a data-constrained demonstration. Their contribution is diagnostic rather than substitutive: repeat runs expose the spread of judgments and the explanations show where the coding scheme invites divergent readings. The paper frames these outputs as a cognitive proxy — a scalable functional analogue of think-aloud protocols, not a model of human cognition.

## Key Findings

1. **The adapted ICAP scheme holds up in informal forums.** Two independent raters reached substantial agreement on comments from two citizen science projects and an astronomy subreddit, with mostly single-level disagreements.
2. **Prompted LLMs approached human agreement.** Three open-weight models agreed with both raters at substantial levels, and their confidence intervals overlapped with human–human agreement.
3. **A supervised baseline was weaker.** BERT fine-tuned on the same labeled comments reached only fair agreement, a comparison the authors treat cautiously.
4. **Spread across repeated judgments marks ambiguity.** Five judgments per comment produced an uncertainty score that rose where models diverged from humans and, for one model, where the two humans disagreed.
5. **Explanations make decisions readable.** Reasoning traces showed models weighing the reference to another user differently and occasionally applying the scheme too literally, a role the authors liken to think-aloud protocols.
6. **Engagement profiles differed across communities.** Coding a year of comments recovered every ICAP category and showed more interactive, elaborative discourse on the astronomy subreddit.

## Design and context

Comments came from the Talk pages of two Zooniverse projects, Exoplanet Explorers and Galaxy Zoo, and from r/askastronomy. The authors adapted the six-category ICAP scheme developed for MOOC forums, keeping Off-topic and splitting Active and Constructive into sub-levels, and defined on-task as anything related to the project or subreddit. Two raters independently coded 338 comments drawn by quota sampling for balance; agreement used quadratic weighted kappa and Krippendorff's alpha. Prompts carried the scheme, two labeled examples per level, a decision tree, and the thread starter and parent comment. Each comment got five judgments reduced to a majority vote, with leftover spread recorded as uncertainty.

## How closely LLMs match human raters

Human agreement reached .73 on the weighted kappa, which the authors call substantial though lower than they wanted; disagreements sat mostly one level apart and clustered at the Active (Paraphrase/Repeat)–Constructive (Idea) boundary. Three open-weight models — QwQ-32B, DeepSeek-R1-Distill-Llama-70B and Llama-3.3-70B-Instruct — all landed in the substantial band, with QwQ-32B highest, and their confidence intervals overlapped the human–human value, so the authors do not claim a significant gap. Models assigned more Constructive (Elaboration/Reasoning) and fewer Off-topic labels than raters. An [[educational-nlp|automated classifier]], BERT trained separately on each rater's labels, reached only fair agreement (.28 to .33), which the authors attribute partly to the small training set.

## Reasoning traces as a diagnostic

The argument turns on repeatability: five judgments per comment measured how much a model wavered, and spread was larger where models disagreed with humans and, for QwQ-32B, where the two raters disagreed. Case-based [[qualitative-research|qualitative analysis]] shows explanations that follow the scheme yet weigh a reference to another user differently, and one comment where the model read reasoning into a question. The authors also report plain misreadings rather than ambiguity. Because the [[explainable-ai|explainable]] traces locate where a high-inference scheme is unstable, like a think-aloud protocol, the authors call the model a cognitive proxy, while conceding that generated explanations are not established evidence of internal computation.

## Engagement across the three forums

Running QwQ-32B over a year of comments — 36,697 after removing deleted posts — produced a label for every category. Active (Paraphrase/Repeat) was the most common label at 31.20% and Off-topic accounted for 3.02%. Mixes differed by forum: r/askastronomy spread comments more evenly, with almost no Active (Paraphrase/Repeat) posts and more Interactive and Constructive (Elaboration/Reasoning) discussion, while the Zooniverse forums were dominated by Active (Paraphrase/Repeat) and Constructive (Idea) posts. Differences survived stratification by comment length. The authors stress the analysis is descriptive and a first indicator, not a test of learning; individual trajectories remain ongoing work.

## What this means for practice

- **Researchers.** Validate a prompt against a human-coded reference sample, and publish [[prompt-engineering|prompt design]], model versions and sensitivity checks so the instrument is inspectable.
- **Researchers.** Route high-spread comments to adjudication; ambiguous cases show lower agreement and higher uncertainty, with traces naming the boundary at fault.
- **Instructional designers.** Build [[learning-analytics|forum analytics]] around that diagnostic loop — retain the uncertainty flag and [[human-in-the-loop-ai|human adjudication]] step — and treat cross-community profiles as hypotheses.
- **Assessment designers.** Treat LLM-coded engagement as an indicator for inquiry, not a learning outcome; the study measures no achievement.
- **Administrators.** Weigh token costs that scale with corpus size and prompt length against the smaller labeled sample validation requires.

## Limitations

- **Balanced sample, not prevalence.** The 338-comment evaluation set was quota-sampled, and the authors say agreement may differ under natural category distributions.
- **Modest ceiling on human agreement.** Weighted kappa of .73 sits below the .80 the authors wanted, with the Active–Constructive boundary the main source of noise.
- **Prompt and model versions are part of the instrument.** Prompt elements were tested only in a supplementary sensitivity analysis, three open-weight models were compared, and model updates may make results hard to reproduce.
- **Descriptive cross-platform claims.** The year-long comparison is illustrative, nesting was capped at depth two, forums differ in length and purpose, and no learning outcome was measured.

## Citation

Krukowski, S., Hoppe, H. U., & Bodemer, D. (2026). [The potential of large language models for the assessment of cognitive engagement in informal online communities](https://doi.org/10.58459/rptel.2027.22034). Research and Practice in Technology Enhanced Learning, 22, 034.
