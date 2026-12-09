---
title: "Classroom Social Climate, AI Literacy, and Student Engagement in AI-Mediated English Learning: Linear and Configurational Perspectives"
created: "2026-12-09T12:00:00-05:00"
updated: "2026-12-09T12:00:00-05:00"
type: article
authors: ["Gao, Y.", "Quan, Q."]
published: "2026"
venue: "Behavioral Sciences, 16(11), 2137"
source_url: "https://doi.org/10.3390/bs16112137"
doi: "10.3390/bs16112137"
technology: [generative-ai, llm]
methods: [quantitative-research]
level: [higher ed]
audience: [researchers, instructors]
discipline: [language learning]
research_method: [survey]
page_kind: [evaluation]
sources: ['raw/papers/gao-classroom-climate-ai-literacy-engagement-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Gao and Quan (2026) surveyed 570 English-as-a-foreign-language students at one university in eastern China who had used AI tools for English learning in the preceding semester, then modeled self-reported classroom social climate, AI literacy, resilience, and self-efficacy against [[student-engagement|classroom engagement]]. Structural equation modeling put standardized coefficients of 0.284 for social climate and 0.158 for [[ai-literacy|AI literacy]] on engagement, with [[self-efficacy|self-efficacy]] (0.286) and resilience (0.160) also associated with it, and the model explained 44.6 percent of engagement variance. A fuzzy-set qualitative comparative analysis found four combinations sufficient for high engagement, three of which paired a psychological resource with either classroom climate or AI literacy, at an overall solution consistency of 0.808 and coverage of 0.863. The authors read the pattern through [[self-determination-theory|Self-Determination Theory]]. A common-method-factor check supplies the main caution: the indirect pathways did not survive it intact, and engagement variance explained fell to 30.3 percent once shared method variance was modeled.

## Key Findings

1. **Perceived climate and AI literacy both carried direct associations with engagement.** Standardized coefficients were 0.284 for classroom social climate and 0.158 for AI literacy, in a structural model with CFI of 0.971 and RMSEA of 0.037.
2. **The psychological resources carried more of the association for AI literacy than for climate.** Total indirect associations were B = 0.159 for climate (29.4 percent of its total association of 0.540) and B = 0.192 for AI literacy (47.6 percent of 0.404), with AI literacy's path through self-efficacy the largest single indirect route at β = 0.102.
3. **Every bivariate correlation was positive.** Engagement correlated with classroom social climate at r = 0.514, self-efficacy at 0.520, resilience at 0.453, and AI literacy at 0.446, each significant at the 0.01 level.
4. **Four configurations were sufficient for high engagement.** They paired climate with resilience, climate with self-efficacy, AI literacy with self-efficacy, and resilience with self-efficacy; individual consistencies ran from 0.848 to 0.875, with overall solution consistency 0.808 and coverage 0.863.
5. **Low engagement had its own asymmetric solution.** Four configurations covered it at overall consistency 0.866 and coverage 0.727, and relatively low perceived classroom social climate appeared in three of the four.
6. **No single condition was necessary.** Nothing reached the 0.90 necessity threshold; the highest consistency for high engagement was self-efficacy at 0.795, and for low engagement it was low perceived climate at 0.783.
7. **The indirect pathways were sensitive to a method-factor specification.** Under a common latent method factor, the AI literacy to resilience path fell from β = 0.260 to 0.135 (p = 0.079), engagement variance explained dropped from 44.6 to 30.3 percent, and although the Delta method supported three of the four indirect associations, none of the bootstrap confidence intervals excluded zero.

## Why the configurational analysis changes the reading of the linear model

The two analyses answer different questions, and the authors are careful to keep them apart. The structural model reports net associations averaged across the sample: hold the other constructs constant and climate is associated with engagement at 0.284. The set-theoretic analysis asks instead which combinations of conditions are sufficient for a high score, and the answer is that no single resource is required. Self-efficacy was the most frequent member of high-engagement configurations (three of four), which is consistent with its 0.286 structural coefficient, but its necessity consistency of 0.795 stays well below the 0.90 bar. The same holds for classroom climate: a strong direct coefficient, membership in only two of the four sufficient combinations, and absence from the other two as neither required nor forbidden.

That asymmetry carries a practical corollary the linear model cannot express. A learner with modest perceived climate but strong AI literacy and self-efficacy can reach high engagement through a different route than one with strong climate and modest AI literacy, and the low-engagement solution is not simply the mirror image — low climate is the common thread there, appearing in three of four configurations, while the high-engagement solution is organized around psychological resources. Because membership is graded, the authors note that these combinations can overlap within individual students rather than describing mutually exclusive learner types. Their interpretive frame is Self-Determination Theory, in which supportive relationships and perceived competence bear on [[motivation]]; need satisfaction itself was not measured, so the theory organizes the reading rather than being tested.

## What the method-factor check does to the mediation story

The paper reports its own strongest threat. All 46 items were [[self-report-measures|self-reported]] in one sitting, so a general factor could inflate every path. Adding an orthogonal method factor left all eight structural coefficients positive, but shrank the AI literacy to resilience path below conventional significance and cut explained engagement variance by roughly a third. More damaging for the mediation claims, the four indirect associations lost every bootstrap interval under that specification. The authors state plainly that support for the indirect associations was sensitive to the method-factor specification and, for three pathways, to the inferential procedure.

What survives is narrower than the abstract's framing: direct associations between perceived climate, AI literacy and engagement, plus a configurational description of which resources co-occur with high and low engagement. What does not survive as a firm claim is the causal ordering implicit in a mediation model, which the cross-sectional design could not establish in any case. The sensitivity analysis also varied the demographic adjustment and the measurement specification of AI literacy, and those checks left the paths essentially unchanged, so the fragility is specific to shared method variance rather than to modeling choices generally.

## What one university's EFL sample can and cannot represent

The sample is 570 students at a single university, 79.12 percent female and 52.63 percent first-year, recruited by convenience and snowball sampling in October 2025. Participants came from medicine or agriculture (49.65 percent), social sciences (31.75 percent), science and engineering (14.91 percent), economics and management (3.51 percent), and one student from arts or physical education. Class and instructor identifiers were not collected, so within-class dependence could not be estimated and the study models individual perceptions of climate rather than a shared property of a [[learning-environments-as-systems|learning environment]].

AI use itself is thin in the data. Instructions required prior use of AI tools for English learning, but frequency, tool type, task, and instructional arrangement were not recorded, so "AI-mediated" covers everything from occasional grammar checking to sustained tutoring. AI literacy is likewise self-reported across four dimensions, and the analysis uses an overall score that hides dimension-specific patterns. The [[student-experience|student experience]] being modeled is therefore a perception of support, not an observed interaction with a system.

## What this means for practice

- **Instructors.** Treat classroom relationships and AI capability as separate levers: the structural estimates put perceived climate ahead of AI literacy, so a well-organized peer discussion about how classmates use AI may matter as much as adding another tool.
- **Administrators.** Fund AI literacy instruction as guided evaluation of AI output rather than tool training, since the literacy measure that carried the association covers awareness, use, evaluation, and ethics rather than familiarity alone.
- **Educational technology developers.** Design for the psychological route as well as the task route: prompts that let a learner revisit a difficulty and revise an AI draft target the self-efficacy and resilience constructs most associated with engagement here.
- **Researchers.** Report method-factor sensitivity alongside the structural model; without it, the mediation results in this study would read far stronger than the data support.

## Limitations

- The design is cross-sectional with concurrent self-report measures, so temporal ordering and causality among climate, literacy, resources, and engagement are not established.
- AI-tool experience was defined broadly, with no record of usage frequency, specific activities, or instructional arrangements, so the construct's content varies across respondents.
- Recruitment through convenience and snowball sampling at one university, with uneven gender and year distributions, limits generalization.
- Class identifiers were unavailable, so within-classroom dependence and agreement about climate could not be assessed, and the unit of analysis remains individual perception.
- Measurement limits include the absence of independent pilot validation, a changed response format for the self-efficacy scale, and no measurement invariance testing.
- Basic psychological need satisfaction and motivational regulation were not measured, so Self-Determination Theory remains an interpretive frame rather than a tested mechanism.

## Citation

Gao, Y., & Quan, Q. (2026). [Classroom Social Climate, AI Literacy, and Student Engagement in AI-Mediated English Learning: Linear and Configurational Perspectives](https://doi.org/10.3390/bs16112137). Behavioral Sciences, 16(11), 2137.
