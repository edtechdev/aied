---
title: "Symmetrical and asymmetrical insights into student adoption of AI-enhanced digital educational systems"
doi: "10.3389/fpsyg.2026.1970854"
created: "2026-11-04T13:24:11-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
sources: ['raw/papers/zhang-ai-enhanced-systems-adoption-ann-nca-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
level: [higher ed, undergraduate]
audience: [instructors, administrators, educational technology developers, researchers]
technology: [technology-acceptance-model, personalized-learning]
pedagogy: [student-ai-interaction]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-04"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Zhang, Xin, and Qing (2026) surveyed 301 Chinese [[higher-ed|university]] students who had used an AI-enhanced learning system in the previous 12 months, then ran three analyses on the same data: [[quantitative-research|PLS-SEM]] for average linear paths, a [[machine-learning|neural network]] for predictor importance, and necessary condition analysis for floors. Ease of use was the strongest predictor of intention in both the path model and the network, yet it was not a necessary condition: students reached high intention without it. Usefulness was necessary, but only weakly. Underneath both results sits a feature-level pattern: [[personalized-learning|personalization]], intelligence, content completeness and interactivity each moved exactly one of the two [[technology-acceptance-model|TAM]] beliefs, responsiveness moved both, and [[anthropomorphism|anthropomorphism]] moved neither.

## Key Findings

1. **One sample, three analyses.** Questionnaires went out between November and December 2025 to students at Chinese universities; 19 incomplete responses were dropped, leaving 301 usable cases against a sample-size requirement of 160. Just over half were women, about a third were 18 to 24 and about a third 25 to 34, and every item used a 7-point Likert scale.
2. **Ease of use outweighed usefulness in the path model.** Perceived ease of use held a stronger path to behavioral intention than perceived usefulness, and the model explained about a quarter of the variance in intention with good fit.
3. **The functional features split across the two beliefs.** Personalization raised usefulness but not ease of use. Intelligence raised ease of use but not usefulness. Content completeness did the same, lifting ease of use and leaving usefulness alone.
4. **So did the experiential features, with one exception.** Interactivity raised usefulness and not ease of use, while responsiveness raised both. Anthropomorphism raised neither. Eight of the fourteen sub-hypotheses were supported.
5. **The network reproduced the ranking.** Cross-validation produced stable prediction error across the three models, and normalized importance put ease of use clearly ahead of usefulness; personalization led the usefulness model and content completeness led the ease-of-use model.
6. **One necessary condition survived.** Usefulness was the only condition with a significant necessity effect, and every effect size in the table fell inside the band the authors class as small. Ease of use produced no necessity effect at all.
7. **The bottleneck is staged.** At low intention only responsiveness was required, and only barely; usefulness first appeared around the middle of the scale, and at the ceiling all six features and both beliefs became conditions, usefulness leading.
8. **[[educational-measurement|Measurement]] was conventional and clean.** Loadings cleared the usual threshold, reliability ran high across constructs, convergent and discriminant checks passed, multicollinearity stayed clear of concern, and a common-method test found no dominant first factor.

## Two beliefs, two separate doors

The study's most useful structural result is negative in form: the six stimuli do not collapse into a single "system quality" factor that lifts both acceptance beliefs together. Four of the six moved exactly one belief, and the split does not follow the obvious content-versus-interface line. Personalization and interactivity changed perceived value; intelligence and content completeness changed perceived effort.

The authors' explanation is that each feature removes a different cost. Personalization aligns content with what a student needs, so it reads as value. Intelligence automates choices in the background, and content completeness removes platform-switching, so both read as reduced effort. Interactivity produces feedback and engagement, which reads as value. That mapping is plausible, but its real lesson is that it could not have been predicted from the feature taxonomy alone — each mapping needed both outcomes measured.

The anthropomorphism null is the sharpest instance. [[conversational-ai|Conversational agents]] and human-like prompts are widely argued to raise [[community-of-inquiry|social presence]] and lower the psychological distance of using a system. Here anthropomorphism moved neither belief, and both coefficients were indistinguishable from zero. The authors offer two readings: students may not attend to human-like design at all, or the implementations they used may not have reached a level where it registers. Either reading is a caution for [[student-ai-interaction|student–AI interaction]] design claims that rest on anthropomorphism alone.

What the design cannot tell us is whether these features behave as separate stimuli in students' heads or whether the survey simply asked about them separately. Six correlated ratings of one platform, collected at one time, will always admit a clean per-construct pattern.

## The strongest driver is not the necessary one

The paper separates two questions that TAM studies usually merge. Which belief moves intention most? Ease of use, by a clear margin, and both the linear model and the network agree. Which belief must be present before high intention is reachable at all? Usefulness, and only usefulness, at d = 0.027.

That inversion is the paper's actual claim, and it is worth stating precisely. A strong path coefficient says that a unit of ease of use buys intention on average. A necessity effect says that below some level of usefulness, high intention is essentially absent regardless of everything else. The two can point at different constructs, and here they do.

The sizes matter for how far the claim travels. An effect of 0.027 sits at the bottom of the small band, and the authors say so, describing the practical constraint as limited. Ease of use, the dominant predictor, produced a necessity effect of exactly zero. So the honest summary is not "usefulness is the gate" but "usefulness is a weak gate and ease of use is no gate at all" — a thinner necessity story than the abstract's framing suggests.

The bottleneck table rescues part of it, because necessity turns out to be level-dependent. At moderate intention only responsiveness binds, and at 0.3% it barely binds. At the top of the scale the structure changes: usefulness becomes the largest single requirement at 12.2%, with ease of use just behind. Necessity, in other words, is a statement about a chosen target level, not a property of a variable.

## A staged bottleneck rather than a single lever

Read as a sequence, the bottleneck table describes a plausible user journey. Responsiveness is the only thing standing between a student and a low-to-moderate intention, which matches what a slow or silent system does to a first session. Usefulness joins the constraint once intention passes the midpoint, and at the ceiling every feature contributes something.

That ordering is more actionable than a ranked list of coefficients, because it implies an order of operations. A team that spends its first cycle on content depth while latency is poor is optimizing the wrong stage. A team that has fixed responsiveness and stops there will plateau around the middle of the scale, where usefulness begins to bind.

The [[technology-acceptance-model|TAM]] layer supplies the two beliefs but not the stimuli; the stimulus–organism–response framing supplies the stimuli but treats the organism as a black box. Bolting them together is what lets the paper place six design features upstream of two cognitions, and it is also why the model explains about a quarter of intention rather than more.

## What this means for practice

- **Instructors.** Fix responsiveness before depth, with [[curriculum-design|course designers]] as co-owners of that order: it was the only condition required at low and moderate intention levels, and the one feature that raised both acceptance beliefs. Where it is missing, the [[teacher-role|teacher]] absorbs the wait.
- **Program designers.** Budget features module by module, not evenly. Personalization is the lever for perceived value; intelligence and content structure are the levers for perceived ease of use, and neither substitutes for the other.
- **Administrators.** Treat latency and feedback speed as an operational commitment rather than a nice-to-have, and write it into what [[administrator|administration]] contracts for. In this sample it was the earliest binding constraint on whether students formed any intention at all.
- **Researchers.** Report necessity at a named target level, and do not read a necessity effect size as importance. Here the top-ranked predictor had no necessity effect and the necessary condition was the weaker of the two.

## Limitations

- Cross-sectional [[self-report-measures|self-report]] data with intention as the only outcome; no usage logs, no follow-up, and no experimental manipulation, so every path is an association at one time.
- Convenience plus snowball sampling of students at Chinese universities, recruited through faculty and social media, with no sampling frame and no test of representativeness.
- Both the features and the beliefs are perceptions of one unnamed class of systems, so the study cannot separate design quality from students' prior expectations of AI tools.
- Necessity effects are all small and rest on permutation tests with 10,000 resamples; the authors concede that neural network architecture and NCA threshold choices are partly subjective.
- R² = 0.244 for intention leaves most of the variance outside the model, and the six features are treated as independent stimuli when real platforms bundle them.
- Anthropomorphism was measured as a perception of the interface, not manipulated, so the null is a null of association rather than of design effect.

## Citation

Zhang, X., Xin, L., & Qing, Z. (2026). [Symmetrical and asymmetrical insights into student adoption of AI-enhanced digital educational systems](https://doi.org/10.3389/fpsyg.2026.1970854). *Frontiers in Psychology, 17*, 1970854.
