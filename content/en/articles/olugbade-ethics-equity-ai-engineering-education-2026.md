---
title: "Ethics and equity in artificial intelligence adoption in engineering education"
created: "2026-12-16T10:16:27-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
published: "2026-12-15"
authors: ["Olugbade, D.", "Ayanwale, M. A.", "Nurhayati, S.", "Chiu, T. K. F."]
venue: "Discover Education, 5, 1490"
doi: "10.1007/s44217-026-02486-7"
source_url: "https://doi.org/10.1007/s44217-026-02486-7"
sources: ['raw/papers/olugbade-ethics-equity-ai-engineering-education-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
audience: [administrators, faculty developers, instructors, policymakers, researchers]
level: [higher ed]
discipline: [engineering education]
technology: [generative-ai, llm, learning-analytics]
pedagogy: [professional-training]
assessment: [automated-assessment, self-report-measures]
methods: [mixed-methods-research, quantitative-research, qualitative-research]
foundations: [teacher-ai-competency, teacher-role]
institutions: [educational-policy-ai]
ethics: [equity-in-ai-education, privacy]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
---

> **Synthesis:** Olugbade et al. (2026) surveyed 125 academic staff in one Nigerian university's [[engineering-education|engineering]] faculty about artificial intelligence use, ethical concern, and fair access, pairing a questionnaire with open-ended responses. Staff recognized AI-enabled learning management systems and [[generative-ai|generative AI]] far more widely than the specialized tools that simulate engineering practice or predict learning. Professors rated AI's pedagogical value higher than senior lecturers and graduate assistants did, a difference the authors call an AI pedagogical readiness gap between ranks: staff can know a tool without seeing a use for it. Respondents reporting no institutional [[educational-policy-ai|AI policy]] also reported more ethical concern, though ethics training and policy absence were too entwined to separate. Perceptions of equitable access and engagement tracked departmental advocacy and training more closely than platform access alone. Working from TPACK and critical pedagogy, the authors argue that adoption depends on governance, support, and locally distributed access rather than on supplying tools.

## Key Findings

1. **Familiarity is broad for everyday tools and thin for specialized ones.** Nearly all staff knew AI-enabled learning management systems and most knew generative AI, but only about half knew lab simulations and few had met predictive learning analytics.
2. **Professors see more pedagogical value in AI than their colleagues do.** They rated AI higher than senior lecturers and graduate assistants for adapting instruction, speeding feedback, and personalizing learning, a gap tied to practice rather than awareness.
3. **Absent institutional policy goes with more ethical concern.** Staff who said their institution had no AI policy reported greater concern about privacy, bias, and transparency.
4. **Heavier AI use accompanies more concern, not less.** Frequent users reported somewhat higher ethical concern, undercutting the idea that worries fade with familiarity.
5. **Departmental advocacy and training outweigh platform access.** Favorable equity and engagement ratings tracked local advocacy and AI training more strongly than platform access.

## Who was asked, and what they knew

One Nigerian university's engineering faculties employed 316 eligible staff; 125 returned valid questionnaires, a 39.6% response rate, comprising 32 professors, 68 senior lecturers, and 25 graduate assistants. Items used five-point scales adapted from TPACK-based work on [[teacher-ai-competency|teacher AI competency]]; one open-ended question supplied the qualitative strand.

Familiarity was counted at or above the midpoint. AI-enabled learning management systems drew the most recognition (94.4%), then generative AI and automated grading systems (81.6% each). AI simulations in labs reached 54.4% and [[learning-analytics|predictive learning analytics]] 8.8%: the tools most often proposed as bridges between theory and practice are among the least known.

## A readiness gap by academic rank

Role groups differed on all three outcomes in a multivariate analysis of variance (Wilks' Λ = 0.445, F(6, 240) = 19.99, p < .001), with the largest effect on personalization (partial η² = 0.451). Professors rated instructional adaptivity, feedback efficiency, and personalization higher than both other groups; senior lecturers exceeded graduate assistants on adaptivity only, and the remaining null results are inconclusive given modest power.

The authors call this an AI pedagogical readiness gap, but familiarity was not analyzed by academic rank, and autonomy, experience, and response style remain competing explanations.

## Ethics, policy, and a confounded training effect

Six items covered privacy, data access, consent, bias, transparency, and fairness; three cross-loaded in an exploratory factor analysis, so the authors used one composite. Staff reporting no institutional AI policy scored higher on that composite (B = 0.468, SE = 0.101, p < .001) with AI-use frequency held constant, and more frequent use also went with higher concern (B = 0.160, p = .004). The model explained 15.3% of the variance; the cross-sectional design cannot show that [[educational-policy-ai|policy absence]] causes [[privacy|ethical concern]].

Ethics training could not be separated: training and policy absence correlated at r = −.98 (variance inflation factors 27.26 and 28.39). A training-only model showed a negative association, but the two cannot be told apart. Open-ended responses raised cyberattacks, regulation, monitoring, and hallucination, but none named a missing policy.

## Equity, advocacy, and platform access

High AI users were far more likely to report the highest equity category: 81.3% against 6.5% of low users (χ²(2) = 72.54, p < .001). That could mean use brings a sense of fairer access, or that staff already equipped to use it are the ones reporting it.

Departmental advocacy (OR = 12.26) and AI training (OR = 8.33) were the strongest correlates of a favorable equity-and-engagement rating; platform access was weaker and borderline (OR = 2.34, p = .049). Confidence intervals are wide, and [[equity-in-ai-education|equity]] and engagement were scored as one outcome, so the data cannot say which moves. Both equalizing and dividing dynamics can coexist in one institution; connectivity went unmeasured.

## What this means for practice

- **Instructors.** Name the teaching task before the tool: which feedback you would trust, which adaptation you could defend, and what students should know about how it was checked.
- **Faculty developers.** Make applied integration the unit of professional learning, such as adapting a problem set, lab brief, or rubric, and give senior lecturers and graduate assistants priority.
- **Administrators.** Publish a short policy covering data handling, acceptable use, and accountability, and pair any platform license with training and a departmental advocate.
- **Policymakers.** Fund staff development and departmental support alongside connectivity and licenses, and ask institutions to track who is reached.

## Limitations

- One engineering faculty at one Nigerian university: 125 of 316 eligible staff (39.6%), with 32 professors, 68 senior lecturers, and 25 graduate assistants, and no administrative staff. Graduate assistant comparisons are imprecise; the findings describe this setting, not higher education generally.
- Self-report, single source, cross-sectional: no classroom was observed and no student outcomes were measured, and professors' uniformly high ratings leave a response-style explanation open.
- Ethics training and policy absence correlated at r = −.98 (variance inflation factors 27.26 and 28.39), so their separate contributions are unknown; the reduced model explained 15.3% of the variance with non-normal residuals.
- Equity and engagement were combined into one outcome, and the ethical-concern factor structure was exploratory with cross-loading items.

## Citation

Olugbade, D., Ayanwale, M. A., Nurhayati, S., & Chiu, T. K. F. (2026). [*Ethics and equity in artificial intelligence adoption in engineering education*](https://doi.org/10.1007/s44217-026-02486-7). Discover Education, 5, 1490.
