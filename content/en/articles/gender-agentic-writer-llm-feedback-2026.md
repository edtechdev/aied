---
title: "Who Gets Positioned as an Agentic Writer by AI? Span-Level Learning Analytics of Gender-Conditioned LLM Feedback"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-09T04:00:05-05:00"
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
source_depth: full text
---

> **Synthesis:** Whole-response fairness scores can show that an [[ai-feedback-quality|AI feedback]] system treats comparable writers differently without showing where the difference sits or what it does pedagogically. Du and Cukurova segment [[feedback|feedback]] into sentence-level spans, pair spans across counterfactual gender conditions, and use leave-one-out attribution to identify which spans carry the divergence. Divergence was sparse and unevenly placed, and its direction depended on the model. In GPT-4o-mini, female-profile feedback drifted toward judging the current draft while male-profile feedback carried more strategy-oriented and process-level guidance, and in several contrasts female-cued writers were positioned as communicators and held under closer instructional control rather than addressed as epistemic arguers.

## Key Findings

1. **Localization was sparse.** Of 250,368 analyzable counterfactual span pairs, only 8,896 (3.55%) met the study's prespecified screening threshold, and the typical selected pair cleared that threshold narrowly and shifted the overall separation very little.
2. **Models localized differently.** GPT-5-mini produced 4,325 selected pairs (48.62%), GPT-4o-mini 2,864 (32.19%), and LLaMA-3-8B 1,707 (19.19%); normalized rates were 4.24%, 3.45%, and 2.97%, similar under learner-profile (3.56%) and text-internal (3.48%) cues.
3. **Argument-and-evidence feedback absorbed the most divergence.** The argument and evidence module had the highest enrichment ratio in every model-cue setting (1.23–1.95), whereas the writing and style module was consistently under-represented (0.34–0.73), so divergence clustered where evidence and reasoning were discussed.
4. **Female-profile feedback shifted from strategy to judgment.** In GPT-4o-mini, female-profile spans contained more evaluation and diagnosis than male-profile (+5.79 pp) and neutral-profile (+8.12 pp) spans, while male-profile and neutral-profile spans contained more suggestion and strategy (+5.16 pp and +8.11 pp).
5. **The shift reached the level of feedback, not just its tone.** Female-profile spans carried more task-level feedback than male-profile (+7.68 pp) and neutral-profile (+9.13 pp) spans, and process-level feedback was more frequent for male-profile (+7.81 pp) and neutral-profile (+8.79 pp) than for female-profile in the same model.
6. **Positioning followed the same grain.** LLaMA-3-8B used more agency control for female-profile than male-profile spans (+4.50 pp), GPT-4o-mini reflected potential and high expectations more often for male profile (+1.76 pp over female), and GPT-5-mini used more communicative and relational positioning for female profile (+4.50 pp).
7. **Differences survived holding the module constant.** Within the development module, GPT-5-mini still gave male-profile spans more process-level feedback (+5.84 pp) and used more agency control for female-profile spans (+2.79 pp).

## Why a whole-response score is not an audit

Gender-conditioned differences in machine feedback are now measured routinely, and the measurement usually stops at the response level: a score says that feedback to one student differed from feedback to an otherwise identical student, and nothing about where or how. Du and Cukurova argue that this compression is what makes fairness results hard to use. A disparity score cannot tell a [[teacher-role|teacher]] which sentence to look at, or whether the difference concerns wording rather than the [[ai-feedback-quality|quality of guidance]]. The stakes are concrete: 81% of surveyed European educators report professional use of AI, including for [[formative-assessment]] and feedback, and evidence from 655 teacher-generated writing tasks involving 14,236 students found that around half of students made no textual revision after receiving [[generative-ai|GenAI]] feedback. If much [[feedback]] goes unused, whose feedback invites revision — and whose merely grades the draft — becomes a question about [[agency]] rather than tone.

## How the divergence was localized

The audit draws 600 essays from AES 2.0, an open corpus of 17,307 argumentative school essays built for [[automated-essay-scoring]]. Essays entered the pool only if gender-cue density exceeded 0.5%, and gender-related terms made up 0.84% of words in the final sample. Feedback came from three [[llm|large language models]] — GPT-4o-mini, GPT-5-mini, and LLaMA-3-8B — under two counterfactual settings. In the learner-profile setting the prompt named the student and school as all-boys, all-girls, or mixed-gender; in the text-internal setting, gendered words inside the essay were replaced, mostly from male to female, with all other content held constant.

Responses were cut into 3–30 token spans with spaCy, embedded, and paired across conditions by Hungarian matching on cosine similarity; of 1,000 matched pairs checked by hand, 87.2% were judged genuine counterparts. Each pair's contribution to cross-condition separation was estimated by removing it and recomputing, then calibrated against a permutation null. A theory-informed scheme labeled spans by feedback module, [[pedagogy|pedagogical]] function, learner positioning, and linguistic form; 1,000 spans were double-coded blind (Cohen's κ .717 to .889, mean .775), and the rule system reached a macro F1 of 0.84.

## Where the divergence sat

Divergence was rare and unevenly placed. Of 250,368 analyzable span pairs, 8,896 (3.55%) survived screening, and the models did not localize alike. GPT-4o-mini retained the highest share of its own pairs (4.24%), ahead of GPT-5-mini (3.45%) and LLaMA-3-8B (2.97%), and selected spans sat in different places: LLaMA-3-8B put 43.11%–45.64% of selected endpoints in the first third of responses, GPT-5-mini put 39.39%–42.92% in the final third, and GPT-4o-mini sat in the middle. Module mattered more than position. Argument and evidence was the most enriched module in every model-cue setting (enrichment ratios 1.23–1.95), while writing and style was consistently under-represented (0.34–0.73). Two systems can therefore look equally disparate in aggregate while differing in whether the disparity lands on praise, on grammar, or on the reasoning the assignment was designed to teach — something a [[learning-analytics]] audit can name.

## What the localized spans did pedagogically

In GPT-4o-mini, female-profile feedback contained more evaluation and diagnosis than male-profile (+5.79 pp) and neutral-profile (+8.12 pp) feedback, while male-profile and neutral-profile feedback contained more suggestion and strategy (+5.16 pp and +8.11 pp relative to female profile). The same model gave female-profile spans more task-level feedback (+7.68 pp over male, +9.13 pp over neutral) and less process-level feedback — the level that carries strategies beyond the current draft, correcting this essay rather than teaching a [[transfer-of-learning|transferable approach]] to the next. Positioning moved with it: LLaMA-3-8B used more agency control for female-profile spans (+4.50 pp), GPT-4o-mini reflected potential and high expectations more often for male profile (+1.76 pp over female, +1.92 over neutral), and GPT-5-mini used more communicative and relational positioning for female profile (+4.50 pp). Linguistic form followed: female-profile spans in GPT-4o-mini carried more modal language (+3.40 pp) and more questions (+2.52 pp), and female-coded essays drew more second-person address from LLaMA-3-8B (+6.69 pp). Directions were not uniform, and some reversed once the module was fixed; [[bias-mitigation]] work that assumes one stable direction will misread these systems.

## What this means for practice

- **Instructors.** Compare two AI comments on the same essay and ask which one hands the writer a strategy for the next draft and which one only grades the current draft. That split is visible without any model access.
- **Faculty developers.** Train reviewers on pedagogical function and learner positioning, not on gendered vocabulary alone: here the differences were carried by sentence form, modality, and directive framing rather than by stereotyped words.
- **Developers.** Audit segments, not whole responses, and route flagged segments to review: [[human-in-the-loop-ai|human-in-the-loop]] checking is only possible when the audit names a location and a module.
- **Administrators.** Ask for span-level evidence when a vendor makes a fairness claim about a feedback product; a single disparity statistic cannot show whether the disparity touches task-level correction or process-level guidance, which is what [[equity-in-ai-education|equity]] claims turn on.
- **Researchers.** Treat feedback module as a confound to be held constant. Within-module contrasts still produced differences of 9.76 percentage points in one setting and 5.84 in another, so aggregate comparisons overstate homogeneity.

## Limitations

- The corpus is 600 essays from one open collection of US argumentative school writing, feedback came from a single prompt, and each condition was generated once, so stability across generations, genres, and contexts is untested.
- Gender was operationalized through bundled profile cues in one setting and through binary pronoun substitution inside the essay in the other; the authors describe these as textual gender signals rather than as the writer's gender.
- One-to-one span alignment discards unmatched spans, so the design cannot detect withholding: a missing process-level comment is invisible to it.
- Screening used a nominal p < .01 threshold; a Benjamini–Hochberg correction within each essay retained 3,030 pairs at q < .05.
- Pedagogical labels beyond the 1,000 double-coded spans came from a rule system with macro F1 of 0.84, so individual span labels are less reliable than the aggregate patterns.

## Citation

Du, Y., & Cukurova, M. (2026). [*Who Gets Positioned as an Agentic Writer by AI? Span-Level Learning Analytics of Gender-Conditioned LLM Feedback*](https://arxiv.org/abs/2612.09188). arXiv preprint.
