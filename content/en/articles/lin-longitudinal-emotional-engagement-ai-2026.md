---
title: "Longitudinal insights into emotional engagement in student–AI dialogues"
created: "2026-12-17T05:53:13-05:00"
updated: "2026-12-17T05:53:13-05:00"
type: article
authors: ["Xi Lin", "Lingfei Luan", "Kristen Gregory", "Ken Luterbach", "Yan Dai", "Sarah Sconyers"]
venue: "British Journal of Educational Technology"
published: "2026"
doi: "10.1111/bjet.70108"
evidence_context: educational
foundations: [human-ai-collaboration, learner-identity]
pedagogy: [online-teaching-and-learning, student-engagement, empathy, well-being, student-ai-interaction]
technology: [conversational-ai, generative-ai, llm]
assessment: [self-report-measures]
methods: [longitudinal-research, mixed-methods-research]
ethics: [trust, privacy]
level: [graduate]
audience: [instructors, researchers, instructional designers]
research_method: [longitudinal study]
sources: ["raw/papers/lin-longitudinal-emotional-engagement-ai-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Lin et al. (2026) ask whether graduate students express negative emotion more freely with ChatGPT than with classmates, how concerns change across a semester, and whether early emotional openness predicts later participation. The study combines a broad comparison of discussion posts with a semester-long student-level analysis. Drawing on discussion posts, AI prompts, and coded reflections from two graduate education courses, the authors find that ChatGPT-directed writing contains more negative emotion—especially anger and disgust—than peer-directed posts, while fear and sadness show no contextual difference. Expressions of concern were descriptively more common late in the semester alongside more positive comments, but the change was not statistically significant. Early emotional openness was associated with later [[student-engagement|engagement]], whereas the same association measured late in the semester was weaker. The authors interpret student–AI dialogue through [[human-ai-collaboration|human–AI interaction]] as a comparatively permissive affective space, and they argue that educators should treat early openness as a cue for human support rather than a learning outcome to reward, weighing disclosure's benefits against [[privacy|privacy]] and over-reliance risks.

## Key Findings

1. **Negative emotion surfaces more with AI than with peers.** ChatGPT-directed posts showed more negative emotion than peer-directed ones, driven by anger and disgust, not fear or sadness.
2. **Frustration is shared selectively.** Students voiced task-related frustration toward ChatGPT more than vulnerability-related feelings, which the authors read as selective disinhibition.
3. **Criticism stays cushioned.** ChatGPT-directed posts used hedged or polite criticism more often than direct complaint, which the authors attribute to the visible forum.
4. **Concerns rise descriptively, not conclusively.** Concern was more common late in the semester alongside more positive expression, but the increase was not significant and the analysis underpowered.
5. **Concerns become more critical.** Early posts focused on technical difficulties; later posts questioned ChatGPT's biases and response patterns, a shift toward metacognition.
6. **Early openness tracks later participation.** Early-semester openness correlated with later activity change and persistence; late-semester openness showed a weaker, non-significant association.
7. **Continuation intentions dominate.** Positive persistence language outnumbered negative language by 14.8:1, though the authors caution the ratio is unstable and term-level.

## Why ChatGPT may feel like a permitted audience

Using social information processing theory, affective learning, and control-value theory, the authors argue that ChatGPT, a [[generative-ai|generative AI]] tool, lowers social risk: students appraise it as unable to judge them, and its consistent, non-judgmental tone reinforces that permissiveness. Their data support a narrower claim: negative emotion was higher in ChatGPT-directed posts, driven by anger and disgust, while fear and sadness did not differ. They also concede that ChatGPT exchanges were private while peer posts were visible to the instructor and classmates, so criticizing a classmate carried interpersonal costs. Softening fits that visibility: 37.7% of ChatGPT-directed posts softened criticism, against 11.5% with direct complaints.

## What changed over the semester

The [[longitudinal-research|longitudinal]] component followed 44 students across two [[self-report-measures|structured reflection]] points and their posts. Expressions of concern rose from 37.5% of early posts to 57.0% late in the semester, but the comparison was not significant and post-hoc power was 40.5%. Positive expression rose in parallel. Early concerns were technical; later ones questioned ChatGPT's biases and response patterns, a shift the authors call directional.

Openness measured early correlated with later activity change (r = 0.516) and persistence indicators (r = 0.447); late-semester openness was weaker and non-significant (r = 0.289, p = 0.058). Positive persistence language outnumbered negative by 14.8:1, but the authors warn the ratio rests on five negative indicators and is term-level.

## Affective spaces and their ethical limits

AI-mediated learning environments can become affective spaces without being designed as such. Because ChatGPT invites disclosure and stores what students type, openness carries over-disclosure, dependency, and over-reliance risks that may reduce help-seeking. Legal protection is uneven: the European Parliament's AI Act supplements the General Data Protection Regulation, but most provisions on emotional data target biometric systems, leaving non-anonymous disclosures thinly protected. The paper recommends that institutions avoid assessing emotional disclosure, bar sharing sensitive information with commercial platforms, use contracted platforms when AI is required and graded, and offer non-AI alternatives. Designers should not engineer disclosure, but treat emotional signals as prompts for human check-ins that support [[well-being|well-being]].

## What this means for practice

- **Instructors.** Treat early openness as a cue for a private check-in, not a learning outcome to grade; do not require emotional disclosure for credit.
- **Instructional designers.** When a course requires ChatGPT, keep disclosure optional and ungraded, explain what the platform records, and provide non-AI alternatives.
- **Administrators.** Where commercial AI use is required and graded, contract compliant platforms, prohibit sensitive information sharing, offer non-AI alternatives, and fund human follow-up.
- **Researchers.** Use student-level paired data, recruit beyond one program, validate classifiers across groups, and report power for temporal tests.

## Limitations

- The sample is graduate education students at one US research institution, with student-level analysis from one section of 44 and no demographic data.
- The temporal comparison is aggregate and unpaired by student: the early module had 24 posts, post-hoc power was 40.5%, and the risk interval included 1.
- Emotion detection used a pre-trained DistilRoBERTa classifier without fine-tuning (model-human agreement κ = 0.78 on 200 posts), and mixed emotions may be missed.
- The named forum was visible to the instructor and peers, likely suppressing disclosure; the authors argue both contexts share this constraint, but absolute openness is unknown.
- Data came from different courses, only ChatGPT was studied, and the openness–engagement analyses are correlational; the 14.8:1 ratio rests on five negative indicators and is term-level.

## Scope and open questions

The study addresses one tool, one discipline, and one program type. Whether the pattern holds for undergraduates, other fields, or other AI systems is untested, and the data cannot separate the private–public setting from ChatGPT's design.

Two follow-ups would settle what remains open: anonymous or private AI exchanges to establish absolute disclosure, and time-series data to test whether early openness drives participation or merely marks students already inclined to engage. Governance for non-anonymous emotional disclosures, which biometric-focused rules do not reach, remains unresolved.

## Citation

Lin, X., Luan, L., Gregory, K., Luterbach, K., Dai, Y., & Sconyers, S. (2026). [*Longitudinal insights into emotional engagement in student–AI dialogues*](https://doi.org/10.1111/bjet.70108). *British Journal of Educational Technology*. Advance online publication.
