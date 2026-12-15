---
title: Improving hybrid human-AI tutoring by differentiating human tutor roles based on student needs
created: "2026-10-10T18:56:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [ai-education]
technology: [intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [feedback, learning-gains]
ethics: [equity-in-ai-education]
audience: [researchers, administrators, instructors]
level: [k 12]
sources: ['raw/papers/2605.11155.md']
confidence: high
research_method: [quasi-experiment]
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

> **Synthesis:** Gurung et al. (2026) test a differentiated human-[[intelligent-tutoring|AI tutoring]] policy: lower-performing students (below the within-grade median on prior state tests) get **proactive** tutoring — the human tutor initiates support — while higher-performing students get **reactive**, on-demand support. Using a difference-in-discontinuities design (fall AI-only period vs. spring hybrid period, 635 students in grades 5–8, IXL as the AI tutor), the authors find that hybrid human-AI tutoring produces large overall gains over the AI-only baseline: **25% more time on task, 36% higher skill proficiency, and 61% greater academic growth** (standardized MAP). Crucially, proactive and reactive tutoring produce *comparable* time-on-task and skill-proficiency gains — the two groups achieve similar outcomes through different support mechanisms. No significant MAP-growth difference appears at the cutoff itself, though proactive tutoring shows marginally higher average growth, concentrated among students farther below the cutoff; the pattern narrows [[learning-gains|achievement gaps]] rather than just raising averages. The policy implication is a cost-scaling lever: one tutor per session can serve more students if the high performers opt into reactive support, without sacrificing their outcomes.

The mechanism story is coherent with the prior evidence the paper builds on: automated tutors (ITS) are less effective for lower-performing students (Steenbergen-Hu & Cooper [[meta-analysis-systematic-review|meta-analysis]]) because some needs — accountability, motivation — exceed what software provides, while higher performers are better equipped to use [[adaptive-learning|adaptive systems]] independently. Proactive support supplies exactly the [[motivation|motivational]]/accountability dimension for the students who need it; reactive support preserves pace and autonomy for those who don't. The result also replicates Borchers et al.'s engagement findings (25% time-on-task, 38% skill proficiency) but adds the differentiated-policy contrast. The honest limits are the design: DiDC is quasi-experimental (the authors name an [[rct]] of policy vs. business-as-usual as the stronger test, complicated ethically once you know proactive support helps), the allocation is dichotomous (a single median cutoff misses within-group nuance), and the 75% proactive advantage is marginal (p = .065). A secondary finding worth noting: students showed greater benefits with female tutors, pointing at relational dynamics that neither the policy nor the platform currently models.

## Key findings

- **Hybrid tutoring beats AI-only substantially.** Students gained about a quarter more time on task, a third higher skill proficiency, and three-fifths greater academic growth than in the fall AI-only baseline — roughly twice the expected national NWEA growth norms.
- **The differentiated policy doesn't trade one group off for the other.** Proactive (below-median) and reactive (at/above-median) students achieved comparable time-on-task and skill-proficiency gains through different support mechanisms — proactive sustained engagement for strugglers; reactive preserved independent pacing for strong students.
- **No cutoff discontinuity in MAP growth** between the two arms, but proactive tutoring averaged marginally higher growth, concentrated below the cutoff — the gap-narrowing pattern the authors highlight.
- **Consistent with Borchers et al.** (25% time-on-task, 38% skill proficiency from human-AI access) — this study's contribution is the *differentiation*, not the hybrid effect itself.
- **Tutor demographics matter:** students showed greater benefits paired with female tutors, an unexploited relational variable in current allocation policies.

## What this means for practice

- **Program designers.** Differentiated allocation is the cost lever. Proactive support for below-median students, reactive for above — one tutor session can serve more students without measurable loss for the reactive group.
- **Program leaders.** For [[equity-in-ai-education|equity]] arguments, the proactive arm's gap-narrowing pattern (larger effects farther below the cutoff) is the evidence that hybrid tutoring can compress achievement gaps, not just lift averages.
- **Researchers.** For measurement design, the DiDC design (compare the spring discontinuity to the fall null discontinuity) is a reusable quasi-experimental template when randomizing support allocation is ethically blocked.
- **Program designers.** For future platform work, the dichotomous cutoff is the acknowledged weak point — within-group need variation, tutor-student relational fit, and demographic [[differential-effects-across-learner-groups|differential effects]] are all open for [[personalized-learning|personalization]].

## Limitations

- Quasi-experimental DiDC with national growth norms as the reference rather than a matched control; the authors call for an RCT of the policy against business-as-usual, complicated ethically once proactive support is known to help.
- One middle school in a Mid-Atlantic U.S. state during the 2024–2025 school year, with 635 of approximately 1,000 eligible students opting in through informed consent; the provider and platform are single (IXL), grades 5–8 mathematics.
- Prior-year state test scores existed for 557 of the 635 students; the remaining 78 were newly enrolled, so cutoff placement rested on less information for them.
- The proactive advantage is marginal (p = .065): the full-sample trend was 26% (p = .086), so the gap-narrowing claim rests on concentration below the cutoff rather than a significant cutoff interaction.
- A dichotomous median split misses within-group heterogeneity — the students farthest below the cutoff are precisely the ones the design cannot distinguish.
- Tutor demographic effects are reported as an observation, not analyzed with the design's inferential machinery.

## Citation

Gurung, A., Gao, G., Gutterman, J., Thomas, D. R., Gupta, S., Branstetter, L., Brunskill, E., Aleven, V., & Koedinger, K. R. (2026). [*Improving hybrid human-AI tutoring by differentiating human tutor roles based on student needs*](https://educationaldatamining.org/edm2026/proceedings/2026.EDM.full-papers.266/index.html). *Proceedings of the 19th International Conference on Educational Data Mining (EDM 2026)*, paper 266. arXiv:2605.11155.
