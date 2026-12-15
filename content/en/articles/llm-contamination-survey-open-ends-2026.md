---
title: "Too Perfect to Be Human: Detecting LLM Contamination in Survey Open-Ends Depends on Respondent Satisficing"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
authors: ["Li, M."]
published: "2026"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.09082"
foundations: [interpreting-and-applying-aied-research]
technology: [llm, llm-training-and-fine-tuning]
assessment: [ai-detection, self-report-measures, assessment-validity]
methods: [research-methods-aied, ai-assisted-educational-research, quantitative-research]
ethics: [equity-in-ai-education, differential-effects-across-learner-groups]
level: [higher ed]
audience: [researchers]
research_method: [experiment]
page_kind: [evaluation]
sources: ['raw/papers/llm-contamination-survey-open-ends-2026.md']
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

> **Synthesis:** Li (2026) examines what is left of the long-standing manual filter against fraudulent survey respondents once a model can write the open-ended answer. The open-ended item worked because bad actors produced duplicative or nonsensical free text; [[llm|Large language models]] erase that signal, and what remains on short open-ends is not authorship but respondent effort. Real people satisfice, writing brief low-effort answers under time pressure, so a fluent and specific answer looks machine-written because it is good. An adaptive offender therefore evades detection by writing as tersely and unhelpfully as a hurried human, and its answers are worthless as data, while a fixed detector at a defensible false-positive rate catches almost none of them and is wrong on the overwhelming majority of the accusations it makes. Evasion does cost informativeness in every run the study tests, but that lever works only after retraining and only at a measurable cost in discarded human answers.

## Key Findings

1. **What survives on short answers is effort, not authorship.** A detector limited to surface features such as punctuation and casing matched the full model, so what it reads is how much care the respondent took.
2. **Adaptively targeted detection has no deployable operating point.** Against an offender trained to evade it, the fixed detector caught almost no bots and was wrong on most of the answers it flagged.
3. **Evading detection costs informativeness.** Across independent evasion runs with several open-weight offenders, evasion and informativeness traded off, and almost no configuration reached both the evasive and the informative corner.
4. **[[prompt-engineering|Prompting]] large models does not reach that corner.** Open-weight models asked to look lazy while staying specific remained informative and still looked machine-written, so a prompt-level fix did not solve the tradeoff.
5. **A joint criterion helps only after retraining, and at a human cost.** Requiring informativeness raised the offender's evasion floor and lifted recall on very short answers, but dropped a quarter of real human answers.

## Why the open end stopped working

[[ai-assisted-educational-research|Silicon sampling]], where researchers condition a model on demographic backstories to simulate respondents, is not the threat here: an [[llm|LLM]] answer displaces a real respondent's answer, so it is contamination to be removed however informative it is. Commercial detectors report high in-domain performance, release no data or method, and sit at chance on obfuscated short questionnaire text, and public [[benchmark|benchmarks]] for machine-generated text contain no survey open-ends. [[ai-detection|Detection research]] itself transfers badly, because curvature and perplexity-ratio detectors accumulate signal across long passages and weaken on inputs of a few words; Ghostbuster is unreliable below roughly 100 tokens, while survey open-ends have a median length of 9 words.

What remains is a corpus collected post hoc, with no intake-time trap to catch a machine, in which some unknown subset of the free text was written by no respondent at all. The question is not how to build a better classifier but what one can be trusted to tell a research team.

## The detector is measuring satisficing

A respondent satisfices when the cognitive cost of a question outweighs their motivation and gives the least effortful acceptable answer, which on an open-ended item means short, generic text or none. [[research-methods-aied|Survey methodology]] has documented the pattern for decades: answers get shorter and skips increase when a question comes later in a web questionnaire. A vanilla model writes fluent, specific, on-topic and complete text, so a detector trained on open-ends learns cues of effort and catches machine text for being too good. 14 surface features reach AUROC 0.92 on their own, and removing them lowers the full score from 0.94 to 0.69.

Because the separating signal is punctuation and capitalization rather than provenance, a threshold becomes an [[equity-in-ai-education|equity]] instrument. The stylometric detector's false-positive rate rose from 0.8% in the least informative quartile of human answers to 1.6% in the most informative, per-language rates spread from 1.0% in English to 0.4% in Spanish, and the TF-IDF member flagged short answers far more than long ones. A [[self-report-measures|self-report]] corpus of this kind penalizes people for how they type, a [[differential-effects-across-learner-groups|differential-effects]] problem for any panel with uneven literacy and a strain on [[assessment-validity|validity]] claims about the score.

## The quality-detectability frontier

An offender trained with [[reinforcement-learning|reinforcement learning]] under a strong KL penalty tries to evade a frozen defender, the defender is retrained on the offender's outputs each round, and a held-out judge scores informativeness: how specifically and substantively an answer addresses its question, independent of length. Human text is length-matched to model text so no detector wins on length alone.

The result is a tradeoff rather than an arms race. Vanilla generators score 0.91 on informativeness, real humans 0.60, and the evading offender 0.63, falling toward the human level as it evades; across 88 round points only one met both cutoffs. The tradeoff held with length partialled out (partial r of −0.73), under a cross-family judge (r of −0.67), and on a detector the offender never trained against. Prompting large models to satisfice raised evasion to 0.30 on average only by collapsing informativeness to 0.71, and the largest models were the least evasive, so untargeted scale does not buy the corner. A side experiment found a larger offender evading worse than a smaller one, since polished prose sits further from imperfect human writing.

## What the numbers mean for a real data set

Take 1,000 open-ends at a 10% bot rate with the threshold at a 1% false-positive rate. The fixed deployed detector flags about 10 responses and is wrong on more than 90% of them, so nearly all 100 bots stay in the data. The detector retrained on that adversary catches about 18 of the 100 bots and flags 9 humans, so two thirds of its flags are right, but only after retraining on the specific adversary it faces.

The informativeness filter is not free either. Dropping answers below 0.3 on the judge, a cut below the human mean of 0.60, keeps 74% of human answers, from 52% in the GESIS web-probing program to 80% in the self-rated-health program, while keeping 98% of ordinary generator text, so against ordinary model text it removes more humans than bots. Its intended target is the evading offender: of the 29 round points with evasion of 0.5 or more, 20 fall below the human mean.

A text-only authenticity score is at best a weak triage signal, to be combined with non-text signals such as timing, paste events and duplication and then routed to [[human-in-the-loop-ai|human review]]. For a detector not yet retrained on the adversary most flags are wrong, which is why [[interpreting-and-applying-aied-research|reading its operating characteristics]] before deploying it matters more than its AUROC.

## What this means for practice

- **Researchers.** Never let an authenticity score remove a respondent on its own; at a 10% bot rate the fixed detector's precision was 0.08, so its output is a queue for manual reading, and the screening rule, its false-positive rate and the human answers it removed belong in the methods section.
- **Administrators.** Budget for human coding hours rather than a detector license; the only configuration with usable precision had been retrained on the specific adversary.
- **Faculty developers.** Teach open-end design as contamination defense: probes that demand specifics, placement that does not invite skipping, and pilot checks for templated text before the main field.
- **Developers.** Publish TPR at a fixed false-positive rate and precision at a plausible base rate; this detector's mean AUROC of 0.65 sat alongside a 0.008 catch rate at 1% FPR.

## Limitations

- One access-restricted corpus of 10,669 human open-ends in three Latin-script languages, with only eight survey items that appear in both training and test data by design.
- Offenders are open-weight models in the 3–8B range trainable with [[llm-training-and-fine-tuning|GRPO]] on a single GPU; a large adaptively trained adversary is untested because checkpoints above 31B are FP8 or exceed one device.
- Informativeness is an LLM judge validated against three human coders on a single 200-response sample, and the authors call it ordinally valid but absolutely generous.
- Evasion is one minus the defender's AUROC, so text rated as more human than human text counts as evasion above 0.5.
- The informativeness filter's cost was measured only against ordinary generator text with static detectors, not against the evading offender.

## Citation

Li, M. (2026). [*Too Perfect to Be Human: Detecting LLM Contamination in Survey Open-Ends Depends on Respondent Satisficing*](https://arxiv.org/abs/2612.09082). arXiv preprint.
