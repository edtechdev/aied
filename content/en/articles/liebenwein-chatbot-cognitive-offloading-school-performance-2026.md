---
title: "AI-enhanced efficiency and AI-enabled cognitive offloading in Chatbot use: Associations with school performance among adolescents and emerging adults"
created: "2026-11-30T06:21:05-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
authors: ["Liebenwein, C.", "Wölfle, A.", "Schmuck, D."]
published: "2026"
venue: "Telematics and Informatics, Article 102491"
source_url: https://doi.org/10.1016/j.tele.2026.102491
doi: "10.1016/j.tele.2026.102491"
sources: ['raw/papers/liebenwein-chatbot-cognitive-offloading-school-performance-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [survey, structural equation modeling, thematic analysis]
page_kind: [evaluation]
level: [secondary]
audience: [instructors, learners, parents and families, researchers]
discipline: [learning sciences]
technology: [conversational-ai, generative-ai]
assessment: [learning-gains, self-report-measures]
methods: [quantitative-research, mixed-methods-research]
foundations: [cognitive-offloading, ai-literacy]
pedagogy: [metacognition, self-regulated-learning, student-ai-interaction]
ethics: [ai-misuse-learning-harm, trust]
connected_concepts: [cognitive-offloading, cognitive-surrender, self-regulated-learning, metacognition, learning-gains, self-report-measures, secondary-education, student-ai-interaction]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Liebenwein, Wölfle, and Schmuck asked 909 Austrian students aged 14 to 21 how often they use [[conversational-ai|chatbots]] for school, whether that use feels more efficient, and whether they hand the thinking itself to the tool, then modeled both accounts against self-reported grades in German, English and mathematics and against students' own judgments of their performance. Frequency went with both perceptions, but only [[cognitive-offloading|offloading]] predicted outcomes: a one-point increase on the 1–5 offloading scale went with grades a quarter of a point lower, while perceived efficiency predicted neither grades nor self-evaluation. **The benefit students feel and the cost the grades register come from the same tool, and in this sample they did not cancel.**

Chatbot use in [[secondary-education|secondary school]] is now common enough that surveys can measure its frequency, and frequency is mostly what they measure — how often, and how much faster students say their work goes. The second number is an assumption wearing a statistic's clothes: faster schoolwork is treated as at least not worse schoolwork. Most evidence bearing on that assumption comes from university samples, leaving the age band in which study habits are still being set largely unexamined.

## Key Findings

- **Frequency predicted both perceptions, and nothing else.** More frequent chatbot use was associated with both higher perceived AI-enhanced efficiency and higher offloading, which supports the two hypothesized antecedents and no more.
- **Perceived efficiency did not predict performance.** Its path to grades was small and fell short of significance (b = 0.09), its path to self-evaluation only slightly larger (b = 0.13), so hypotheses H2a and H2b were not supported.
- **Offloading predicted both, and downward.** Each point on the offloading scale came with grades a quarter of a point lower and self-evaluation close to two-fifths of a point lower.
- **Only the delegation route connected use to outcomes.** The indirect association through offloading was negative and excluded zero in both models, while both efficiency routes included zero, and frequency's own direct paths were indistinguishable from zero. Its total association with grades, −0.05, only just excluded zero.
- **The two mechanisms correlated at .51.** Zero-order correlations put efficiency against offloading at .51, offloading against grades at −.20 and efficiency against grades at −.10, and grades against self-evaluation at .67.

## How the study was run

Sixteen of 44 contacted Austrian schools across five federal states fielded the survey between May and July 2025. Of 1,225 students who started, 1,012 finished; 86 failed an attention check and 15 gave invalid or unserious open-ended answers, leaving 909 after two respondents over 21 were excluded — mean age 15.61 (SD = 1.44). Use frequency was reported for five chatbots on a six-point scale and reduced to the individually most-used tool (M = 4.23, SD = 1.46), with ChatGPT the most frequently used of the five (M = 4.12, SD = 1.54). Perceived efficiency (three items, α = .83, M = 3.59, SD = 1.10) and offloading (three items, α = .81, M = 2.48, SD = 1.08) were rated 1–5. Grades were the most recent reports in German, English and mathematics (α = .76), recoded so higher is better; subjective performance was a three-item academic self-esteem scale (α = .87). A structural equation model with 5,000 bootstrap resamples controlled for demographics, AI literacy, chatbot trust and the chatbot used.

## Two constructs that predict differently

In the structural model, frequency predicted efficiency at b = 0.35 (SE 0.03, p < .001) and offloading at b = 0.30 (SE 0.03, p < .001); offloading predicted grades at b = −0.25 (SE 0.06, p < .001) and self-evaluation at b = −0.37 (SE 0.07, p < .001).

AI-enhanced efficiency is the learner's sense of reaching school goals with less time and effort, following Hoffman and Schraw; AI-enabled offloading is the perceived delegation of intrinsic cognitive work — the processing the material itself requires — which the paper separates from harmless offloading of extraneous load. The efficiency items ask whether the tool makes schoolwork easier and faster; the offloading items ask whether the student adopts its answers without thinking much about them.

Those items sit close together, at r = .51, and the two-factor measurement model fits well (χ²/df = 4.49, CFI = .97, TLI = .95, RMSEA = .06 [.06, .07], loadings from .62 to .92), which establishes that the structure is admissible, not that the factors are independent. The case for separation rests on prediction instead: one antecedent, different outcomes. A single disposition could hardly be unrelated to grades on one measure and reliably negative on the other. The offloading item about adopting answers without thinking also shades toward [[cognitive-surrender|surrender]] — giving up the evaluative role rather than delegating a lookup — a line the scale does not fully police.

## Why feeling faster did not show up in grades

The authors' explanation is that the optimal outcome is the student's to define. Efficiency means reaching self-set goals with fewer resources, and a student whose goal is to finish the worksheet can hit it while learning less. They add the speedup illusion: a tool can raise perceived efficiency without raising efficiency, and fluent explanations can leave students overestimating what they know. The efficiency measure reports on the task, not on retained knowledge.

Decomposed, the model puts the association in one place. Frequency reached grades through offloading at b = −0.07 (SE = 0.02, 95% CI [−0.113, −0.039]) and self-evaluation at b = −0.11 (SE = 0.02, 95% CI [−0.156, −0.069]); the efficiency routes were b = 0.03 (95% CI [−0.011, 0.072]) and b = 0.04 (95% CI [−0.006, 0.095]), intervals that include zero but are not tight enough to rule a small effect out. Total effects were b = −0.05 (95% CI [−0.105, −0.003]) on grades and b = −0.02 (95% CI [−0.092, 0.030]) on self-evaluation.

The criterion is imperfect in the same direction: grades are teacher judgments in three subjects, partly earned on work done at home with the tool, and at zero order efficiency correlated −.10 with them. None of this makes offloading a cause — a struggling student may delegate more — but it locates the association in delegation rather than in frequency.

## What separates the two groups in their own words

An adjunct qualitative pass compared open-ended responses from students at least one standard deviation above (n = 154) and below (n = 165) the offloading mean — 936 entries from a pooled 2,526, coded with Kuckartz's structuring content analysis. What differed was not whether students used chatbots for school but how they folded them into the work. Low-offloading students named external triggers — time pressure, stress, a topic a parent could not explain — used the tool for mock exams, practice exercises and step-by-step explanations, and voiced suspicion of its accuracy. High-offloading students added low motivation ("when I don't want to study"), described handing over whole homework tasks, and worried less about error; one held that "ChatGPT uses sources from the internet, which makes it very trustworthy."

The contrast points at [[self-regulated-learning|self-regulation]] rather than at the tool. A chatbot used to generate a practice test supports [[metacognition|metacognitive]] monitoring; the same chatbot used to produce the homework removes the occasion for it. Frequency scores both identically, which is why its path to grades was flat.

## What this means for practice

- **Students.** Judge a session by whether you could redo the task unaided, not by how fast it went; treat a draft you did not write as a task you have not yet learned.
- **Instructors.** Ask for the process rather than policing frequency — which prompts were used, what the student rejected, what they can now explain — and set tasks where output must be checked against a second source; the students who offloaded most were also the least worried about accuracy.
- **Parents and families.** The signal is whether homework is being handed over, not how many hours the chatbot is open; the low-offloading students named time pressure and stress, so protecting time removes part of the demand.
- **School leaders.** Survey how students use AI, not only how often; a frequency item here would have suggested a benefit the grades did not confirm.
- **Researchers.** Do not build the two constructs from items that overlap in wording, and prefer achievement measures produced without the tool available, because a self-reported grade partly earned on chatbot-assisted homework cannot separate [[learning-gains|learning]] from task completion. A short item set on [[student-ai-interaction|how students work with the tool]] would carry more than another frequency item.

## Limitations

- The design is cross-sectional, so no causal or temporal ordering can be established and the reverse path, poorer students delegating more, remains open.
- Sixteen of 44 contacted schools took part; the sample overrepresents female students (60.9%) and academically oriented secondary schools (69.3%), so it is not representative of Austrian students of this age.
- Achievement is self-reported grades in three subjects and may partly reflect work done with the tool, which the authors concede.
- Efficiency and offloading are three-item [[self-report-measures|self-report]] scales and are open to social desirability and recall error; the paper's own remedy is behavioral measurement.
- [[ai-literacy|AI literacy]] entered only as a four-item knowledge test with a mean of 3.17 out of 4 (SD = 0.89), close to ceiling, so the control for digital skill was coarse.
- The qualitative arm rests on responses averaging about 27 characters and five words, with themes not counted within groups and no intercoder reliability, so the prevalence of any theme is unknown.

## Citation

Liebenwein, C., Wölfle, A., & Schmuck, D. (2026). [*AI-enhanced efficiency and AI-enabled cognitive offloading in Chatbot use: Associations with school performance among adolescents and emerging adults*](https://doi.org/10.1016/j.tele.2026.102491). *Telematics and Informatics*, Article 102491.
