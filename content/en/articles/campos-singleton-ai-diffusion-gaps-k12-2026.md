---
title: "AI Diffusion Gaps: Unequal Integration of AI Across K-12 Schools"
created: "2026-12-14T08:26:11-05:00"
updated: "2026-12-14T08:26:11-05:00"
type: article
sources: ['raw/papers/campos-singleton-ai-diffusion-gaps-k12-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
audience: [policymakers, administrators, researchers]
level: [k 12]
technology: [generative-ai]
methods: [quantitative-research]
ethics: [equity-in-ai-education, digital-divide]
institutions: [educational-policy-ai, institutional-ai-infrastructure]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-14"
    agent: hermes-agent
---

> **Synthesis:** Christopher Campos and John Singleton fielded an original national survey of 1,254 U.S. principals between December 2025 and February 2026 to measure how far [[k-12|K-12 schools]] have built the complements that turn [[generative-ai|generative AI]] use into supported practice: written policy, teacher training, guidance for student use, leadership engagement, and AI-enabled tools. Adoption is close to universal while those complements lag. The authors document two diffusion gaps: schools serving more disadvantaged students score lower on their integration index, and charter and private schools score lower than traditional public schools. The evidence is cross-sectional and principal-reported, so it cannot show that disadvantage causes weaker integration or that integration would change student learning.

## Key Findings

1. **Adoption arrived before the support structures.** 90% of principals reported teachers using AI by June 2025 against 6% in 2022, but professional development had reached only about 64% of schools, 58% had no written AI policy, and 76% had no license for AI-powered tutoring.
2. **Use is supplemental rather than transformative.** 88% of principals said AI never or very rarely replaces whole-class instruction; students use it most for homework help and writing, teachers most for administrative tasks and lesson planning.
3. **Poorer schools are less integrated.** A one standard deviation increase in school disadvantage is associated with roughly a tenth of a standard deviation lower integration, and the association holds for free-lunch share, test scores, and neighborhood income alike.
4. **Sector gaps survive every school-level explanation.** Charter schools score about a quarter to a third of a standard deviation lower and private schools about four-tenths lower; beliefs, teacher champions, budgets, and reported barriers leave the gaps intact, while district size accounts for roughly a third of the disadvantage gap.

## How the survey measured integration

The frame was the NCES Common Core of Data and Private School Survey universes, more than 70,000 public and private K-12 schools; principals were emailed an instrument of about 15 minutes between December 2025 and February 2026, and 1,254 responded: 1,085 in public schools including 87 charter schools, 143 in private schools, and 26 of other or unclassifiable type. Because invitations were tied to principals, responses merge with school demographics, achievement scores, and district finance records, and inverse-probability weights pull the pool back toward the national distribution.

A second design choice carries the credibility argument. Principals were randomly assigned to guaranteed payments of \$5, \$10, or \$20, or to no guaranteed payment, with a raffle for several \$600 gift cards as a common inducement. The payments raised response rates by 35–47% against the no-incentive group, letting the authors treat estimates across incentive tiers as a test of non-response bias rather than an assumption; they add a Heckman correction.

The integration index, their proxy for how far a school has institutionalized AI, averages seven standardized pillars: written AI policy depth, active encouragement of student use within clear rules, teacher adoption from 2022 through 2025, principal-use breadth across administrative tasks, expected future integration, an AI tutoring license, and professional development. Following Kling, Liebman, and Katz, each pillar is standardized against the weighted survey distribution, averaged, and re-standardized to mean zero and standard deviation one. A one standard deviation increase is associated with an 11.7 percentage point higher probability that a principal reports measurable learning improvements, and a principal-component version correlates 1.00 with it.

## Adoption outran the training and rules around it

Principals reported whether teachers used generative AI for teaching tasks by June of each year, 2022 to 2025. Reported use rose from 6% to 90%, and [[teacher-role|teacher]] use exceeded reported training in every year, the first sign that adoption ran ahead of the institutional response; by June 2025 professional development had reached about 64% of schools. The pattern is decentralized rather than directed: 58% of principals reported no written [[educational-policy-ai|AI policy]], 76% reported no license for AI-powered tutoring, and 67% had not used pandemic-era ESSER funds for AI purchases. Stances were permissive, with 48% actively encouraging student use within rules and 46% discouraging it without banning it.

Student use clusters in out-of-class work. 88% of principals said AI never or very rarely replaces direct whole-class instruction, and the most cited student tasks were homework help (37%), essay drafting (35%), brainstorming (31%), study guides (30%), and personalized tutoring (25%). Misuse was reported but not pervasive: about half of principals reported one or more instances, and nearly half reported no disciplinary actions. Views on effects were mixed: 25% said AI had already improved learning, 31% said it probably or definitely had not, and 55% saw no effect on achievement gaps within their school.

Educator use looks like knowledge work. Principals put teacher use highest for administrative tasks (40%), lesson planning (37%), and grading and assessment (28%), and 84% of principals used AI themselves for at least one administrative purpose, most often offloading busywork (72%) and preparing meetings (71%). ChatGPT dominated, used by about 90% of teachers and principals, with roughly half also using Google Gemini. The authors read the mix as schools capturing the standalone value of low-friction use while [[institutional-ai-infrastructure|AI infrastructure]] for instruction stays thin.

## Two diffusion gaps, and the factors that do not explain them

The gradient is clear: a one standard deviation increase in economic disadvantage is associated with 0.07-0.11σ lower integration, a range that holds whether disadvantage is measured by free and reduced-price lunch share, achievement scores, or log neighborhood median income. The tables give a free-lunch coefficient of −0.359σ without controls and −0.368σ with state fixed effects and racial demographics, and controls do not attenuate the gap; the authors find it stronger with state effects and racial composition included.

Sector gaps are larger. Charter schools score 0.23–0.33σ lower than traditional public schools and private schools 0.39–0.44σ lower, summarized in the abstract as a 0.23-0.44σ range, with the underlying table reporting −0.236σ and −0.327σ for charter schools (unadjusted and adjusted) and −0.438σ and −0.392σ for private schools. Autonomy could have accelerated integration, so the authors read the gaps as evidence that it does not substitute for district infrastructure and vendor reach. The gaps are not an artifact of who answered: they are stable across incentive tiers and survive a Heckman correction and alternative indexes.

The factors that predict integration are not the factors that explain the gaps. Principals who believe AI improves learning score 0.5σ higher, schools with teacher champions about 0.2σ higher, and schools with at least \$5,000 of discretionary budget or purchasing authority higher too. Targeted money is more informative than general money: 13% of schools used ESSER funds for AI purchases and score about 0.25σ higher, while per-pupil and administrative spending do not predict integration and reported barriers barely predict it. Conditioning on beliefs, leadership, budgets, ESSER use, and barriers leaves the gaps where they were: the income coefficient moves from −0.13σ to −0.14σ, the charter gap from −0.28σ to −0.37σ, the private gap from −0.40σ to −0.49σ, and a cell-phone restriction index takes the private gap to −0.51σ. District scale is the one margin that bites, shrinking the disadvantage gap from about −0.11σ to about −0.07σ, roughly 36% of it. The authors frame the result as a different [[digital-divide|digital divide]]: not unequal access to tools, which is near universal, but unequal capacity to structure and supervise their use, which separates [[equity-in-ai-education|equity gaps]] in AI from earlier access gaps.

## What this means for practice

- **District leaders.** The margin that matters is system capacity: district scale explains roughly 36% of the disadvantage gap while per-pupil and administrative spending explain none of it, so policy templates, procurement, and shared training are the integration work, not chores for schools.
- **Policymakers.** Adoption is effectively universal, so another access program is unlikely to move anything; targeted money is what predicts integration, with schools that directed ESSER funds to AI scoring about 0.25σ higher than those that did not.
- **State agencies.** Charter and private schools sit 0.23–0.44σ below traditional public schools, and autonomy does not appear to substitute for district infrastructure, which argues for extending vendor contracts and training beyond district boundaries.
- **Researchers.** Integration is measurable and separate from adoption, and adoption surveys should not be read as evidence about instruction; the index here is principal-reported and school-level, so classroom observation is the next step.

## Limitations

- **Self-report at one remove.** Every measure is a principal describing teachers, students, and district policy, and principals' beliefs are themselves a predictor, so belief and reported practice are not independent.
- **Cross-sectional association only.** The gaps are conditional correlations from a single survey wave; nothing establishes that more disadvantage causes lower integration, or that raising integration would change achievement. The paper is also a working paper that has not been peer reviewed.
- **Index construction is a judgment.** Equal-weighted pillars, thresholds such as a policy covering at least three of five topics, and a professional-development pillar that rewards judged effectiveness all encode choices; the alternatives tested move the estimates without settling which index is right.
- **School-level, not classroom-level.** The unit is the school, so the survey cannot say how many classrooms use AI in a guided way, and it cannot distinguish a policy nobody follows from an unwritten norm that works.
- **Low response and partial representativeness.** 1,254 principals responded out of more than 70,000 invited, incentive payments raised response by 35–47%, and stability across incentive tiers is reassuring rather than conclusive about unobservable differences.
- **What district size does and does not explain.** District scale accounts for roughly 36% of the disadvantage gap and essentially none of the charter or private gap, and the survey cannot say which district function carries the effect.

## Citation

Campos, C., & Singleton, J. (2026). *AI Diffusion Gaps: Unequal Integration of AI Across K-12 Schools* (BFI Working Paper No. 2026-82). Becker Friedman Institute for Economics, University of Chicago.
