---
title: "Automated Identification of Teacher Autonomy-Supportive Behaviors Based on Self-Determination Theory: A Deep Learning-Based Text Modeling Approach"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-26T06:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/zu-automated-teacher-autonomy-support-2026.md"]
authors: ["Yatong Zu", "Yu Feng", "Tongyu Zhao", "Hao Xu", "Jian Li"]
venue: "Behavioral Sciences"
doi: "10.3390/bs16122274"
source_url: "https://www.mdpi.com/2076-328X/16/12/2274"
evidence_context: educational
page_kind: [evaluation]
research_method: [instrument development]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [researchers, faculty developers, instructional designers]
foundations: [theories-and-frameworks]
pedagogy: [self-determination-theory, motivation]
technology: [educational-nlp, speech-and-voice-technologies, machine-learning]
assessment: [assessment-validity, automated-assessment]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-26"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zu et al. (2026) test whether verbal indicators of autonomy support and control, defined by [[self-determination-theory|self-determination theory]] (SDT), can be identified automatically in authentic Chinese university teacher talk. Their blended approach pairs a theory-derived codebook and independent expert annotation with [[educational-nlp|educational NLP]] on transcripts from [[speech-and-voice-technologies|automatic speech recognition]]. Two trained psychologists coded 5,203 teacher utterances from eight lectures, forming a consensus corpus that was overwhelmingly neutral. Their BERT–BiLSTM–CNN classifier reached a macro F1 of 30.2% in five-fold evaluation, well above imbalance-determined references, though architecture and loss differences stayed within fold variation. The authors describe the method as a retrieval aid for expert review, not a measure of students' motivational experience.

## Key Findings
1. **A theory-derived codebook can be applied reliably to transcripts.** Two trained psychologists applied a 14-label scheme to authentic lecture transcripts and agreed on 94% of utterances, showing experts can code acts from language alone.
2. **Neutral talk dominated the corpus.** Neutral teacher talk made up 85% of the consensus data, leaving only a few hundred supportive and controlling utterances for model training.
3. **Contextual models beat the class distribution.** The best neural configuration reached a macro F1 near 30%, more than three times the imbalance-determined reference.
4. **Broad orientations were far easier than fine-grained acts.** Collapsing labels to support, control, and neutral raised macro F1 to 60%, and only about one in twenty errors crossed orientation.
5. **Rare behaviors clustered in particular lectures.** Several rare categories were concentrated in single lecture segments, and macro F1 fell by roughly fourteen points when contiguous blocks were held out.
6. **Surface words did not determine function.** The modal word for "should" appeared in hundreds of utterances but marked an actual should statement in only a small share of them.

## Building a codebook that survives the transcript
The team adapted an established SDT observation scheme into 14 utterance-level labels: seven support-related (hints, praise, offers of choice, perspective taking, invitations to talk, encouragement, responsiveness), six control-related (directives, should statements, deadlines, controlling questions, supplied and exhibited answers), and a residual neutral label. Non-verbal behaviors and duration-based features were excluded or reduced to verbal realizations, and a neutral class was added for exhaustive coverage.

Two psychologists independently coded 5,203 utterances, reaching a Cohen's κ of 0.818 and identical labels on 94.25%. The 4,904 agreed cases formed the modeling corpus: 397 supportive, 327 controlling, and 4,180 neutral. Speech recognition errors were retained deliberately. That matters because every should statement carries a modal marker and praise and encouragement average about 27 characters, so one misrecognized word can change the apparent function.

## What the classifier recovered and what it missed
The BERT–BiLSTM–CNN classifier, trained with an adaptive class-dependent cost, reached a macro F1 of 30.2% (95% confidence interval 22.3 to 38.1) in five-fold evaluation. That was more than three times the always-neutral reference of 6.6% and the prior-matched reference of 7.1%. Accuracy of 86.7% stayed near the 85.2% majority rate.

A transparent character n-gram model reached 33.8%, so the evidence concerns feasibility, not architectural superiority. BERT variants ranged from 25.6% to 30.2% against fold standard deviations of 4.4 to 6.9 points, and loss treatments differed by at most 1.6 points. Collapsing labels to the three orientations raised macro F1 to 60.4%: only 5.0% of non-neutral utterances received the opposite orientation, while 41.2% were left in neutral talk.

A contiguous-block partition tested dependence on shared lecture context. Macro F1 fell from 33.8% to 19.8%, while accuracy moved only from 82.2% to 80.8%. The gap concentrated in small categories: 24 of 26 responsiveness utterances, 16 of 18 encouragement utterances, and 10 of 14 praise utterances sat in the fifth segment. Some teachers and activities produce most instances of a behavior, so estimates for rare categories partly reflect shared context. That weakens [[assessment-validity|validity]] claims for individual acts and makes lecture- and teacher-disjoint evaluation the next step.

## Words signal function only in context
The corpus-level cue analysis, a form of [[discourse-analysis|discourse analysis]], showed recognizable lexical signatures. The phrase for "for example" occurred in 66% of hints, the word for "should" in 90% of should statements, and the word for "discuss" in 98% of invitations to talk. Only 7.5% of the 345 utterances containing the word for "should" were coded as should statements, because it also carries an epistemic sense. Of 83 utterances containing "minute," 38 were coded as deadlines and 35 as neutral talk.

Annotators coded instructional function rather than vocabulary, which matches the SDT claim that the same wording can support or control depending on its role. It also explains where classification is hardest: should statements and controlling questions use common neutral words and had the lowest recall. A single utterance rarely settles the boundary between hint and answer, choice and controlling question, or deadline demand and organizational time.

## What this means for practice
- **Researchers.** Use the pipeline as a retrieval layer that surfaces candidate episodes for expert review, and report per-label counts with explicit undercount caveats.
- **Faculty developers.** Frame flagged utterances as prompts for professional conversation, always with surrounding turns, a confidence score, and a chance to correct the label.
- **Instructional designers.** Build review interfaces that preserve the surrounding exchange and, where possible, student turns and prosody.
- **Administrators.** Do not use these outputs for appraisal; current accuracy and rare-category instability do not support teacher evaluation.

## Limitations
- The corpus covers eight lectures by seven teachers, all male, in one country and one lecture-dominated format, so generalization is untested.
- Main folds were utterance-level, allowing the same lecture in training and test; the contiguous analysis only approximates a lecture-disjoint design.
- Only teacher speech was recorded, so student turns, prosody, and visual behavior are absent, and speech recognition errors were retained, which hits short function-word categories hardest.
- The 299 disagreed utterances were excluded, so estimates describe clearer examples, and small categories had fewer than four test examples per fold.
- No student motivation or learning measures were collected, so labels record expert judgments of verbal function, not motivational effects.

## Citation

Zu, Y., Feng, Y., Zhao, T., Xu, H., & Li, J. (2026). [*Automated Identification of Teacher Autonomy-Supportive Behaviors Based on Self-Determination Theory: A Deep Learning-Based Text Modeling Approach*](https://www.mdpi.com/2076-328X/16/12/2274). *Behavioral Sciences, 16*(12), 2274. https://doi.org/10.3390/bs16122274
