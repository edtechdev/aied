---
title: "Generative artificial intelligence augments social interactivity and learning outcomes: Advancing the framework of a scaffolded human–GenAI shared agency"
created: "2026-12-15T10:02:30-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
published: "2026-07"
authors: ["Juan, Y.-C.", "Lee, Y.-H.", "Wu, J.-Y."]
venue: "Computers & Education, 247, 105564"
source_url: "https://doi.org/10.1016/j.compedu.2026.105564"
doi: "10.1016/j.compedu.2026.105564"
sources: ['raw/papers/juan-genai-social-interactivity-shared-agency-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [longitudinal study]
audience: [instructors, instructional designers, researchers]
level: [graduate, higher ed]
discipline: [statistics and data science education]
technology: [generative-ai, conversational-ai]
pedagogy: [student-ai-interaction, collaborative-learning, self-regulated-learning]
assessment: [assessment]
methods: [mixed-methods-research, quantitative-research, qualitative-research]
foundations: [human-ai-collaboration, agency]
ethics: []
institutions: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Juan et al. (2026) followed 28 [[graduate-education|graduate students]] through a 16-week [[statistics-and-data-science-education|advanced statistics]] course in which they could work alone, with peers, or with [[generative-ai|generative AI]] across seven homework assignments. A structured scaffold required them to document initial plans, evaluate what they found, and reflect before a final response. Three patterns of [[student-ai-interaction|student–AI interaction]] emerged: working with both peers and GenAI on every assignment, mainly working with peers while drawing on GenAI for help, and working alone before turning to GenAI in the last two assignments. With GenAI included as a node, it became the central hub of the class network; without it, the network was sparser. Students with direct ties to both peers and GenAI had more connections, were more willing to seek help and [[collaborative-learning|collaborate]], were nominated more often as helpers, and earned higher assignment and project scores than late adopters. The authors read this as evidence for [[human-ai-collaboration|human–AI collaboration]] that supports [[agency|shared agency]], while cautioning that the design is small, single-course, and not causal.

## Key Findings

1. **Three distinct interaction profiles emerged.** Some students worked with peers and GenAI on every assignment, some leaned mainly on peers while consulting GenAI, and some worked alone before adopting GenAI late.
2. **GenAI became the hub of the class network.** With GenAI as a node, it sat at the center linking learners; removing it left fewer connections and lower network density.
3. **More direct ties went with better assignment scores.** Students who had more direct connections to peers and GenAI earned higher assignment scores, a link that held in the structural model.
4. **Peer-nominated helpers performed better.** Students whom classmates named as sources of help scored higher on assignments, making social recognition a stronger predictor than other interaction measures.
5. **Late GenAI adopters were less connected and less collaborative.** Students who worked alone first and used GenAI only at the end had fewer ties, lower willingness to seek help and collaborate, and lower assignment and project scores.
6. **Profiles differed in how they used GenAI, not only how much.** Collaborators used it for higher-order questioning and debate with peers, peer collaborators used it for facts, and late adopters treated it mainly as a retrieval or calculation tool.
7. **The scaffold made interaction visible.** Requiring initial plans, evaluation, and reflection produced records of how students used peers and GenAI and gave the authors comparable interaction codes across seven assignments.

## What the study did and how it measured interaction

The study took place in a semester-long advanced statistics course at a national [[higher-ed|university]] in northern Taiwan, with approval from the university's research ethics committee. Twenty-eight graduate students who completed all coursework took part; they ranged in age from 21 to 46 (mean 26.53, SD = 6.69), and 7 were men and 21 women. Each of the seven units had a homework assignment that students could complete alone, with peers, with GenAI, or with both. They were free to choose [[conversational-ai|conversational AI]] tools such as ChatGPT, Claude, Perplexity, and Gemini, and the number of peers they worked with was unrestricted. The choice of collaboration mode did not affect grading.

The Human–GenAI Inquiry and Problem-Solving Scaffold required students to record partners and GenAI use, then document an initial solution plan, related resources, examination and evaluation of those resources, reflection, and a final response. The authors built the scaffold around coordination, mutuality, joint attention, and goal alignment. Interaction for each assignment was coded as independent (0), peer collaboration (1), GenAI only (2), or both (3). Two trained graduate assistants independently cross-checked all self-reports and accompanying documentation and reached complete agreement.

Before the course, a 30-question pretest worth 120 points showed no significant group differences in prior knowledge. Centrality measures came from the interaction network, including degree, in-degree, out-degree, closeness, and betweenness. Willingness to seek help was measured with four Motivated Strategies for Learning Questionnaire items (alpha 0.81), willingness to collaborate with three items (alpha 0.78), and peer-nominated helpers by asking students to list three classmates they would ask for help. Learning performance included the seven assignments averaged into a composite on a 0–100 scale, an oral exam, a written test, and a group analytical project using a deidentified dataset of 40 variables and 280,000 records, scored by three experts. The authors used k-modes clustering, social network analysis, one-way ANOVA, and two partial least squares structural equation models with the pretest as a covariate.

## Three profiles and a GenAI-centered network

The k-modes solution with three clusters had the strongest silhouette score (0.228, against 0.143 for two clusters and 0.145 for four), and its within-cluster differences were 16, 26, and 22. The first profile, Human–GenAI collaborators (N = 11), combined peers and GenAI on all seven assignments (mode 3-3-3-3-3-3-3). The second, Peer collaborators with GenAI assistance (N = 8), worked mainly with classmates (mode 1-1-1-1-1-1-1) and occasionally with both. The third, Individual learners with late GenAI adoption (N = 9), worked alone for the first five assignments and used GenAI only on the last two (mode 0-0-0-0-0-2-2).

In the network that included GenAI, it occupied the center as a hub connecting learners across profiles. Human–GenAI collaborators sat near the center with thick, frequent edges to GenAI and to other nodes. Peer collaborators formed closed triads, such as students D, E, and F, and had lighter connections to GenAI. Late adopters remained on the periphery with sparse ties. Removing GenAI produced a visibly less interconnected graph with fewer connections and lower density, which the authors note reflects GenAI as a shared interaction partner rather than additional exchanges among students.

Assignment records showed the profiles treating GenAI differently. Human–GenAI collaborators, in a mixed-effects ANOVA discussion, asked GenAI higher-order questions such as comparing dependent and independent samples, brought its answers back to peers, tested its claims against real-life examples, and reached consensus through recursive discourse. Peer collaborators used GenAI for factual lookup: one student checked why the default `aov` output in R gave Type I sums of squares, then adjusted the code to obtain Type III sums of squares for a two-way ANOVA after discussing the approach with peers. A late adopter caught a miscalculation in GenAI's expected chi-square value; GenAI acknowledged the error but still returned an incorrect answer, and the student gave up trying to correct it.

## What differed across profiles, and what predicted performance

Human–GenAI collaborators and peer collaborators had substantially higher degree centrality than late adopters (M = 32.00 and 22.75 vs. 7.78; F(2,25) = 29.16, p < .05), with similar patterns for out-degree and in-degree. Closeness and betweenness did not differ significantly. On the interaction measures, Human–GenAI collaborators reported stronger willingness to seek help than late adopters (M = 3.50 vs. 2.86), and both groups that worked with others were more willing to collaborate than late adopters (M = 3.79 and 3.70 vs. 2.59). Human–GenAI collaborators also received more peer nominations as helpers (M = 3.36) than peer collaborators and late adopters (M = 1.12 and 1.22).

Performance differences concentrated in coursework rather than exams. Human–GenAI collaborators earned higher assignment scores than late adopters (M = 91.30 vs. 86.90; F(2,25) = 3.95, p < .05) and higher project scores (M = 18.90 vs. 17.40; F(2,25) = 6.57, p < .05). Written test, oral exam, final score, and pretest differences were not significant.

In the first structural model, compared with late adopters, Human–GenAI collaborators had higher degree (β = 0.93) and closeness (β = 0.46), while peer collaborators had higher degree (β = 0.71). Degree predicted assignment scores (β = 0.43); closeness and betweenness did not. Assignment scores predicted the final project (β = 0.67) and written exam (β = 0.41). The model explained about half the variance in assignments and written exam and two-fifths in the project (R² = 0.51, 0.48, and 0.41). Indirect paths from Human–GenAI collaboration through degree and assignments to the project (β = 0.27, 95% CI [0.08, 0.58]) and written exam (β = 0.16) were significant, as were the corresponding paths from peer collaboration (β = 0.21 and 0.13).

In the second structural model, Human–GenAI collaborators scored higher than late adopters on willingness to seek help (β = 0.56), willingness to collaborate (β = 0.65), and peer nominations as helpers (β = 0.65); peer collaborators also scored higher on help-seeking (β = 0.41) and collaboration (β = 0.56). Only peer-nominated helper scores predicted assignment scores (β = 0.51), which again predicted the project (β = 0.67) and written exam (β = 0.41). Indirect effects through peer nomination and assignments were significant for the Human–GenAI collaborator contrast on both outcomes (β = 0.22 and 0.14). The pretest was a covariate in both models.

## Why the authors read this as shared agency

The authors argue that the profiles differ not just in how often students used GenAI but in how they treated it. Human–GenAI collaborators used it for autonomous exploration that prepared them to retain agency in later collective problem-solving; peer collaborators exercised autonomy by weighing peer input, authoritative sources, and GenAI content; late adopters kept agency by challenging GenAI but lacked a continuous exchange about what each party knew and did not know. The discussion cites prompt strategies such as chain-of-thought and few-shot examples as ways to bridge that gap, while cautioning that language models generate from pretrained data and probability, so learners must verify outputs and may need agents that can call computational tools.

The network findings carry a caveat the authors state plainly: the added connectivity comes from GenAI acting as a shared partner, not from more student-to-student interaction. Degree centrality, they argue, captures direct engagement with peers and GenAI, while peer nomination captures recognition as a knowledgeable helper; together these reflect both structural embeddedness and epistemic contribution. The authors describe the structural paths as directional rather than causal, and note that the naturalistic design could not compare peer-only with GenAI-only collaboration or randomly assign students to profiles.

## What this means for practice

- **Instructors.** Require a short process record on each assignment: the student's initial plan, the resources or GenAI suggestions they consulted, how they checked those suggestions, and what they changed. This turns invisible [[self-regulated-learning|self-regulated learning]] into evidence you can give feedback on.
- **Instructional designers.** Build the structured scaffold into the assignment template, with fields for partners and GenAI use, so [[assessment|assessment]] and collaboration records are comparable across units rather than reconstructed after the fact.
- **Instructors.** Design tasks that give students helper roles, such as explaining a statistical choice or critiquing a peer's analysis, because being nominated as a helper was the interaction measure tied to higher assignment scores.
- **Faculty developers.** Prepare students for higher-order GenAI questioning and verification, not just answer retrieval. The collaborator profile asked GenAI to compare and evaluate concepts and tested its claims against examples.
- **Administrators.** Treat GenAI as a shared node when reviewing course collaboration: include it in network or participation data and check whether students who work alone early are being left on the periphery.

## Limitations

- The sample is 28 graduate students in one advanced statistics course at a national university in northern Taiwan, mostly within social and behavioral statistics, so transfer to other subjects, K–12, adult, or cross-cultural settings is untested.
- Profiles formed naturalistically; students were not randomly assigned, and the design could not compare peer-only with GenAI-only collaboration.
- Interaction dynamics such as willingness to seek help and collaborate were self-reported, and the structural models are directional rather than causal, despite acceptable power for the sample.
- The authors note that they used Grammarly and ChatGPT to polish the language of the paper, which does not affect the data but is disclosed in the source.

## Citation

Juan, Y.-C., Lee, Y.-H., & Wu, J.-Y. (2026). [*Generative artificial intelligence augments social interactivity and learning outcomes: Advancing the framework of a scaffolded human–GenAI shared agency*](https://doi.org/10.1016/j.compedu.2026.105564). Computers & Education, 247, 105564.
