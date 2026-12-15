---
title: "Balancing Teacher and Student Agency: Co-Orchestration Tool Design Supporting Real-Time Dynamic Pairing"
doi: "10.1145/3816902"
created: "2026-10-10T18:36:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [agency]
technology: [intelligent-tutoring, knowledge-tracing]
pedagogy: [collaborative-learning, student-engagement, self-regulated-learning]
audience: [educational technology developers, software developers, researchers, instructional designers]
level: [k 12]
sources: ['raw/papers/yang-balancing-teacher-student-agency-2026.md']
confidence: high
research_method: [user study]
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

> **Synthesis:** Yang et al. (2026) map how 17 teachers and 13 students want control distributed across a teacher-facing [[intelligent-tutoring|intelligent tutoring]] co-orchestration tool that dynamically pairs students for collaborative [[problem-solving|problem-solving]]. Using participatory speed dating (74 co-generated design ideas narrowed to 34 storyboarded hybrids, ranked by all 30 participants with verbalized reasoning), the authors build an agency design space along a teacher-dominated-to-student-dominated axis for seven [[teacher-role|orchestration]] challenges spanning before/during/after pairing. The headline finding is a *temporal gradient*: both stakeholder groups prefer strong teacher control in preparation and initiation, then progressively value hybrid and student control as the activity unfolds — full student control is never preferred by either group. Teachers and students align on hybrid control for content selection, monitoring, transitions, and evaluation, but *diverge* on pairing timing (teachers want more control; students want readiness signaling) and partner selection (the exact inverse — students trust teacher choice, teachers want [[student-experience|student voice]]). The practical recommendation is stage-sensitive agency: structured teacher guidance early, progressively increasing [[agency|student autonomy]] later, with bounded student proposals validated by teacher-facing [[learning-analytics|analytics]] rather than free-form mid-activity override requests.

The theoretical contribution is treating teacher and student control as independent dimensions rather than a zero-sum trade-off (after Eshel & Kohavi 2003): hybrid control means *both* groups can exercise high control simultaneously. The empirical contribution is the design space itself — 32 of the 34 ideas mapped onto a challenge × agency grid, with Kendall's W agreement coefficients per group — which turns "balance agency" into a concrete set of ranked design options per decision point. Notably, several "obviously desirable" autonomy mechanisms (students rejecting partners, switching assignments) rank *last* for teachers and near-last for students, because both groups anticipate gaming and social rather than learning-driven choices. Conversely, "save progress and resume" is the strongest cross-group consensus — abrupt, teacher-timed stops were universally disliked. The design implications generalize beyond this tool: make upcoming actions visible to students (previews, countdowns, advance notice) to build agency grounded in anticipation rather than control; accept *structured, bounded* student input (partner constraints, readiness signals) rather than real-time override; and let system-generated collaboration data — not subjective ratings — anchor future pairing decisions, since both groups distrust rating-based systems (friends rate high; rivals rate low) while both trust objective statistics.

## Key findings

- **A temporal gradient in control preference.** Both groups preferred stronger teacher control in pre-pairing preparation — students favored a quiz that informs pairing, teachers favored explicit pairing rules — and increasingly favored hybrid or student control during and after collaboration, across content, monitoring, transitions and evaluation.
- **Full student control was never preferred** by either group — the rightmost column of the design space is uniformly yellow. Student-initiated requests to change partners or assignments ranked last or near-last for both stakeholders, viewed as disruptive and gameable.
- **Cross-group alignment:** both groups wanted hybrid control for content selection, with one side proposing and the other deciding, for automated collaboration support such as NPC help and keyword detection, and for progress-preserving transitions such as saving progress and resuming.
- **The two divergences are mirror images.** Timing: teachers preferred to decide when pairing happens, fearing chaos and schedule disruption, while students preferred to signal readiness themselves so they are not rushed. Partners: students ranked teacher decisions highest, citing teachers' knowledge of skills and the risk that friends distract each other, while teachers preferred to assign partners and let students choose their role — each group wanting the *other* to hold more control here.
- **Objective data over subjective ratings for evaluation.** Students' top choice was teacher pairing based on collaboration statistics, teachers preferred mutual rating, and both ranked students rating each other last. Distrust of ratings was explicit: "students might rate their friends really high to be paired again, even if they won't be productive" (S7).
- **Teachers were the more unanimous group** in most challenges, by a wide margin, with the least agreement among them on productivity monitoring — suggesting teachers share a coherent classroom-management prior that student preferences lack.
- **NPC/automated support filled a real gap.** Both groups valued NPC help as a backup when teachers are unavailable (shy students, teacher bandwidth), though both flagged overuse and effectiveness concerns.

## What this means for practice

- **Tool designers.** Don't offer a single control dial in a teacher-facing orchestration tool — offer *stage-dependent* defaults. Structure (teacher-led) for preparation and initiation; hybrid proposals for content, monitoring, transitions, and evaluation. The paper's design space is directly reusable as a feature-priority map.
- **Tool designers.** Designing for *agency by anticipation*, use previews, countdowns and advance notice of upcoming actions to give students preparedness without handing them control — the consensus "save progress and resume" pattern, both groups' top choice, is the concrete instance.
- **Tool designers.** Accept bounded proposals, not free override. Student partner-constraints or readiness signals submitted *before* pairing, filtered through teacher-facing analytics, satisfy the student-voice demand teachers acknowledged while protecting classroom manageability.
- **Program designers.** Ground future pairing in system data, not ratings. Both groups trusted objective collaboration statistics; both distrusted peer ratings as gameable. If ratings are collected, pair them with system data and teacher adjudication, never stand alone.
- **Researchers.** The PSD method (co-generate 74 ideas → curate 34 storyboards → rank + reason) is a transferable protocol for multi-stakeholder control questions in educational AI, and the agency spectrum × challenge-stage grid is a reusable [[visualization|visualization]].

## Limitations

- Small, self-selected sample (17 teachers, 13 students; Phase 2 n=25) recruited via snowballing — not representative of districts, and participant motivation may skew toward tooling enthusiasts.
- All contexts are U.S.-based; the study's math-algebra tutoring ecosystem (MATHia + peer tutoring + BKT) is one specific configuration, and conclusions may not transfer to non-STEM or non-ITS domains.
- Storyboard-based evaluation (PSD) measures *stated preference* for designs, not enacted behavior in real classrooms; the paper explicitly notes regions of the design space (e.g., C1 with full student control) remain unmapped.
- [[qualitative-research|Qualitative]] clustering is single-study with three coders; [[quantitative-research|quantitative]] rankings are ordinal means without formal significance testing across groups — the alignment/divergence claims are descriptive.
- Audio-transcript accuracy of the Zoom caption pipeline was manually corrected, so coding depends on cleaned transcripts.

## Citation

Yang, K. B., Liu, M., Xu, L., Rummel, N., & Aleven, V. (2026). [*Balancing Teacher and Student Agency: Co-Orchestration Tool Design Supporting Real-Time Dynamic Pairing*](https://doi.org/10.1145/3816902). *Proceedings of the ACM on Human-Computer Interaction*, 10(6), Article CSCW054.
