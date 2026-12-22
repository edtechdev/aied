---
title: "UDGames v1: Verifying the Grammar of User and LLM-Generated Text with Universal Dependencies for Low-Resource Language-Learning Games"
created: "2026-12-21T23:02:09-05:00"
updated: "2026-12-21T23:02:09-05:00"
published: "2026-12-05"
type: article
authors: ["Josh McGiff", "Derek Hargitt", "Nikola S. Nikolov"]
venue: "arXiv preprint"
doi: "10.48550/arXiv.2612.08544"
source_url: "https://doi.org/10.48550/arXiv.2612.08544"
evidence_context: educational
page_kind: [framework, evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research, benchmark]
discipline: [language learning]
level: [primary education]
audience: [instructors, educational technology developers, researchers, software developers]
pedagogy: [game-based-learning]
technology: [generative-ai, llm, educational-nlp, open-source]
assessment: [automated-assessment, feedback]
ethics: [hallucination-risk, privacy]
sources: ["raw/papers/mcgiff-udgames-verifying-grammar-user-llm-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-assessment, benchmark, educational-nlp, feedback, game-based-learning, generative-ai, hallucination-risk, llm, llm-training-and-fine-tuning, multilingual-learning, open-source, privacy, qualitative-research, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** McGiff et al. (2026) present UDGames v1, a framework for [[game-based-learning|language-learning games]] that verifies player input and [[generative-ai|generated]] text by parsing both with Universal Dependencies and applying a language-specific rule bank instead of trusting a model's judgment. On held-out Irish minimal pairs the rule bank reaches higher pair accuracy than Gramadóir and a locally runnable [[llm|Llama]] baseline and gives more useful [[feedback]], while [[automated-assessment|automated checking]] runs deterministically and can be paired with an LLM-as-a-judge semantic check. The paper is a system description with a [[quantitative-research|quantitative evaluation]] on the Irish-BLiMP [[benchmark]] and a single-teacher qualitative review. The authors frame rule-based verification as a guard against [[hallucination-risk|hallucinated]] or erroneous material in low-resource language content, treat [[educational-nlp|linguistic parsing]] as shared infrastructure for verification and the learning interface, and release the code [[open-source|openly]] with local deployment that limits [[privacy]] exposure. Their margins are smaller on truly held-out pairs, the improved rule bank used validation errors, and no learners have used the game.

## Key Findings
1. **Rule-based UD checking separates grammatical from ungrammatical Irish sentences better than existing checkers**, beating Gramadóir on held-out pairs.
2. **The rule bank gives more diagnostic feedback than Gramadóir**, pointing at the changed word and explaining the rule far more often.
3. **A prompted local model is unreliable as a zero-shot Irish grammar judge**, flagging nearly every sentence and inventing explanations.
4. **Held-out accuracy falls below development scores**, and a second rule-bank version informed by validation errors performs better but is not strictly held out.
5. **The translation adapter produces Irish dialogue close to human references**, yet the rule bank still flags correct sentences and misses genuine adapter errors.
6. **An Irish primary-school teacher rated the game engaging and novel**, while naming onboarding, vocabulary pacing, and controls as barriers.

## How verification works

UDGames separates generation from verification. A base model generates quest text, and for a low-resource target a [[llm-training-and-fine-tuning|LoRA adapter]] is hot-swapped into the shared base model at run time. Player input and generated text then follow one path: parse to UD, retag with a lexicon, check spelling, run the rule bank. Rules are patterns over UPOS tags, features, dependencies, and lexicon lookups, each returning a hard or soft verdict with an explanation. The Irish and [[language-learning|English]] packs hold 440 and 46 rules respectively. Rules mix pattern mining, grammar references, and error analysis: 72 word-order and 82 mutation rules were mined from the Irish Dependency Treebank, and a rule is hard only if it fires on none of the 4,456 correct treebank sentences.

## What the comparison shows

The first rule bank reaches 86.5 pair accuracy on development but 58.7% on held-out validation, against 45.9% for Gramadóir; a second version reaches 72.6% after inspecting validation errors. Llama-3-8B-Instruct prefers the grammatical sentence in both orders on only 34.7% of pairs. Strength varies: verb morphology 90.1%, adverbs 52.6%, clause structure 55.3%.

Feedback differs more sharply. On 110 development pairs, UDGames points at the changed word in 84%, gives a grammar message in 92%, and supplies the correct form in 47%, while flagging only 5% of correct sentences; Gramadóir flags 23% of correct sentences. Llama flags 99% of ungrammatical and 94% of grammatical sentences; in 30 hand-read explanations, only 1 of 20 correct flags named and corrected the error, and all 10 for grammatical sentences invented one.

## Measurement noise and translation

The [[assessment-validity|benchmark labels]] are noisy. Manual review of the pairs the bank missed (144 dev, 97 val) found ambiguous pairs at 9.5% of development and 12.0% of validation items, plus label errors (13 dev, 5 val) and swapped labels (4, 2). Removing ambiguous and mislabelled pairs raises held-out accuracy from 58.7% to 70.0% and cuts development false positives from 3.2% to 1.4%; because only rule-bank failures were reviewed, adjusted scores favor it.

Translation adds weakness. Across 100 English lines, checked Irish references contained no grammatical errors, and adapter output was close (chrF 81.2, BLEU 67.5, 38 identical). The rule bank raised hard flags on 2 reference sentences (2%) and 4 adapter sentences (two genuine errors, two false alarms); the retry loop cleared three flags but fixed neither error.

## The game and the expert review

UDTelephone is an Unreal Engine 5 game built on the framework. Non-player characters send the player to question an informant and relay the answer; progression requires correct syntax without semantic drift. The rule bank judges form, treating soft flags as hints, while a judge model checks meaning against expected key facts. A well-formed but wrong report earns word points without finishing the quest.

One Irish primary-school teacher played for an hour and reviewed the game, a preliminary [[qualitative-research|qualitative review]] rather than a user study. She praised the color-coding, rewards, and word bank. She found the game a lot at once for beginners, asked for a tutorial, slower vocabulary, and alternative input, and noted synonym drift when key facts were translated back and forth.

## What this means for practice

- **Educational technology developers.** Keep verification deterministic and separate from generation, and ship each language as a pack behind one stable API so adding a language needs no engine change, which [[educational-technology-developers|teams building educational tools]] should document.
- **Instructors.** Treat flags as formative hints and review disputed cases, because soft flags mark ambiguity and the system does not replace a teacher or fluent speaker.
- **Researchers.** Report accuracy before and after label review, and test whether packs transfer to languages with fewer resources than Irish.
- **Software developers.** The JSON HTTP service and Python call make the checker easy to embed, but seek expert review before classroom use.

## Limitations

- The review involved one teacher after an hour of play; no learners have played the game.
- Only Irish and English packs exist, so transfer to other [[multilingual-learning|low-resource languages]] is untested.
- The stronger Irish rule bank was written after inspecting validation errors and is not strictly held out.
- Generated Irish depends on machine translation from a small open model, which can introduce errors or favor one dialect.

## Citation

McGiff, J., Hargitt, D., & Nikolov, N. S. (2026). [UDGames v1: Verifying the Grammar of User and LLM-Generated Text with Universal Dependencies for Low-Resource Language-Learning Games](https://doi.org/10.48550/arXiv.2612.08544). arXiv preprint arXiv:2612.08544.
