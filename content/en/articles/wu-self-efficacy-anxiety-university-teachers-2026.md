---
title: "AI self-efficacy and anxiety among university teachers"
created: "2026-12-21T05:50:38-05:00"
updated: "2026-12-21T05:50:38-05:00"
published: "2026-06-22"
type: article
authors: ["Houyu Wu", "Eng Hoe Wee"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-59141-2"
source_url: "https://doi.org/10.1038/s41598-026-59141-2"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, faculty developers, administrators, researchers]
foundations: [teacher-ai-competency]
pedagogy: [self-efficacy, anxiety-and-stress]
technology: [generative-ai]
sources: ["raw/papers/wu-self-efficacy-anxiety-university-teachers-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, anxiety-and-stress, deskilling, equity-in-ai-education, generative-ai, institutional-ai-infrastructure, quantitative-research, self-efficacy, self-report-measures, teacher-ai-competency, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Wu and Wee (2026) surveyed 350 full-time teachers at a public normal [[higher-ed|university]] in Sichuan Province, China, to examine how [[teacher-ai-competency|AI self-efficacy]] relates to [[anxiety-and-stress|AI anxiety]] and whether either differs by gender, age, and academic major. The [[quantitative-research|quantitative survey]] used stratified random sampling across four disciplinary categories and Chinese translations of two established instruments covering four [[self-efficacy|self-efficacy]] and four anxiety dimensions; both scales were piloted in a study of 120. Teachers scored above the midpoint on both constructs, and the strong negative correlation between them persisted after demographic controls. Confidence and apprehension coexisted: respondents felt moderately capable with [[generative-ai|generative AI]] while worrying about learning it, job replacement, and sociotechnical blindness. The authors label this state confident apprehension among university teachers. Gender and major explained far more variance than self-efficacy, and the cross-sectional design cannot establish direction, so the authors present the inverse association as a promising intervention target rather than a causal pathway.

## Key Findings

1. **Both constructs scored above the midpoint**, with teachers reporting confidence in using AI and notable anxiety about it at the same time, a pattern the authors call confident apprehension.
2. **Higher self-efficacy was associated with lower anxiety**, and every self-efficacy subscale correlated negatively with every anxiety subscale.
3. **Self-efficacy predicted lower anxiety after demographic controls**, though it added little to the variance explained by gender, age, and major.
4. **Disciplinary major dominated the anxiety model**, with computer science faculty highest in confidence and lowest in anxiety, and humanities and social sciences faculty showing the reverse.
5. **Male teachers reported more confidence and less anxiety**, with the largest gaps on sociotechnical blindness and total anxiety.
6. **The gender gap did not extend to foundational technology**, since men and women reported similar technological skills and similar anxiety about configuring AI tools.
7. **Older teachers reported slightly lower anxiety**, most clearly about learning new AI systems.

## Confidence and apprehension together

The sample was 350 valid returns from 370 questionnaires, an effective response rate of 94.6%. The instruments were a 22-item AI Self-Efficacy Scale and a 21-item AI Anxiety Scale on a 7-point Likert scale. Mean self-efficacy was 4.48 and mean anxiety 4.35, both above the neutral value of 4 (t = 11.80 and t = 7.62, df = 349). Learning (4.46), sociotechnical blindness (4.50), and job replacement (4.25) exceeded the midpoint; AI configuration anxiety (4.04) did not (t = 0.50, p > .05). Worry concentrated on the future of the profession, opaque systems that might undercut [[teacher-role|professional judgment]], and the threat of [[deskilling]], rather than on operating software.

## The inverse association and its limits

The correlation between total self-efficacy and total anxiety was -.59 (p < .01). All four anxiety facets correlated negatively with all four efficacy facets; job replacement anxiety correlated at -0.21 with technological skills and -0.30 with comfort with AI. Age showed weaker negative associations with total anxiety (r = -0.16) and learning anxiety (-.28).

In hierarchical regression, gender, age, and major explained 60.4% of anxiety variance (R² = 0.604, F(5, 344) = 105.050, p < .001). Major was strongest: relative to social sciences and humanities, computer science faculty reported much lower anxiety (B = -2.093), then natural sciences outside computer science (B = -0.789) and arts (B = -0.346). Adding self-efficacy produced a significant but small improvement (ΔR² = 0.006, p = .026), with B = -0.125 (R² = 0.610), which the authors report as 0.57% additional explained variance.

Self-efficacy appears as one protective factor within a wider set of contextual influences, with disciplinary culture and gender carrying most of the weight. The authors therefore temper claims that raising confidence will automatically lower apprehension, and note that these cross-sectional data cannot establish whether efficacy precedes anxiety or the reverse.

## Gender, discipline, and an internal AI divide

Women scored higher on total anxiety (98.75 against 81.71; t = 9.87, d = 1.08) and lower on total self-efficacy (95.00 against 103.17; t = -4.65, d = -0.50). The largest anxiety gap concerned sociotechnical blindness (d = 1.33), with substantial gaps for learning (d = 0.70) and job replacement (d = 0.74). The gap vanished for technological skills (p = .563, d = 0.06) and configuration anxiety (p = .188, d = -0.14). The authors treat this as evidence against ability deficits, cite socialization, unequal access to technology-intensive roles, and cultural norms, and locate the issue within the wider [[equity-in-ai-education|equity]] agenda.

Analysis of variance showed substantial disciplinary effects on both total scales and every tested subdimension. Post-hoc comparisons placed humanities and social sciences lowest on self-efficacy and highest on anxiety, computer science the reverse, and arts and non-computer-science natural sciences in between. The authors call this an internal AI divide, suggest humanities faculty fear AI will devalue creative disciplines, and recommend differentiated [[institutional-ai-infrastructure|institutional support]]: foundational confidence and [[ai-literacy|AI literacy]] for humanities and social sciences, and advanced pedagogical and ethical work for technically comfortable faculty.

## What this means for practice

- **Instructors.** Pair hands-on practice with candid discussion of job replacement and opaque systems, since confidence and worry coexist in the same teachers.
- **Faculty developers.** Design discipline-specific tracks instead of uniform sessions, with a safe forum for anxiety alongside technical training.
- **Administrators.** Treat AI anxiety as a disciplinary and gender equity matter, not only a skills gap; fund mentorship, communities of practice, and transparent procurement.
- **Researchers.** Test direction with longitudinal or intervention designs, oversample computer science faculty, and collect prior AI exposure, teaching experience, and baseline digital competence.

## Limitations

- Data came from one public normal university in Sichuan Province, so institutional culture and national policy limit generalization.
- The cross-sectional design and [[self-report-measures|self-report]] scales cannot establish temporal order.
- The computer science stratum held only 18 teachers, so subgroup estimates are imprecise despite large effect sizes.
- Only gender, age, and major were collected; teaching experience, prior AI use, and baseline digital competence were unmeasured.
- Subgroup comparisons were not formal interaction tests, and the translated scales need confirmatory factor analysis and measurement invariance testing.

## Citation

Wu, H., & Wee, E. H. (2026). [AI self-efficacy and anxiety among university teachers](https://doi.org/10.1038/s41598-026-59141-2). Scientific Reports, 16(1), 23881.
