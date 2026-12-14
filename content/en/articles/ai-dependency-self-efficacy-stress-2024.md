---
title: "Do you have AI dependency? The roles of academic self-efficacy, academic stress, and performance expectations on problematic AI usage behavior"
created: "2026-12-11T12:51:54-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
doi: "10.1186/s41239-024-00467-0"
published: "2024"
sources: ['raw/papers/ai-dependency-self-efficacy-stress-2024.md']
confidence: high
contributors: [editor]
evidence_context: educational
foundations: [reducing-ai-misuse]
pedagogy: [self-efficacy, anxiety-and-stress, motivation]
ethics: [ai-misuse-learning-harm]
methods: [quantitative-research]
research_method: [survey]
level: [higher ed]
audience: [researchers, instructors]
page_kind: [evaluation]
discipline: []
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Zhang, Zhao, Zhou, and Kim surveyed 300 university students in Seoul who had used ChatGPT and tested a serial mediation model built on the I-PACE account of problematic technology use. Academic [[self-efficacy]] did not predict AI dependency directly. It reached dependency only through [[anxiety-and-stress|academic stress]], which raised students' performance expectations of the tool, which in turn drove dependency; those expectations were the strongest proximal predictor in the model. Students described the harm as lost capacity — laziness first, then reduced creativity and weaker critical and independent thinking — with the tool's inaccuracy ranked behind them.

## Key Findings

1. **Low academic confidence alone did not produce dependency.** Students who doubted their ability to handle coursework were not, on average, more dependent on ChatGPT; the link was weak and not statistically significant, contradicting the authors' first hypothesis.
2. **Stress was the hinge.** Students with weaker academic self-efficacy reported more academic stress, and more stressed students reported more dependency, so confidence mattered only by way of strain.
3. **Performance expectations were the strongest predictor.** The belief that ChatGPT would help them perform better tracked dependency more closely than any other variable in the model, correlating with it at 0.575, well ahead of stress and of confidence itself.
4. **The mediation ran in two steps, not one.** Stress raised performance expectations, and expectations raised dependency; expectations alone transmitted nothing, stress alone transmitted little, and the path that joined both was significant.
5. **Use was academic rather than emotional.** 84% used ChatGPT for academic help such as homework tutoring and research guidance, while only 9% sought psychological support from it, so dependency formed around coursework rather than companionship.
6. **Students named effort loss as the leading harm.** Increased laziness drew 113 mentions and reduced creativity 112, making inertia and diminished originality the two most frequently reported consequences.
7. **Misinformation and weakened judgment followed.** Incorrect information drew 67 mentions, with reduced critical and independent thinking close behind, and smaller numbers of students named plagiarism and copyright risk.

## Study Design & Method

The study is a cross-sectional online survey run in August 2023 through a commercial South Korean panel, with university students in Seoul screened for prior ChatGPT use; 300 participants were analyzed. All constructs were measured on five-point Likert scales adapted from published instruments and translated into Korean, with two bilingual researchers reviewing the translation: seven items for self-efficacy, seven for stress, three for performance expectations, and six for dependency, the last adapted from a Facebook addiction scale. Reported reliabilities were 0.885, 0.702, 0.908, and 0.852, making stress the least reliable measure in the set.

Hypotheses were tested with Model 6 of the PROCESS macro, a serial mediation model, using 5,000 bootstrap samples and bias-corrected percentile intervals. Mean dependency was 2.806 against means of 3.568 for stress, 3.782 for performance expectations, and 3.796 for self-efficacy, placing the sample mid-scale rather than at a clinical extreme. A separate open-ended question asked respondents to write at least two words about the negative impacts of ChatGPT; two translators rendered the answers into English, the authors merged spelling variants, and the results were displayed as word clouds.

## Why dependency follows the appraisal of stress, not the appeal of the tool

The I-PACE model orders problematic use as a sequence: a person factor shapes an affective response, that response shapes a cognition about the behavior, and the cognition shapes execution. Read through that sequence, the coefficients put dependency downstream of how students appraise their situation, not downstream of what the tool can do. The direct path from academic self-efficacy to dependency was essentially flat (β = −0.040, with an interval spanning zero), and the zero-order correlation was −0.116. Whatever pulls students into dependence, it is not simply the absence of confidence looking for a crutch.

Stress supplies the first leg. Lower self-efficacy predicted higher academic stress (β = −0.217), stress predicted dependency (β = 0.143), and the indirect effect was significant but small (β = −0.028). The decisive coefficient sits one step further along: performance expectations predicted dependency at β = 0.548, several times the stress path and the largest estimate in the model. Crucially, self-efficacy did not predict performance expectations (β = −0.048, interval spanning zero), so expectations cannot be the channel through which confidence operates; they are fed by stress instead (β = 0.154), and the serial indirect effect through both was significant (β = −0.017).

The mechanism is an appraisal chain, not a usefulness judgment. A student who doubts their capacity experiences coursework as threatening; the threat makes the promise of a quick, competent answer attractive; and that promise, held as a belief about performance rather than about the tool's design, becomes the proximate cause of dependence. In I-PACE terms the expectation is a cognitive bias, an illusion of what the technology will deliver under pressure. This explains why the effect is easy to miss: confidence does work only in the presence of strain, so samples that do not vary in stress will show little. It also explains why instruction aimed at tool skills or accuracy warnings is poorly matched. Teaching students how a model fails changes what they know about the instrument; it leaves intact the appraisal that the task is threatening and the belief that the instrument secures the grade.

## Connection to the broader knowledge base

The result gives a motivational origin story to two constructs usually discussed as habits of mind. [[cognitive-offloading]] describes delegating a cognitive step to an external system, and [[cognitive-surrender]] describes giving up the attempt to understand altogether; this study suggests that surrender is preceded by a shift in what the learner expects the task to cost and the tool to return. The capacity losses students reported — creativity, [[critical-thinking|critical thinking]], independent thinking, and information judgment — follow the [[deskilling]] trajectory those constructs predict, though here they are perceptions rather than measured abilities. The strongest predictor belongs to the trust literature: an expectation of improved performance that outruns the tool's actual reliability is miscalibrated [[trust-calibration|trust]], and the pattern resembles [[automation-bias|automation bias]] in that the expected payoff, not the observed accuracy, governs use. Because the stress in the model came from grades and job prospects, [[assessment|assessment]] design sits upstream of the whole chain.

## What this means for practice

- **Instructors.** Reduce avoidable pressure where AI is easiest to lean on: staged deadlines, revision after feedback, fewer single-shot high-stakes submissions. Stress is the hinge in the model and is partly manufactured by course design.
- **Instructors.** Do not rely on accuracy warnings or tool demonstrations as the main response. Target the belief that AI guarantees a better outcome by having students compare their own unaided work with tool-assisted work on the same task.
- **Program designers.** Build [[reducing-ai-misuse]] content around capability rather than cheating. Students volunteered laziness and lost creativity far more often than plagiarism, so the case for restraint is strongest when made as one about their own developing judgment.
- **Support staff.** Screen for dependency alongside academic stress and [[anxiety-and-stress|anxiety]], since the students most at risk are those under strain rather than those most enthusiastic about the technology; only 9% used it for psychological support, so the presenting problem will usually be academic.
- **Researchers.** Test whether stress reduction or expectation recalibration moves dependency, since the chain locates the actionable variables there rather than in tool literacy alone.

## Limitations

- The design is cross-sectional, so the ordering the model imposes — confidence, then stress, then expectations, then dependency — cannot be confirmed as causal; a longitudinal design is the authors' own recommendation.
- Participants were university students in Seoul recruited through an online panel and screened for ChatGPT experience, limiting generalization to other countries, systems, and students who avoid the tool.
- All measures are self-report, and the consequences analysis rests on a single open-ended question, making the ranking of harms a record of what students believe rather than a measurement of what happened to their abilities.
- The authors note that they treated reliance on AI as one phenomenon, without separating permitted assistance under course rules from contract cheating, so the study cannot say whether the same motivational chain drives both.

## Citation

Zhang, S., Zhao, X., Zhou, T., & Kim, J. H. (2024). [*Do you have AI dependency? The roles of academic self-efficacy, academic stress, and performance expectations on problematic AI usage behavior*](https://doi.org/10.1186/s41239-024-00467-0). *International Journal of Educational Technology in Higher Education, 21*(1), 34.
