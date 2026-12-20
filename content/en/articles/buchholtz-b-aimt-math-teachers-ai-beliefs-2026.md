---
title: "The B-AIMT: development and initial validation of a domain-specific instrument for assessing mathematics teachers’ beliefs about artificial intelligence"
created: "2026-12-20T14:15:00-05:00"
updated: "2026-12-20T14:15:00-05:00"
published: "2026"
type: article
authors: ["Nils Buchholtz", "Sebastian Schorcht", "Katharina Bata", "Lukas Baumanns", "Nils Knoth", "Matthias Carl Laupichler", "Dana-Kristin Mah", "Marie Mirsch", "Norbert Noster", "Franziska Peters", "Marc Pinski", "Hans-Stefan Siller", "Sandra Sprenger", "Maike Vollstedt", "Jonas Wibowo"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1885959"
source_url: "https://doi.org/10.3389/feduc.2026.1885959"
evidence_context: educational
page_kind: [evaluation]
research_method: [instrument development]
methods: [quantitative-research]
discipline: [math education, teacher education]
level: [higher ed, k 12]
audience: [instructors, researchers, faculty developers, assessment designers]
assessment: [educational-measurement, assessment-validity, psychometrically-aware-ai, self-report-measures]
foundations: [teacher-ai-competency, ai-literacy]
pedagogy: [self-efficacy]
sources: ["raw/papers/buchholtz-b-aimt-math-teachers-ai-beliefs-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, assessment, deskilling, ethics, higher-ed, k-12, math-education, pedagogy, professional-training, self-efficacy, self-report-measures, teacher-ai-competency, teacher-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Buchholtz et al. (2026) report the development and initial validation of the Belief Scale for Artificial Intelligence in Mathematics Teaching, a domain-specific tool for [[teacher-ai-competency|mathematics teachers' beliefs about AI]] that refuses the usual positive–negative attitude line. Working from a theory-informed synthesis of the field, the authors treat AI beliefs in [[math-education|mathematics education]] as a differentiated system and test it with confirmatory factor analysis on survey responses from 442 German pre-service and in-service teachers. The final model retains nine correlated dimensions, four for student learning with AI and five for teaching with AI, and fits acceptably with good internal consistency. Scalar invariance held across the two groups, so latent means could be compared: in-service teachers scored lower on several opportunity beliefs and on several risk beliefs too, a pattern the authors read as more practice-constrained evaluation rather than simple enthusiasm. The instrument is offered as a diagnostic and research tool for [[teacher-education|teacher education]] and professional development, and awaits independent replication.

## Key Findings

1. Teachers' AI beliefs resolved into nine correlated dimensions under two overarching domains, student learning with AI and teaching with AI.
2. Opportunity dimensions covering learning support, motivation, instructional support, assessment, and curricular relevance correlated positively.
3. Risk dimensions concerning deskilling, instructional quality, professional role, and ethics clustered and correlated negatively with opportunity beliefs.
4. Deskilling and instructional-quality concerns correlated most strongly yet stayed separable, and merging them or nesting them under higher-order factors fit worse.
5. Scalar measurement invariance across pre-service and in-service teachers licensed comparison of latent means.
6. In-service teachers scored lower than pre-service teachers on learning with AI, deskilling, instructional quality, assessment, and professional role, but not on the remaining four dimensions.

## Building a domain-specific belief scale

The B-AIMT was built from recurring belief dimensions identified in a review of AI in mathematics education, which the authors used to specify opportunity- and risk-oriented subdomains. An initial pool of 72 candidate items was reviewed over several rounds by 12 experts in mathematics education, psychology, computer science, and [[k-12|school]] practice for clarity, relevance, and domain specificity. The items sit inside a survey of 87 Likert-type statements that also covers AI readiness and self-efficacy; the analysis uses the 70 belief-related items and sets the remaining 17 aside. Responses were declarative statements on a five-point scale from strongly disagree to strongly agree.

Data came from summer 2024: 442 German teachers, 343 pre-service at six [[higher-ed|universities]] and 99 in-service from mailing lists and conferences. The groups averaged 22.99 and 42.29 years, about 20 years apart. Exploratory refinement plus preliminary confirmatory models, dropping items with loadings below .40, left 56 items after 14 removals.

## Nine dimensions, two domains

Confirmatory factor analysis suited to ordinal Likert indicators supported the nine-factor structure. Global fit was acceptable, with RMSEA .042, SRMR .059, CFI .908, and TLI .903, though the authors call the incremental indices modest. Four factors cover student learning with AI: learning with AI (alpha .86), motivation (.75), deskilling (.83), and instructional-quality deterioration (.75). Five cover teaching with AI: instructional support (.86), assessment (.70), curricular relevance (.73), professional role (.88), and ethics and trust (.81).

The subscales are not independent; their correlations follow an opportunity–risk pattern. [[assessment|Assessment]] and [[ethics|Ethics]] beliefs both carry normative weight but point at different objects, with the strongest between [[deskilling|deskilling]] and instructional-quality concerns (r = .80). Merging those two subscales, or nesting the dimensions under higher-order opportunity and risk factors, significantly worsened fit, so the fine distinctions carry information a single attitude score would lose.

## Comparing pre-service and in-service teachers

Configural, metric, and scalar invariance all held, with no meaningful change in fit, so group differences in latent means reflect beliefs rather than item functioning. With pre-service teachers as the reference group, in-service teachers reported lower means on five dimensions: learning with AI (−0.44), deskilling (−0.45), instructional quality (−0.46), assessment (−0.28), and professional role (−0.51). Motivation, instructional support, curricular relevance, and ethics and trust did not differ. The pattern is two-sided: in-service teachers were both less persuaded of AI's promise and less worried about its damage. The authors suggest pre-service teachers, still forming a professional identity, evaluate AI more idealistically and with fewer practice constraints, while experienced teachers weigh it against experience. They caution that professional status overlaps with age, experience, and recruitment context.

## What the validation does and does not establish

This is an initial validation, and the authors say so. Exploratory refinement and the confirmatory step used the same sample, so fit and parameter estimates are probably optimistic and the structure needs replication. The sample is German, convenience-based, and mostly pre-service; readiness and [[self-efficacy|self-efficacy]] items went unanalyzed, and self-report leaves response tendencies in play.

The contribution is a [[self-report-measures|measurement]] advance where general [[ai-literacy|AI literacy]] scales have been the default. Because the subscales separate worries general scales blend, a profile can show whether reservations center on assessment, instructional quality, ethics, or students' learning, informing targeted [[professional-training|professional development]]. For research, it opens questions about links to observed [[pedagogy|practice]], change over time, and cross-cultural stability. The authors read the overall picture as neither enthusiasm nor rejection.

## What this means for practice

- **Faculty developers.** Locate specific reservations rather than a global attitude: teachers can endorse AI for learning while worrying about deskilling or assessment fairness.
- **Instructors.** Expect your own stance to look more idealized than that of colleagues with more classroom years.
- **Curriculum designers.** Treat curricular relevance as its own belief dimension, distinct from instructional support.
- **Researchers.** Cite the nine-factor structure as initial evidence only and replicate before cross-national comparisons.
- **Policymakers.** Avoid single readiness scores, since opportunity and risk beliefs move partly independently.

## Limitations

- Exploratory refinement and confirmatory analysis drew on the same sample, so the fit is not an independent confirmation.
- The sample was a convenience sample of German teachers, heavily weighted toward pre-service participants.
- Group differences confound professional status with age, experience, and recruitment context.
- Only belief items were analyzed, leaving AI readiness and self-efficacy unexamined, and all responses were self-reported.

## Citation

Buchholtz, N., Schorcht, S., Bata, K., Baumanns, L., Knoth, N., Laupichler, M. C., Mah, D., Mirsch, M., Noster, N., Peters, F., Pinski, M., Siller, H., Sprenger, S., Vollstedt, M., & Wibowo, J. (2026). [The B-AIMT: development and initial validation of a domain-specific instrument for assessing mathematics teachers’ beliefs about artificial intelligence](https://doi.org/10.3389/feduc.2026.1885959). Frontiers in Education, 11, 1885959.
