---
title: "Enhancing PISA-aligned argumentation skills of prospective biology teachers through generative artificial intelligence"
doi: "10.3389/feduc.2026.1862623"
created: "2026-10-13T09:08:48-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/genai-socratic-tutor-biology-argumentation-2026.md']
confidence: medium
page_kind: [evaluation]
research_method: [quasi-experiment]
discipline: [biology education, teacher education]
level: [higher ed, undergraduate]
pedagogy: [socratic-method, constructivist]
technology: [generative-ai, llm]
foundations: [critical-thinking]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-10-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Ergasheva et al. (2026) report that a quasi-experimental study with 124 prospective biology teachers tested whether ChatGPT-4 configured as a [[socratic-method|Socratic tutor]] could build the argumentation skills that PISA treats as markers of scientific literacy. The [[generative-ai|generative AI]] condition, in which the [[llm|LLM]] pressed students on rebuttals and counterevidence, outperformed peer discussion on overall argumentation quality after controlling for baseline scores. Gains concentrated in the hardest Toulmin components — rebuttal skills and counter-evidence evaluation — while claim formation barely moved. The authors are explicit that the design cannot separate the AI medium from the structured [[biology-education|biology education]] pedagogy it carried, because the control condition received no equivalent structured rebuttal task. For [[teacher-education|teacher education]], the study offers a fully specified [[prompt-engineering|prompt engineering]] protocol alongside a caution: the tutor was a 2023-era model driven through the consumer interface.

## Key Findings

1. After controlling for baseline argumentation scores, students taught by the AI Socratic tutor reached an adjusted mean of 3.91 against 3.21 for peer discussion — a moderate-to-large advantage in the quality of written argumentation.
2. Gains were asymmetric: rebuttal skills rose to 2.74 against 1.83, and counter-evidence evaluation improved by a similar margin, while claim formation moved only modestly.
3. Students with the AI tutor gained argumentation quality at 0.214 points per week against 0.096 for peer discussion, and the gap widened across the eight weeks.
4. Coded discourse shifted sharply: acknowledgment of limitations rose from 15.4% to 78.8% of coded turns, and counter-argument integration and epistemic hedging rose comparably, so students were qualifying claims and weighing opposing evidence far more often.
5. More experimental students reached the top PISA levels: 29.1% attained Levels 4–5 against 9.7% in the control group, so the top bands held a larger share of the tutored class, not just a few strong students.
6. Germane cognitive load rose (4.3 against 3.1) while extraneous load fell, suggesting the tutoring added productive rather than counterproductive demand: students worked harder on the reasoning itself, not on managing a confusing interface.
7. The benefit was uneven: the treatment interacted with prior critical thinking, so students who began with stronger [[critical-thinking|critical thinking]] gained more from the tutor than classmates who started weaker.

## Method and Evidence

A [[pedagogy|pedagogical]] university in Uzbekistan supplied 124 third-year [[biology-education|biology education]] students, allocated as two intact class sections of 62 rather than randomized individually. The power analysis used GPower 3.1 with a medium effect size (f = 0.25), α = 0.05, and 1-β = 0.80; the sample averaged 21.4 years (SD = 1.24), and was 68% female and 32% male. Both groups met for 90-minute weekly seminars across eight weeks, analyzing the same socio-scientific issues — global warming, GMO safety, vaccines, and CRISPR [[ethics|ethics]] — plus one novel transfer scenario at post-test. The control group ran four-to-five-member peer discussions entirely offline under a signed [[academic-integrity|academic integrity]] contract, with the educator restricted to a supervisory role. The experimental group debated GPT-4 agents in real time. Instruments were the PISA-aligned TAP 5-level [[rubrics|rubric]] (CVI = 0.92; Cronbach's α = 0.84; inter-rater κ = 0.87), five component sub-rubrics, a 9-item, 7-point cognitive load scale, and a five-indicator discourse framework (κ = 0.84). ANCOVA, run in SPSS 28.0, used pre-test TAP score as the sole covariate.

## Effects on Argumentation

The headline result is a condition effect on overall [[critical-thinking|argumentation]] quality: treatment explained 10.5% of the variance in argumentation quality. Adjusted means were 3.91 for the experimental group and 3.21 for the control group, a difference of 0.70 with a 95% CI of [0.45, 0.95]. Both groups began at Level 2, defined as claim plus basic evidence. Component analysis shows where the movement occurred: rebuttal F(1,121) = 33.89, p < .001, ηp2 = .219, d = 0.88; counter-evidence F(1,121) = 30.47, p < .001, ηp2 = .201, d = 0.98; evidence quality d = 0.47; warrant construction d = 0.49; claim formation d = 0.33. Weekly tracking captured the divergence in pace, 0.214 versus 0.096 points per week. The PISA distribution confirms the shift: 18 experimental students (29.1%) reached Levels 4–5 against 6 control students (9.7%), χ² = 16.34 with Cramér's V = 0.36.

## Designing the Socratic Tutor

The intervention is specified closely enough to replicate. The system role was "a strict, skeptical, and critically thinking biology professor" whose goal was not to give answers but to expose logical errors. The interaction algorithm deconstructed each claim into Toulmin components, demanded scientific sources when evidence was missing, supplied strong counter-rebuttals, and closed with open questions that placed students in cognitive dissonance. Constraints restricted the tutor to scientifically consensual facts and barred discussion of personal beliefs. A one-week pilot with 12 students showed that the first version produced overly aggressive rebuttals, so the tone was softened from "extremely critical" to "Socratic doubt." The "Human-Controlled-AI" principle added two safeguards: an instruction to rely only on indexed databases such as PubMed and ScienceDirect, and "Fact Verification" tasks requiring students to compare each AI rebuttal with textbooks or reliable external sources. Fidelity was audited on 15% of anonymized dialogues, where 94% of students were working according to the designated argumentation protocol.

## Cognitive Load and Learner Differences

Supporting measures suggest the tutoring demanded effort without overwhelming students. Germane cognitive load rose from M = 3.1 in the control group to 4.3 in the experimental group (d = 1.22), while extraneous load fell from 3.8 to 3.2. Task engagement (5.2 vs. 6.1) and perceived learning (4.8 vs. 5.7) both improved. The authors read this pattern as evidence against [[cognitive-offloading|cognitive offloading]], though that construct was not measured directly, and they tie it to hybrid regulation rather than to dependency. Moderation analysis complicates the picture: the Critical Thinking × Treatment interaction was significant (β = 0.67, SE = 0.19, t = 3.53, p < .001, ΔR2 = .089), indicating treatment-effect heterogeneity, and prior GPA × Treatment reached only p = .018. Under a Bonferroni correction across the 13 tests conducted (adjusted α = .0038), evidence quality (p = .015) and warrant construction (p = .012) would no longer be significant, while rebuttal and counter-evidence remain so. Gender × Treatment was not significant (p = .571).

## What this means for practice

- **Instructors.** Configure the model as an antagonist that refuses to answer, requires sources when a claim arrives without evidence, and closes each exchange with an open question; a softened "Socratic doubt" tone performed better than an "extremely critical" one during piloting.
- **Instructors.** Pair the tutor with mandatory fact-verification: students compared every AI rebuttal against textbooks or indexed sources, a low-cost safeguard against [[hallucination-risk|hallucination risk]] that doubles as [[metacognition|metacognitive]] practice.
- **[[teacher-role|Teacher]] educators.** Treat [[prompt-engineering|pedagogical prompt engineering]] as a teachable competence — the difference between a tool that hands over answers and one that produces cognitive conflict lies entirely in the system instruction.
- **Curriculum designers.** Assess the argument a student builds against the machine rather than the writing produced with it, and expect the largest returns where rebuttal and counter-evidence are deliberately structured into the task.
- **Curriculum designers.** Replacing portions of traditional seminars with human-AI debate sessions is the paper's own route to individualization under instructor shortages, but only if the peer condition receives an equally structured rebuttal task, which this study's control group did not.

## Limitations

- Single pedagogical university in Uzbekistan covering one socio-scientific topic domain; the authors state that generalizability beyond this institution, country, discipline, and topic remains untested.
- Quasi-experimental nonequivalent-groups design: 62-student intact class sections were allocated administratively, so participants were not individually randomized.
- The tutor was ChatGPT-4 (GPT-4, a 2023-era model) used through the consumer interface, so temperature, token limits, and other API-level parameters were unavailable and the model snapshot could change with platform updates.
- Eight-week horizon with no follow-up, which the authors say may not be long enough for stable, transferable argumentative practice.
- Outcomes were measured on Toulmin-pattern scores, and the design cannot isolate the AI medium from the structured pedagogical protocol it delivered.
- Fidelity monitoring was asymmetric: 15% of AI-condition dialogues were audited, while control-group peer discussions received no equivalent structured check, and control-group non-use of generative AI rested on [[self-report-measures|self-report]].

## Citation

Ergasheva, G. S., Raupova, M. H., Chowdhury, S. A., & Rakhmatova, S. T. (2026). [*Enhancing PISA-aligned argumentation skills of prospective biology teachers through generative artificial intelligence*](https://doi.org/10.3389/feduc.2026.1862623). *Frontiers in Education*.
