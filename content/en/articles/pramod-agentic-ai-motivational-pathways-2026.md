---
title: "Agentic AI in educational environments and its association with social and motivational pathways to learning performance"
doi: "10.1007/s44217-026-02168-4"
created: "2026-09-19T04:05:00-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
foundations: [agentic-ai, human-ai-collaboration]
pedagogy: [self-determination-theory, motivation, student-engagement]
technology: [generative-ai, personalized-learning]
assessment: [self-report-measures, learning-gains]
methods: [quantitative-research]
research_method: [survey, structural equation modeling]
discipline: [business education]
level: [higher ed]
audience: [instructors, instructional designers, software developers, administrators]
sources: ['raw/papers/pramod-agentic-ai-motivational-pathways-2026.md']
confidence: medium
reviewed_by: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Pramod and Patil surveyed 398 students enrolled in business and management programs across India who had already used AI-supported learning platforms, and tested one structural model with PLS-SEM: do [[agentic-ai|agentic AI]] environments reach perceived learning performance through [[motivation|motivation]], through social presence, or both? Both pathways ran. Perceived autonomy was the strongest motivational driver, ahead of competence and relatedness; interactivity and information sharing built perceived social presence far more than a collaborative environment did. Motivation and social presence then predicted [[student-engagement|learner engagement]] at similar strength, and engagement predicted perceived learning performance more strongly than any other path in the model. The authors read the result as a design argument: agentic AI should be built as a [[pedagogical-agent|learning partner]] that protects autonomy and creates social presence, not as an automation layer. Every construct, performance included, was [[self-report-measures|self-reported]] in a single cross-sectional wave.

## Key Findings

1. **Autonomy outran the other psychological needs.** Perceived autonomy fed [[motivation|motivation]] more strongly than competence or relatedness did, so participants responded most to agentic AI that let them steer the process rather than simply to what it could do for them.
2. **Social presence came from interaction, not collaboration.** Interactivity and information sharing both shaped perceived [[community-of-inquiry|social presence]] more strongly than the collaborative-environment construct did inside the same model.
3. **Both pathways converged on engagement.** Learning motivation and social presence predicted [[student-engagement|engagement]] at close to the same strength, and engagement was then the strongest predictor of perceived learning performance.
4. **The model held up statistically.** Every fit index cleared its conventional threshold, the model accounted for between roughly a third and a half of the variance in each construct, and all nine hypothesized paths were significant.
5. **Effect sizes were uneven, not uniform.** The indirect routes through relatedness were the weakest in the model, while autonomy and competence carried most of the motivational effect.
6. **"Performance" is a perception.** The outcome measure captures what learners believe they achieved, not grades, assignment outcomes or [[learning-analytics|learning analytics]], and the authors say so explicitly.

## What the study did, and what it measured

The design is a perception-based survey rather than an evaluation of a system. Students in MBA, PGDM or BBA programs across several Indian [[business-education|business schools]] were invited by purposive sampling through institutional channels between October and December 2025, and 398 valid responses were analyzed in SmartPLS. Users of [[generative-ai|ChatGPT]] Agent, Claude with Agent and Grammarly AI Agents counted as examples of [[agentic-ai|agentic AI]]; the authors treat "agentic" as a learner perception and say plainly that they verified no tool's autonomy. The instrument combines Self-Determination Theory items (autonomy, competence, relatedness), [[community-of-inquiry|social presence]] constructs and measures of motivation, engagement and perceived performance, with factor loadings, composite reliability and AVE all clearing their thresholds.

## Two pathways into engagement, and where the weight sits

[[self-determination-theory|Self-Determination Theory]] supplies the first mechanism and it behaves conventionally here: needs satisfaction predicts motivation, and autonomy dominates. The authors connect that to what separates agentic AI from prompt-driven tools: it plans, recommends and reroutes learning paths, which students read as control over their own process. The second mechanism is social: the more responsive and information-rich the agent, the more learners reported a sense of human contact in an online class, which in turn fed engagement. The two paths were close enough (0.533 and 0.493) that the paper declines to rank them, arguing that motivation-only designs leave the social route on the table.

## What the authors take from it

The implications section addresses four audiences in turn. Institutions should design for psychological needs rather than information delivery. Educators and [[stakeholders|instructional designers]] should add agentic AI as an aid that personalizes guidance and adaptive feedback while keeping human interaction intact. Developers should treat responsiveness, contextual feedback and collaboration facilitation as the features that manufacture perceived social presence. And because engagement carried the largest coefficient on the way to perceived performance, the authors argue that [[personalized-learning|personalization]] and motivational design matter more than automation depth. They close by naming what their data cannot speak to: implementation, instructional quality, cost, [[teacher-role|teacher]] workload and the shifting division of labor between educator and system.

## What this means for practice

- **Instructors.** Treat the agent as one participant in the course rather than the course itself: the model's social route ran through interaction and information sharing, which a responsive agent can supply, but the paper's own recommendation is to preserve educator-learner interaction alongside it.
- **Instructional designers.** Design for autonomy first — let learners set and revise goals with the agent — since that need produced the largest motivational coefficient, and resistance to being managed by a system is what the competence and relatedness coefficients are smaller than.
- **Developers and product teams.** Perceived social presence is a design output, not a nicety: responsiveness, contextual feedback and visible facilitation moved it more than a collaboration feature did (0.468 and 0.323 against 0.184).
- **Administrators.** This supports the psychological case for agentic AI, not the productivity case: nothing here shows better grades, so do not adopt on its strength without local outcome data.

## Limitations

- One cross-sectional survey wave of 398 purposively recruited business students in India, so the structural relations are associations at a single moment, and the authors state that no causal or long-term reading is warranted.
- Every construct including the outcome is a self-report measure, so perceived learning performance stands in for achievement; grades, assignment quality and analytics were not collected.
- Agentic capability was assumed rather than verified: no tool's actual autonomy or architecture was inspected, and participants may have used different underlying technologies under the same label.
- Potentially important variables were excluded by design — digital literacy, prior [[online-teaching-and-learning|online learning]] experience, objective AI competence, age, institutional affiliation, voluntary versus required adoption, and the specific tools used.

## Citation

Pramod, D., & Patil, K. P. (2026). [*Agentic AI in educational environments and its association with social and motivational pathways to learning performance*](https://doi.org/10.1007/s44217-026-02168-4). *Discover Education*, 5(929).
