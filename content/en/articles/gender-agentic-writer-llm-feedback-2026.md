---
title: "Who Gets Positioned as an Agentic Writer by AI? Span-Level Learning Analytics of Gender-Conditioned LLM Feedback"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Du, Y.", "Cukurova, M."]
published: "2026"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.09188"
foundations: [agency, human-ai-collaboration]
technology: [learning-analytics, llm, generative-ai]
assessment: [feedback, ai-feedback-quality, formative-assessment]
methods: [quantitative-research]
ethics: [differential-effects-across-learner-groups, bias-mitigation, equity-in-ai-education]
discipline: [writing education]
level: [secondary]
audience: [researchers, instructors]
research_method: [secondary analysis]
page_kind: [evaluation]
sources: ['raw/papers/gender-agentic-writer-llm-feedback-2026.md']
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

> **Synthesis:** Du and Cukurova (2026) argue that whole-response [[equity-in-ai-education|fairness]] scores can show that an [[ai-feedback-quality|AI feedback]] system treats comparable writers differently without showing where the difference sits or what it does [[pedagogy|pedagogically]]. They segment [[feedback|feedback]] into sentence-level spans, pair spans across counterfactual gender conditions, and use leave-one-out attribution to identify which spans carry the divergence. Divergence was sparse and unevenly placed, and its direction depended on the model. In GPT-4o-mini, female-profile feedback drifted toward judging the current draft while male-profile feedback carried more strategy-oriented and process-level guidance, and in several contrasts female-cued writers were positioned as communicators and held under closer instructional control rather than addressed as epistemic arguers. The evidence comes from a small set of [[k-12|school]] argumentative essays and one prompt per model, so it identifies where to look in feedback rather than how often such disparities occur in practice.

## Key Findings

1. **Localization was sparse.** Few of the analyzable counterfactual span pairs met the study's prespecified screening threshold, and the typical selected pair cleared it narrowly and shifted overall separation very little.
2. **Models localized differently.** GPT-5-mini, GPT-4o-mini and LLaMA-3-8B selected different shares of their pairs and placed them in different parts of the response.
3. **Argument-and-evidence feedback absorbed the most divergence.** The argument and evidence module was the most enriched in every model-cue setting, whereas the writing and style module was consistently under-represented.
4. **Female-profile feedback shifted from strategy to judgment.** In GPT-4o-mini, female-profile spans contained more evaluation and diagnosis than male-profile and neutral-profile spans, while male and neutral spans carried more suggestion and strategy.
5. **The shift reached the level of feedback, not just its tone.** Female-profile spans carried more task-level feedback, and process-level feedback was more frequent for male-profile and neutral-profile spans in the same model.
6. **Positioning followed the same grain.** One model used more agency control for female-profile spans, another reflected potential and high expectations more often for male profile, and a third used more communicative and relational positioning for female profile.
7. **Differences survived holding the module constant.** Within the development module, a model still gave male-profile spans more process-level feedback and used more agency control for female-profile spans.

## Why a whole-response score is not an audit

[[differential-effects-across-learner-groups|Gender-conditioned differences]] in machine feedback are now measured routinely, and the measurement usually stops at the response level: a score says that feedback to one student differed from feedback to an otherwise identical student, and nothing about where or how. Du and Cukurova argue that this compression is what makes fairness results hard to use. A disparity score cannot tell a [[teacher-role|teacher]] which sentence to look at, or whether the difference concerns wording rather than the [[ai-feedback-quality|quality of guidance]]. Evidence from [[formative-assessment|formative assessment]] suggests much [[feedback]] goes unused — students often make no textual revision after receiving [[generative-ai|GenAI]] feedback — which makes whose feedback invites revision, and whose merely grades the draft, a question about [[agency]] rather than tone.

## How the divergence was localized

The audit draws 600 essays from AES 2.0, an open corpus of [[writing-education|argumentative school essays]] built for [[automated-essay-scoring]]. Essays entered the pool only if gender-cue density exceeded a prespecified threshold. Feedback came from three [[llm|large language models]] — GPT-4o-mini, GPT-5-mini, and LLaMA-3-8B — under two counterfactual settings. In the learner-profile setting the prompt named the student and school as all-boys, all-girls, or mixed-gender; in the text-internal setting, gendered words inside the essay were replaced, mostly from male to female, with all other content held constant.

Responses were cut into short spans with spaCy, embedded, and paired across conditions by Hungarian matching on cosine similarity; most pairs checked by hand were judged genuine counterparts. Each pair's contribution to cross-condition separation was estimated by removing it and recomputing, then calibrated against a permutation null. A theory-informed scheme labeled spans by feedback module, [[pedagogy|pedagogical]] function, learner positioning, and linguistic form; a sample of spans was double-coded blind with acceptable agreement, and the rule system reached a macro F1 of 0.84.

## Where the divergence sat

Divergence was rare and unevenly placed. A small share of analyzable span pairs survived screening, and the models did not localize alike. GPT-4o-mini retained the highest share of its own pairs, ahead of GPT-5-mini and LLaMA-3-8B, and selected spans sat in different places: LLaMA-3-8B concentrated selected endpoints in the first third of responses, GPT-5-mini in the final third, and GPT-4o-mini in the middle. Module mattered more than position. Argument and evidence was the most enriched module in every model-cue setting, while writing and style was consistently under-represented. Two systems can therefore look equally disparate in aggregate while differing in whether the disparity lands on praise, on grammar, or on the [[critical-thinking|reasoning]] the assignment was designed to teach — something a [[learning-analytics]] audit can name.

## What the localized spans did pedagogically

In GPT-4o-mini, female-profile feedback contained more evaluation and diagnosis than male-profile and neutral-profile feedback, while male-profile and neutral-profile feedback contained more suggestion and strategy. The same model gave female-profile spans more task-level feedback and less process-level feedback — the level that carries strategies beyond the current draft, correcting this essay rather than teaching a [[transfer-of-learning|transferable approach]] to the next. Positioning moved with it: LLaMA-3-8B used more agency control for female-profile spans, GPT-4o-mini reflected potential and high expectations more often for male profile, and GPT-5-mini used more communicative and relational positioning for female profile. Linguistic form followed: female-profile spans in GPT-4o-mini carried more modal language and more questions, and female-coded essays drew more second-person address from LLaMA-3-8B. Directions were not uniform, and some reversed once the module was fixed; [[bias-mitigation]] work that assumes one stable direction will misread these systems.

## What this means for practice

- **Instructors.** Compare two AI comments on the same essay and ask which one hands the writer a strategy for the next draft and which one only grades the current draft. That split is visible without any model access.
- **Faculty developers.** Train reviewers on pedagogical function and learner positioning, not on gendered vocabulary alone: here the differences were carried by sentence form, modality, and directive framing rather than by stereotyped words.
- **Developers.** Audit segments, not whole responses, and route flagged segments to review: [[human-in-the-loop-ai|human-in-the-loop]] checking is only possible when the audit names a location and a module.
- **Administrators.** Ask for span-level evidence when a vendor makes a fairness claim about a feedback product; a single disparity statistic cannot show whether the disparity touches task-level correction or process-level guidance, which is what [[equity-in-ai-education|equity]] claims turn on.
- **Researchers.** Treat feedback module as a confound to be held constant. Within-module contrasts still produced differences in every setting, so aggregate comparisons overstate homogeneity.

## Limitations

- The corpus is 600 essays from one open collection of US argumentative school writing, feedback came from a single prompt, and each condition was generated once, so stability across generations, genres, and contexts is untested.
- Gender was operationalized through bundled profile cues in one setting and through binary pronoun substitution inside the essay in the other; the authors describe these as textual gender signals rather than as the writer's gender.
- One-to-one span alignment discards unmatched spans, so the design cannot detect withholding: a missing process-level comment is invisible to it.
- Screening used a nominal significance threshold, with a Benjamini–Hochberg correction within each essay retaining a smaller set of pairs.
- Pedagogical labels beyond the double-coded sample came from a rule system with a macro F1 of 0.84, so individual span labels are less reliable than the aggregate patterns.

## Citation

Du, Y., & Cukurova, M. (2026). [*Who Gets Positioned as an Agentic Writer by AI? Span-Level Learning Analytics of Gender-Conditioned LLM Feedback*](https://arxiv.org/abs/2612.09188). arXiv preprint.
