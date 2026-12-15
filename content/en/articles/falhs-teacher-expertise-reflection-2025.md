---
title: How expertise levels shape preferences and reflection needs — towards AI reflection systems for teacher empowerment
doi: "10.1007/978-3-032-03873-9_11"
created: "2026-10-10T19:42:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [teacher-role]
technology: [learning-analytics]
pedagogy: [professional-training, self-regulated-learning]
audience: [researchers, educational technology developers]
level: [k 12]
sources: ['raw/papers/falhs-teacher-expertise-reflection-2025.md']
confidence: high
research_method: [survey]
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: drafting
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Falhs et al. (2025) of 100 US K–12 teachers (57 with eight or more years of experience) asks how [[teacher-role|teacher]] reflection practices and [[learning-analytics|analytics]] preferences vary by experience — the design question being whether AI reflection systems built on teacher and student data should be one-size-fits-all or expertise-adapted. The answer is strongly expertise-dependent. Less experienced teachers cite lack of time as a top reflection obstacle almost three times as often as experienced teachers, while experienced teachers more often report difficulty tracking student performance and take more motivation from informal feedback. On analytics, experienced teachers want evidence on improved learning after helping a student and on their own [[pedagogy|teaching methods]], while less experienced teachers want student disengagement and emotion analytics — immediate, concrete data on specific classroom issues. Less experienced teachers need structured, prompt-like guidance plus engagement and affect analytics; experienced teachers need flexible, longitudinal analysis, so the complexity and concreteness of AI recommendations should be *tuned to experience level*, addressing the common one-size-fits-all failure of teacher [[visualization|dashboards]].

The mechanism the authors propose for the time obstacle: novice teachers may lack the routines for translating didactic knowledge into practice, making reflection feel time-consuming, so automated monitoring + actionable insights offer both systematic reflection opportunities and time savings. The survey design is disciplined: median split at nine years (Berliner), top-three ranking items, binomial tests (chosen for power over rank comparison), and an ad-hoc power analysis confirming the sample was large enough to detect a moderate choice-behavior difference. The findings align with expert–novice vision research (experts select relevant information and interpret deeply; novices fixate on classroom-interaction details). The honest framing: [[self-report-measures|self-report measures]], a formative step toward a broader user-centered [[design-thinking|design process]], and the noted need for [[ai-literacy|AI literacy]] so teachers can use the analytics effectively.

## Key findings

- **Time is the novice's obstacle:** less experienced teachers cite lack of time for reflection as a top concern at three times the rate of experienced teachers, while experienced teachers' top obstacle is tracking student performance.
- **Preferences split by what the analytics is about:** experienced teachers want analytics on teaching methods and improved learning; less experienced teachers want disengagement and emotion analytics — concrete, immediate classroom-issue data.
- **Motivators differ too:** informal feedback drives experienced teachers more; improvement-oriented goals motivate both.
- **Trends worth noting:** student learning and progress data are preferred by experienced teachers, feedback on their own teaching by less experienced teachers — directionally consistent with the adaptation thesis.
- **Design rule derived:** tune recommendation complexity and concreteness to experience — structured prompts for novices, flexible in-depth analysis for experts.

## What this means for practice

- **Program designers.** Make experience level a first-class [[personalized-learning|personalization]] dimension — novice mode (structured prompts, engagement and affect analytics, concrete next steps) versus expert mode (longitudinal learning and teaching analytics, flexible exploration).
- **Program designers.** Automatic event monitoring with actionable insights directly targets the novice time barrier; the system's value includes freeing the time reflection requires.
- **Program designers.** Treat this as evidence against one-size-fits-all teacher dashboards; the needs-centered adaptation call aligns with prior work (Saar et al. on experience-level needs, Fütterer on tailored PD).
- **Faculty developers.** AI literacy is a named prerequisite for deployment: the analytics only pay off if teachers can interpret them.

## Limitations

- Self-report survey (no usage data from an actual deployed system); a formative first step, as the authors state.
- US sample recruited via Prolific (online, compensated) — generalizability to other contexts limited.
- Binary experience split at nine years misses finer-grained experience effects and non-linear development.
- Experience-level differences in *preferences*, not in actual system-use behavior or learning outcomes.
- Recruitment/coding details for "formal vs. informal feedback" distinction are compressed at short-paper length.

## Citation

Falhs, A.-C., Borchers, C., Echeverria, V., Yang, K., Rummel, N., & Aleven, V. (2025). [*How expertise levels shape preferences and reflection needs — towards AI reflection systems for teacher empowerment*](https://doi.org/10.1007/978-3-032-03873-9_11). In *Two Decades of TEL: EC-TEL 2025*, LNCS, pp. 120–125. Springer.
