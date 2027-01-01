---
title: "Exploring the Role of Artificial Intelligence in Teaching Electricity and Magnetism to Pre-Service Physics Teachers"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-30"
type: article
authors: ["Malikova, Zh. S.", "Turmambekov, T. A.", "Ualikhanova, B. S."]
venue: "Bulletin of Ablai Khan KazUIRandWL, Series Pedagogical Sciences"
doi: "10.48371/PEDS.2026.83.4.007"
source_url: "https://bulletin-pedagogical.ablaikhan.kz/index.php/j1/article/download/2552/931"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [physics education]
level: [higher ed, undergraduate]
audience: [instructors, faculty developers, researchers]
foundations: []
pedagogy: []
technology: []
assessment: []
ethics: []
sources: ["raw/papers/malikova-ai-electricity-magnetism-physics-teachers-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Malikova, Turmambekov, and Ualikhanova (2026) asked 237 pre-service physics teachers in Kazakhstan how they regard AI tools for teaching electricity and magnetism. Students at four universities answered 12 Likert items mapped onto the Technology Acceptance Model: perceived usefulness, perceived ease of use, and intention to use. The authors analyzed the responses with partial least squares in SmartPLS. Ease of use predicted usefulness strongly and predicted intention directly, but perceived usefulness did not predict intention, against the third hypothesis. The model accounted for about 61% of the variance in usefulness and 61% in intention. The data are self-report, from three cities and five days, and validity figures in the text do not always match the tables. No teaching was observed and no learning was measured.

## Key Findings

1. **Students rated AI tools positively on every item.** Item means fell between 4.02 and 4.32 on the five-point scale.
2. **Ease of use carried the model.** It was the only predictor with a strong path to both usefulness and intention.
3. **Usefulness did not predict intention.** The path was small and not significant, which contradicts the third hypothesis and the TAM studies the authors cite.
4. **The model explained a large share of variance.** About 61% for usefulness and 61% for intention.
5. **Reliability was adequate; discrimination was borderline.** The ease-of-use to usefulness ratio sits at the threshold the authors themselves set.
6. **Physics teaching is the framing, not the object.** Items ask about laboratory data processing, complex problems, and adapting to learning tasks; none asks about a named tool or a teaching episode.
7. **Teacher preparation is the implied remedy.** The conclusion leans on cited literature to argue that physics teacher programs must build [[ai-literacy|AI literacy]] and practical skills.

## The survey

Participants were [[higher-ed|undergraduates]] in physics teacher training, physics and mathematics, physics and computer science, and scientific physics at four universities: O. Zhanibekov South Kazakhstan Pedagogical University (50 students), M. Auezov South Kazakhstan University (80), Khoja Akhmet Yassawi International Kazakh-Turkish University (73), and Abai Kazakh National Pedagogical University (34). Cities and universities were chosen deliberately, then students were sampled at random within selected physics departments. The sample was 237: 86 men and 151 women, with 56 in the first course, 106 in the second, and 75 in the third. The instrument had 12 closed items, four per construct, on a five-point agreement scale. The paper does not name any AI tool or model that students were asked to picture. Data collection ran from 16 to 20 February 2026. Estimation used PLS-SEM in SmartPLS with 5,000 bootstrap resamples, a design that treats the answers as [[quantitative-research|survey data]] throughout, and it reports Cronbach's alpha, composite reliability, average variance extracted, the Fornell–Larcker criterion, HTMT, f-squared, and R-squared.

## What the model showed

Perceived ease of use predicted perceived usefulness with a standardized coefficient of 0.783 (t = 24.175, p < 0.001), an effect the authors size as very large (f-squared 1.587). Ease of use also predicted intention directly, at 0.680 (t = 6.891, p < 0.001), with a moderate effect size of 0.457. Perceived usefulness did not predict intention: 0.124, t = 1.049, p = 0.294, with an f-squared of 0.015. The model explained 0.614 of usefulness and 0.609 of intention. Reliability was comfortable (alpha 0.881 for usefulness, 0.857 for ease of use, 0.934 for intention; AVE 0.737, 0.701, and 0.836), and the Fornell–Larcker values cleared their diagonals. Fit indices were SRMR 0.071 and NFI 0.855.

## Reading the null path

The authors describe this as a case where students find AI useful but show little intention to use it. A non-significant coefficient of 0.124 does not establish that; it establishes that usefulness adds nothing to intention beyond ease of use in this model. Two features of the estimation make that reading plausible. Usefulness and ease of use correlate at 0.783, and their HTMT ratio is 0.901, which the authors call below the 0.90 threshold in one sentence and "very close" to it in the next. If the two constructs overlap this heavily, the direct path from usefulness is hard to isolate. The practical implication the authors draw is that familiarity with the interface, not belief in the benefits, is what moves a future teacher toward use, and that [[teacher-role|teacher education]] should therefore give students hands-on time rather than arguments about value.

## What the framing can and cannot support

The introduction sets up a real problem: electric and magnetic fields, Maxwell's equations, and vector reasoning demand abstraction, and the authors cite work showing that chatbots do well on short quantitative items but misread visual representations and misapply laws. Nothing in the study tests that. The 12 items measure beliefs about teaching with AI, not teaching, and the word "readiness" in the purpose statement is operationalized as agreement with statements. The paper is honest that the data are perceptions; its conclusions about integration into the physics curriculum go beyond them.

## What this means for practice

- **Teacher educators.** If ease of use is the lever, put students in front of tools on electricity and magnetism tasks early, rather than opening with the case for AI.
- **Instructors.** Read the item means as beliefs only: students agreed that AI deepens theory and speeds laboratory data work without having tried it in this study.
- **Faculty developers.** Ask for the interface and the task, since 4.02 to 4.32 agreement on generic statements is not evidence that a specific tool fits a specific topic.
- **Researchers.** Repeat the model with a named tool, an observed teaching task, and a delayed measure of use, and check discriminant validity before interpreting the usefulness path.

## Limitations

- The study measures perceptions only. There is no teaching, no test of physics understanding, and no follow-up on whether students used AI later.
- The design is cross-sectional over five days in three cities, with undergraduate physics students only; master's students and in-service teachers are excluded.
- The instrument names no AI tool, so respondents may have pictured different systems, and the reported positive attitude cannot be tied to any product.
- Reported validity is borderline and partly contradictory: HTMT for ease of use and usefulness is 0.901, above the 0.90 threshold the text says it clears, and the reliability paragraph refers to values of "0.8" against a "0.95" threshold in a way that does not match the tables.
- Confidence is medium: the journal is peer-reviewed with a DOI and the sample spans four universities, but the analysis is a single self-report cross-section and the reporting has the inconsistencies noted above.

## Citation

Malikova, Zh. S., Turmambekov, T. A., & Ualikhanova, B. S. (2026). [*Exploring the Role of Artificial Intelligence in Teaching Electricity and Magnetism to Pre-Service Physics Teachers*](https://doi.org/10.48371/PEDS.2026.83.4.007). *Bulletin of Ablai Khan KazUIRandWL, Series Pedagogical Sciences, 83*(4), 111–125.
