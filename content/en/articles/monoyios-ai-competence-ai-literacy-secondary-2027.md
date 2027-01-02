---
title: "Bridging AI competence and AI literacy in secondary education: The sequential mediating role of intrinsic motivation and AI use"
created: "2027-01-02T07:00:00-05:00"
updated: "2027-01-02T07:00:00-05:00"
published: "2027"
authors: ["Monoyios, C.", "Abbas, A."]
venue: "Contemporary Educational Technology"
doi: "10.30935/cedtech/20261"
source_url: "https://www.cedtech.net/download/bridging-ai-competence-and-ai-literacy-in-secondary-education-the-sequential-mediating-role-of-20261.pdf"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [secondary]
audience: [instructors, researchers]
foundations: [ai-literacy]
pedagogy: [motivation, self-determination-theory, student-engagement]
technology: [generative-ai]
assessment: [self-report-measures]
institutions: []
ethics: []
sources: ["raw/papers/monoyios-ai-competence-ai-literacy-secondary-2027.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Monoyios and Abbas (2027) test whether secondary students' [[ai-literacy|AI literacy]] develops through motivation and use rather than through exposure alone. In a cross-sectional survey at a private school in Cyprus, 121 students rated their **perceived AI competence, [[motivation|intrinsic motivation]], AI use, and AI literacy**, and the authors fitted the four constructs in a partial-least-squares model. All four hypotheses held: competence tracked motivation, motivation tracked use, use tracked literacy, and a small indirect path ran from competence through both. The model explained about a fifth of the variance in literacy. The limits keep it a plausible mechanism rather than a demonstrated one: the design is correlational and self-reported, the sample comes from one non-representative school, and the literacy items ask about participation and explaining to classmates rather than knowledge.

## Key Findings

1. **Competence and motivation moved together.** Self-rated competence in working with AI was the strongest correlate of intrinsic motivation in the model.
2. **Motivation went with more reported use.** Students who rated AI as interesting or relevant, and who were curious about new tools, used them more for assignments, home study, and tasks beyond class requirements.
3. **Use went with literacy, but weakly.** The path from reported use to the literacy measure was the smallest of the three, and most of the variance in literacy stayed unexplained.
4. **The mediation was partial.** Competence still predicted literacy directly, so the indirect route through motivation and use carried only a small share of the association.
5. **Heavy use coexisted with modest literacy.** Most students used AI daily or weekly, yet their mean literacy score was the lowest of the four constructs.
6. **The literacy outcome is behavioral.** The items ask about joining AI learning activities, explaining materials to classmates, and working with peers; the study did not test AI knowledge, critical evaluation, or ethics.
7. **The paper's claim is about mechanism.** AI literacy is presented as a developmental sequence of confidence, interest, and guided use, not a product of tool access.

## A single-school survey

Students at a private secondary school in Paralimni, Cyprus, filled in an online questionnaire during a scheduled Computer Science lesson in March 2026. The authors invited 201 students by convenience sampling and kept 121 usable responses, a 60.19% response rate that they call adequate for survey work. They state plainly that the sample was institutionally specific and not meant to represent secondary students in general. Most respondents were in upper-secondary or pre-university tracks (79.3%), and 71.1% were 17 to 19 years old. Reported use was high: 41.3% used AI daily and 46.3% weekly, and only 5.8% said they never used it. Two-thirds used AI for both schoolwork and personal purposes.

Each construct sat on a five-point Likert scale. Perceived AI competence used three items adapted from Wang et al. (2025), intrinsic motivation three from Ng et al. (2024c), AI use five from Abbas et al. (2024), and AI literacy three from Ng et al. (2024c). Cronbach's alpha ranged from 0.69 to 0.79; the competence scale was the weakest and was retained on the strength of a composite reliability of 0.83 and an average variance extracted of 0.62. All constructs cleared the usual discriminant-validity threshold. A Harman single-factor test attributed 34.5% of variance to the first factor. The authors estimated the model in SmartPLS with 5,000 bootstrap resamples, after a pilot of 88 students in November 2025 that checked the literacy items and was excluded from the final data.

## The sequential path

Mean scores put competence highest at 3.53 and literacy lowest at 2.76 on the five-point scale. The correlations run in the predicted order: competence with motivation 0.52, motivation with use 0.50, use with literacy 0.36. In the structural model, competence predicted motivation (0.529) and motivation predicted use (0.527), both strongly by the study's standards. Use predicted literacy more weakly (0.264). The indirect path from competence through motivation and use to literacy was 0.074, and its confidence interval excluded zero. A direct path from competence to literacy stayed at 0.285, which the authors report as partial mediation. The model explained just over a quarter of the variance in motivation and use and about a fifth in literacy; effect sizes were large for the first two paths and small for the last.

## Use is not literacy

The three literacy items ask whether a student actively participates in AI-related learning activities such as seminars or how-to guides, often explains AI learning materials to classmates or friends, and works with classmates on AI tasks and projects. No test of AI knowledge was given. The authors describe the construct as [[ai-literacy|AI literacy]] and also say they measured it from a behavioral perspective, which makes the label broader than the instrument: the outcome is [[student-engagement|engagement]] in learning about AI, not demonstrated understanding of it. Two of the three items turn on explaining to peers and joint work, which sit close to the engagement side of the model.

The theoretical frame is [[self-determination-theory|self-determination theory]], with perceived competence treated as the need that starts the chain: students who believe they can work with [[generative-ai|generative AI]] feel more [[motivation|intrinsic motivation]], then use tools more, then take part in more literacy activity. The paper argues this sequence moves AI literacy research away from knowledge-transmission accounts and toward psychological and behavioral conditions. Its own numbers support a weaker version. Most of the competence–literacy association is direct rather than mediated, so motivation and use explain a small share of the outcome. Only competence among the three basic needs was measured. The discussion adds that a student with low perceived competence may hesitate to interpret AI output, and recommends structured support, especially at the lower secondary level.

## What this means for practice

- **Instructors.** Treat interest and confidence as part of the AI lesson rather than a precondition: give students exploratory tasks they can succeed at, and watch for students who read their own competence as low.
- **Instructional designers.** Pair tool use with activities that require students to explain AI concepts to peers, and assess understanding separately, because participation items do not show whether a student can evaluate an output.
- **Administrators.** Fund guided use and confidence-building alongside tool licenses; access and use were already high in this sample, while reported literacy was the lowest score.
- **Researchers.** Test the sequence longitudinally with knowledge-based literacy measures and a public-school sample; the direct path in this model shows the proposed mediation is only partial.

## Limitations

- The sample is 121 students from one private school in Cyprus, recruited by convenience; the authors say it is not representative, and they did not measure access, infrastructure, or family resources.
- The design is cross-sectional and single-source, so the assumed order from competence to motivation to use to literacy is untested; Harman's test cannot rule out common method bias.
- AI literacy is three self-reported behavioral items about participation and peer explanation, not a knowledge test; critical evaluation and ethics, the dimensions the paper treats as central to literacy, were not measured.
- Two measurement points are marginal: the competence scale's alpha of 0.69 and one AI use loading of 0.69, both retained on theoretical and composite-reliability grounds.
- The survey ran in English in a school where English is the language of instruction, and proficiency was not assessed, so comprehension differences may have shaped responses.

## Citation

Monoyios, C., & Abbas, A. (2027). [*Bridging AI competence and AI literacy in secondary education: The sequential mediating role of intrinsic motivation and AI use*](https://doi.org/10.30935/cedtech/20261). *Contemporary Educational Technology, 19*(1), Article ep720. https://doi.org/10.30935/cedtech/20261
