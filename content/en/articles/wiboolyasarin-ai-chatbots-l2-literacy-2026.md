---
title: "What Makes AI-Chatbots Pedagogically Valuable for L2 Literacy? Initial Psychometric Evaluation of a Design-Features Framework"
created: "2026-11-23T11:30:00-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
page_kind: [framework]
research_method: [instrument development, survey]
evidence_context: educational
discipline: [language learning]
level: [higher ed]
audience: [instructors, instructional designers, educational technology developers, researchers]
pedagogy: [scaffolding, game-based-learning]
technology: [conversational-ai]
assessment: [educational-measurement, self-report-measures]
methods: [quantitative-research]
confidence: medium
sources: ['raw/papers/wiboolyasarin-ai-chatbots-l2-literacy-2026.md']
source_url: "https://doi.org/10.1016/j.caeo.2026.100436"
doi: "10.1016/j.caeo.2026.100436"
source_depth: full text
contributors: [editor]
verified: [citation, numbers, links]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: drafting
    date: "2026-11-23"
    agent: hermes-agent
---

> **Synthesis:** Wiboolyasarin, Wiboolyasarin, Kamonsawad, Tiranant, and Jinowat (2026) asked what makes a gamified educational chatbot valuable for second-language reading and writing, then tested the answer rather than assuming it. Surveying 533 Thai pre-service teachers, in-service teachers and [[higher-ed|university]] lecturers, they built a design-feature questionnaire through literature synthesis, interviews, Q-methodology, expert review and a pilot, then reduced and refined it with exploratory and confirmatory modeling. Three interpretable domains emerged — adaptive, accessible and classroom-integrated support; gamified motivation and progress tracking; and pedagogically rich, culturally relevant content delivery — but the domains were too strongly correlated to stand as separate scales. A bifactor representation fit best and showed a dominant general factor of perceived pedagogical design quality with smaller domain-specific residuals. The authors present the resulting 39-item pool as provisional and require independent validation before evaluative use.

## Key Findings

- **Three content domains organize design priorities.** Educators distinguished adaptive, accessible and classroom-integrated support; gamified motivation and progress tracking; and pedagogically rich, culturally relevant content delivery.
- **The three domains did not hold up as separable constructs.** Confirmatory models found extremely high correlations between every pair of domains and failed standard discriminant checks, so the authors reject treating them as independent subscales.
- **A broad general factor dominated the item pool.** A strict one-factor model fit worse than the correlated three-domain model, but a bifactor model fit better than both, and most common and reliable variance belonged to an overall perception of pedagogical design quality.
- **Six items were removed on combined statistical and substantive grounds.** Near-duplicate, double-barreled, misallocated or expected-outcome items were dropped, leaving 39 items split 21, five and 13 across the domains.
- **Refinement sharpened measurement without changing the structure.** The refined bifactor model fit better than the refined three-domain model, while the general factor stayed dominant and domain-specific variance stayed small.
- **The measure is provisional by design.** The authors state that independent validation, cross-context replication and testing against functioning chatbots are needed before formal evaluation or comparative scoring.

## Who was surveyed and how the instrument was built

The sample comprised 533 respondents: pre-service teachers, in-service teachers and university lecturers. Most were female, and affiliations were primarily universities and schools, with a smaller college group. Geographically, the largest share was based in Bangkok and the metropolitan area, followed by the northeastern, central, southern, eastern, northern and international locations. A large majority reported under ten years of relevant study or teaching experience, while the remainder reported ten years or more. The questionnaire remained open for eight weeks, and participation was voluntary with informed consent.

Item development combined several sources. The authors synthesized prior research, then integrated field evidence from semi-structured interviews with teachers, lecturers, administrators and program personnel, plus a Q-methodology study. An initial draft was reviewed by subject-matter experts in language teaching and instructional technology using a relevance scale. Item-level content validity was high, yielding a refined 47-item instrument answered on a five-point Likert scale. A pilot produced a high overall reliability coefficient, so all items went forward to the main analysis. The psychometric work examined educators' perceptions of design features for a purpose-built [[conversational-ai|GAI-chatbot]] concept, not the effectiveness of a completed system.

## Three domains inside one strong common thread

Exploratory principal component analysis on the original item set was suitable. Direct Oblimin rotation produced three components, explaining most of the variance cumulatively. Two items lacked a clear primary loading and were removed, leaving scales for Adaptive, Accessible, and Classroom-Integrated Support (AACS), Gamified Motivation and Progress Tracking (GMPT), and Pedagogically-Rich and Culturally-Relevant Content Delivery (PCCD). Component correlations were substantial, indicating the domains shared considerable variance.

The correlated three-factor confirmatory model achieved acceptable within-sample fit. Composite reliability and average variance extracted supported internal consistency and convergent validity. Discriminant validity failed: latent correlations between domains were extremely high, the square roots of AVE fell below those correlations, and HTMT ratios were similarly high. Educators' ratings therefore do not cleanly separate the three proposed domains.

## Why the bifactor model won

Alternative models tested whether the strong correlations reflected a broader construct. A strict one-factor model fitted substantially worse. The higher-order model reproduced the correlated three-factor fit exactly because its second-order portion was just-identified, and the general factor explained most of the variance in the three first-order domains. The orthogonal bifactor model provided comparatively better fit. Its diagnostics indicated dominance of the general factor. In plain terms, most of what the items measure together is one broad perception of pedagogical design quality, with narrower residual domains around it.

## Refinement to a provisional 39-item pool

Six items were removed only where statistical evidence converged with substantive problems: expected outcomes rather than concrete features, near-duplicates, double-barreled wording and ambiguous domain allocation. The fixed pool held 39 items, split across the three domains. The refined exploratory analysis remained highly factorable, with the first component explaining most of the variance. Cronbach's alpha for the pool was very high. The refined correlated three-factor model showed modestly improved incremental fit, but latent correlations stayed very high and HTMT ratios remained high. The refined bifactor model again fit better. General-factor loadings were strong, specific-factor loadings were smaller, and the diagnostics stayed general-dominated. The authors conclude that AACS, GMPT and PCCD remain useful labels for organizing design priorities, but the evidence does not justify three validated subscales.

## What this means for practice

- **Instructors.** Treat chatbot selection as one integrated pedagogical decision rather than a menu of features: adaptivity, accessibility, gamified progress and culturally relevant content are judged together, so a tool strong on points but weak on feedback quality reads as poor design.
- **Instructional designers.** When specifying or evaluating a tool, ask whether each promised feature is concrete and observable — error-specific feedback, adjustable difficulty, multilingual navigation, teacher-facing progress tools — rather than an expected outcome such as improved motivation.
- **Educational technology developers.** Prioritize the infrastructure these educators weighted most: proficiency-sensitive adaptation, cross-platform accessibility and classroom integration, with gamification tied to literacy behaviors rather than applied as surface rewards.
- **Administrators.** Fund professional development that prepares teachers to mediate, curate and assess chatbot-supported work; the framework is a discussion instrument, not a validated scoring system, so it should not yet drive consequential decisions.

## Limitations

- Every stage used the same 533-person sample, so the evidence is within-sample psychometrics rather than independent cross-validation.
- The study is situated primarily in Thailand; the authors state that applicability to other languages and educational systems should not be assumed, and measurement invariance was not tested.
- Participants rated a conceptualized purpose-built chatbot, not a functioning system, so the findings indicate what educators consider important rather than what improves reading or writing performance; the cross-sectional design supports no causal claim.
- Discriminant validity among AACS, GMPT and PCCD was not established, so they remain content labels rather than validated subscales.
- The six-item refinement was also conducted on the same sample and requires prespecified independent replication.

## Citation

Wiboolyasarin, W., Wiboolyasarin, K., Kamonsawad, R., Tiranant, P., & Jinowat, N. (2026). [*What Makes AI-Chatbots Pedagogically Valuable for L2 Literacy? Initial Psychometric Evaluation of a Design-Features Framework*](https://doi.org/10.1016/j.caeo.2026.100436). *Computers and Education Open*, 100436.
