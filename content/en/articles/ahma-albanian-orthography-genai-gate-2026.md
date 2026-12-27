---
title: "Governing Generative Artificial Intelligence in Educational Information Systems: A Hybrid Architecture with a Deterministic Validation Gate for Albanian Orthography Exercise Generation"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:35:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/ahma-albanian-orthography-genai-gate-2026.md"]
authors: ["Greta Ahma", "Arbana Kadriu"]
venue: "Information"
doi: "10.3390/info17121294"
source_url: "https://doi.org/10.3390/info17121294"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [language learning]
level: [primary education, secondary]
audience: [instructors, researchers, educational technology developers]
foundations: [human-ai-collaboration]
pedagogy: []
technology: [generative-ai, llm, llm-training-and-fine-tuning, human-in-the-loop-ai]
assessment: [automated-question-generation]
ethics: [guardrails, hallucination-risk, pedagogical-safety]
institutions: [governance]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Ahma and Kadriu (2026) designed and evaluated a hybrid [[generative-ai|generative AI]] system for Albanian spelling exercises in which a [[llm-training-and-fine-tuning|LoRA-adapted]] small [[llm|language model]] only proposes candidates, while a deterministic [[guardrails|validation gate]], curated answer keys and teacher review decide what reaches learners. Trained on classroom exercises with a leakage-controlled split, the adapter lowered held-out answer loss to 0.257 and raised gate acceptance to 45.3%, a gain over few-shot prompting that was not statistically significant. A blinded rating by three teachers told a different story: only 38% of adapted candidates had a correct key, and 24% of gate-accepted items were wrong. Acceptance certifies form, not meaning, and no learning outcomes were measured.

## Key Findings

1. The adapted model learned the platform's exercise format well enough to produce schema-valid items without in-context examples.
2. LoRA fine-tuning lowered held-out answer loss to roughly a sixth of the unadapted model's.
3. The adapted generator was accepted by the gate more often than the few-shot baseline, but the paired difference was not statistically significant.
4. Gate acceptance does not establish a correct answer key: teachers judged about a quarter of accepted candidates wrong.
5. In a stress test on thousands of deliberately misspelled keys, the gate accepted fewer than 1%, and every miss was a valid word.
6. The same gate flagged 66 teacher-authored items in the curated bank as internally inconsistent.
7. Re-used curated items had correct keys far more often than any generated candidate, and teachers judged only about a third of adapted items usable without changes.

## Where correctness authority sits

The study is a design-science artifact built inside AlbLingo, an Albanian spelling platform, and evaluated component by component rather than through learner outcomes. Its parts are an export of curated exercises, controlled orthographic augmentation, LoRA adaptation, a deterministic validation gate, and teacher approval. The gate encodes seven rules and returns reject, review or accept; accept means pre-screened, and every generated item still requires approval.

The authors frame this as an explicit allocation of decision rights within a [[human-ai-collaboration|human–AI collaboration]]. The model proposes, rules and curated keys decide automatically only where evidence is unambiguous, teachers decide elsewhere, and learner analytics influence sequencing but never correctness. Each decision is logged with the rule that caused it, connecting the process to [[governance|AI governance]] expectations for [[human-in-the-loop-ai|human oversight]].

The argument targets a gap in existing safety layers for educational generative tools. Those layers moderate harmful or age-inappropriate content, but a spelling exercise can be harmless, fluent and still teach the wrong form, so [[pedagogical-safety|pedagogical safety]] here rests on the accuracy of the target spelling. The authors also tie the gate to [[hallucination-risk|confabulation]] risk: it converts an open-ended chance of fluent but false output into a bounded review queue. Transfer to another language would require rebuilding the error classes, consistency rules and curated lexicon, then measuring the result again.

## Building and auditing the exercise bank

The source bank held 763 teacher-authored exercises for grades 1–8 across twelve categories, converted into instruction–input–output records. A quality audit came first. The original random split had let 60 of 77 test items share an answer key with training, so the revised study groups exercises by normalized answer and stratifies by category, yielding 618 training, 64 validation and 81 test items with no shared answers.

Running the gate's own rules over the curated bank then flagged 66 items as internally inconsistent, 8.7% of the collection: wrong-letter sentences containing no misspelled word, anagrams that were not permutations of their answers, gaps that did not match their keys, and mismatched sentence-building lists. The authors kept these items in training for comparability with an earlier submission, then corrected them in the platform. Their point is architectural: even teacher-authored material benefits from an automated consistency check.

A separate augmentation resource supplied known-incorrect answers. Eight rule-based error classes produced 2,495 labeled pairs from educational seed words and exercise vocabulary. Comparison with [[automated-question-generation|generation]] logs from 824 learner attempts showed the resource does not mirror learner error frequencies: transpositions dominated the resource but never appeared among the 31 classifiable learner errors. The authors therefore treat it as a controlled coverage test, not a model of learner behavior.

## What adaptation fixed, and what it could not

LoRA fine-tuning of a 0.5B instruction-tuned model, three seeds, lowered mean cross-entropy on answer tokens from 1.669 for the unadapted model to 0.257. Schema-valid output rose, and the model produced new items rather than copies. Gate acceptance reached 45.3% against 35.8% for few-shot prompting, and 28% of adapted candidates were both new and accepted, but paired McNemar tests were not significant at 81 test inputs, and a retrieval baseline was accepted 94% of the time while producing nothing new.

Adaptation secured format, not content. In the one category where meaning could be checked deterministically, 13 of 14 accepted adapted answers for number-to-word items were wrong, as were all three accepted few-shot answers. In the blinded rating of 160 items by three teachers, a correct key was present for 38% of adapted candidates, 28% of few-shot, none of zero-shot, and 85% of re-used curated items. Teachers rated only 32% of adapted items usable without changes. Under their majority judgment the gate accepted 17% of wrong-key candidates and declined 8% of correct ones.

## How the gate behaved under stress

The gate was tested with 3,300 known-incorrect keys injected into 697 clean exercises, with category fields adjusted so only the orthographic check could catch the error. It accepted 0.9% of them and rejected 47.8% outright. Every accepted error was a real word, most often a valid form produced by dropping or changing a case ending, which no word-level check can detect. The Albanian-specific classes, transposition, diacritic omission, digraph reduction and ç/q/c confusion, were caught almost automatically.

On the correct side, the gate accepted 697 of 763 curated items, and the 66 it declined were all genuine defects, so no attested correct item was rejected. Removing the test items' answer forms from the lexicon simulated new vocabulary: all non-defective items went to review and none was rejected, which shifts work to teachers rather than creating a safety risk. A rule-based corrector on 400 augmentation pairs reached an F-score of 0.808 where both language models stayed near 0.07; neither may alter answer keys.

## What this means for practice

- **Instructors.** Treat a gate-accepted spelling item as a proposal, not a verified exercise; check the answer key yourself before it reaches learners.
- **Educational technology developers.** Put a deterministic, inspectable gate between generation and the item bank, log the rule behind each decision, and keep teacher approval mandatory for every generated item.
- **Instructional designers.** Expect fine-tuning to buy format compliance rather than content quality, and budget teacher review time for whatever the gate routes to review as new vocabulary appears.
- **Researchers.** Measure semantic correctness separately from form acceptance, use leakage-controlled splits, and widen the teacher panel before claiming pedagogical value.

## Limitations

- The bank held 763 items and the test split 81, so confidence intervals are wide and three seeds capture only part of training variability.
- The teacher study covered 160 items rated by three teachers; agreement was high for yes/no judgments but only moderate on the 1–5 scales.
- The stress test used synthetic errors whose frequencies do not match learner errors, and the learner log was small, 824 attempts by 11 pupils.
- The gate checks form rather than meaning, and semantic false acceptances were quantified for one exercise category only.
- No learning outcomes were measured; the study establishes component behavior on Apple MPS hardware in float32 precision.

## Citation

Ahma, G., & Kadriu, A. (2026). [*Governing Generative Artificial Intelligence in Educational Information Systems: A Hybrid Architecture with a Deterministic Validation Gate for Albanian Orthography Exercise Generation*](https://doi.org/10.3390/info17121294). *Information, 17*(12), 1294. https://doi.org/10.3390/info17121294
