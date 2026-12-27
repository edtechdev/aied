---
title: "Evaluating Generative Engine Optimization for Educational Resource Selection: Controlled Experiments with Large Language Models"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:58:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/saleh-generative-engine-optimization-education-2026.md"]
authors: ["Dalia Gamal Saleh", "Ahmed Hesham Sedky", "Saleh Mesbah", "Iman Ismail Nassef"]
venue: "Information"
doi: "10.3390/info17121297"
source_url: "https://doi.org/10.3390/info17121297"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [library and information science]
level: [higher ed]
audience: [instructors, instructional designers, administrators, educational technology developers, researchers]
foundations: []
pedagogy: []
technology: [generative-ai, llm, open-education]
assessment: []
ethics: [hallucination-risk]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Saleh, Sedky, Mesbah, and Nassef (2026) ran two controlled experiments asking whether [[generative-ai|generative engine optimization]] changes which course an [[llm|large language model]] recommends. Study 1 presented 18 [[open-education|MIT OpenCourseWare]] course descriptions to four models in baseline, entity-structured, question-and-answer, and combined forms that preserved the original wording. Study 2 placed each target among same-department competitors. No restructuring changed first-rank selection: every valid response chose the target, and the apparent condition differences were malformed JSON. A human audit found unsupported claims in 13.4% of explanations, a [[hallucination-risk|grounding]] problem that selection accuracy did not prevent.

## Key Findings

1. Preserving the content of a course description while restructuring it did not change which resource the models ranked first.
2. Every syntactically valid response selected the designated target, so selection was already at its ceiling.
3. The differences between conditions came entirely from malformed JSON outputs, which a decoding schema eliminated.
4. Neutral filler matched to the same length produced no detectable effect, separating length from structure.
5. Three further models reproduced the null result, each losing success through its own output problem rather than a different judgment.
6. A human audit rated 13.4% of explanations as containing at least one unsupported claim, concentrated in statements about lower-ranked resources.

## How the course descriptions were tested

Study 1 used 18 [[open-education|MIT OpenCourseWare]] course descriptions, three from each of six science and engineering departments. Each appeared in four forms: the original text, an entity-structured version with typed fields, a question-and-answer version, and a combined version. The variants kept the original paragraph word for word, so only structure and repetition changed. The 54 queries came in three phrasings and were each repeated three times, giving 648 requests to Nemotron 3 Ultra, with labels randomized but held identical across conditions within a block.

The design tested uniform restructuring rather than competition between publishers. A padded baseline matched the longest variant's length, and the schedule was repeated with three further models and a decoding schema. Study 2 placed each of the 18 targets among 30 same-department competitors, optimized only the target, and enforced the schema. One reviewer audited all 648 Study 1 outputs, with a second person and an LLM evaluator re-rating a 25% subset.

## Selection held steady while formatting failed

Strict first-selection success ranged from 87.0% under entity structuring to 93.8% under the question-and-answer variant, against 90.7% for the baseline, and no contrast survived Holm correction. The decomposition explains why. All 586 valid responses ranked the target first, and the 62 failures were malformed JSON from a single escaped-quotation defect. The schema-enforced rerun removed that defect, and all 648 responses then ranked the target first. BM25 ranked the target first for 51 of 54 queries, so the task left little room for a structural effect.

The other models showed the same pattern with different failure modes. [[llm|MiniMax M3.1 Flash]] produced no invalid output and succeeded in every condition. Step 5 Preview lost success to truncation at the output-token limit, and Nemotron 3.5 Bolt lost it to invalid resource labels; neither loss changed which resource a complete answer chose. Matching length with neutral filler changed nothing, though full GEO did make explanations longer and mention more resources.

## Correct choices with ungrounded explanations

The audit found that 87 of 648 explanations, or 13.4%, contained at least one claim the supplied descriptions did not support. Evidence quotations failed more rarely, at 3.7%, and contradictions appeared in 0.5% of outputs. Unsupported statements concentrated on the resources ranked second and third, whose descriptions the prompt did not require the model to quote. Typical failures overstated a target's coverage or attributed prerequisites that no description contained, a [[hallucination-risk|hallucination]] risk that correct selection did not catch.

An LLM evaluator agreed with the primary reviewer on 85.2% of a 162-output subset, and a second human rater agreed on 88.9%. Failures were most frequent under the longest, combined variant, at 17.9%, against 10.5% for the baseline, but that gradient was exploratory. The reviewer had seen aggregate results and the rubric was written afterwards.

## Adding facts looks more promising than reorganizing

Study 2 made the competition harder by adding same-department alternatives while optimizing only the target. All six contrasts were equivalent to zero within a margin of ten percentage points, and the target still ranked first in most requests. Restructuring a designated competitor did not raise its first-rank share, which fell from 8.6% to 5.6%.

The only directional signal came from adding verifiable content. Authority statements, catalog facts, and a quotation moved first-rank share by about five points toward whichever resource received them. Neither contrast survived adjustment, the competitor's interval still allowed an effect above the margin, and the content variant more than doubled document length, so length and content cannot be separated. The authors' null result does not refute generative engine optimization as a whole.

## What this means for practice

- **Instructors.** Spend effort on accurate statements of topics, prerequisites, and level rather than on page structure; the model supplied missing attributes on its own and was often wrong to do so.
- **Educational technology developers.** Enforce the output schema at decoding time and check grounding for every resource an assistant mentions, not only the one it quotes.
- **Administrators.** Treat promised visibility gains from FAQ or entity markup on course pages as unproven, and ask vendors for controlled evidence rather than screenshots.
- **Researchers.** Report a strict endpoint with its failure decomposition, hold resource labels fixed across conditions, and use equivalence margins when the null result is the finding.

## Limitations

- Four models, one prompt, and one decoding configuration came through a single API endpoint, narrowing the range of families and sizes.
- The corpus was 18 descriptions from one institution, and each query had one lexically distinctive answer, leaving selection at its ceiling.
- The closed-set design skips the retrieval stage of generative search, where optimization might affect whether a document is retrieved.
- With 18 resource blocks the intervals were wide, the equivalence margin was ten points, and Study 1 could not exclude effects of about five points.
- The audit was single-rater, post hoc, and run by someone who had seen the aggregate results; reliability rests on a quarter-size subset.

## Citation

Saleh, D. G., Sedky, A. H., Mesbah, S., & Nassef, I. I. (2026). [*Evaluating Generative Engine Optimization for Educational Resource Selection: Controlled Experiments with Large Language Models*](https://doi.org/10.3390/info17121297). *Information, 17*(12), 1297. https://doi.org/10.3390/info17121297
