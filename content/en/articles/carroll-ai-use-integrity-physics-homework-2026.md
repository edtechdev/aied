---
title: "A New Assessment of Undergraduates’ Use and Integrity Perceptions of AI for Homework: A Cross-National Validation of Paired Scales"
created: "2026-12-22T09:05:03-05:00"
updated: "2026-12-22T09:12:30-05:00"
type: article
authors: ["Carroll, T. K.", "Ben-Zion, Y.", "Perl-Nussbaum, D.", "West, C. G.", "Finkelstein, N. D."]
published: "2026-12-21"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.34859"
doi: "10.48550/arXiv.2612.34859"
sources: ['raw/papers/carroll-ai-use-integrity-physics-homework-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [instrument development]
discipline: [physics education]
level: [higher ed, undergraduate]
audience: [instructors, administrators, researchers]
foundations: [cognitive-offloading]
pedagogy: [help-seeking, social-norms-ai-use]
technology: [generative-ai]
assessment: [academic-integrity, educational-measurement, self-report-measures]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
---

> **Synthesis:** Carroll et al. (2026) developed and validated a dual-response instrument in which undergraduates rate the same ten [[generative-ai|generative AI]] homework uses twice: how often they use AI that way and how serious a violation of [[academic-integrity|academic integrity]] they consider it. In [[physics-education|physics]] courses at one university in the United States and one in Israel, the frequency and integrity scales each resolved into three subscales under one strong general factor, and both were invariant at the second-order scalar level across the Hebrew and English versions. The two structures do not match: students cluster a hint with step-by-step guidance when reporting use but with low-risk conceptual help when judging integrity, and they treat help with mathematical steps as routine while rating it as substitution. Israeli students reported more frequent use, and US students judged the same uses as more serious violations, with large differences in both directions.

## Key Findings

1. **The same ten uses are rated twice.** Each item asks how often a student uses AI for a specific physics homework task and how serious a violation of academic integrity the student considers that same use to be.
2. **Frequency forms three kinds of help.** Students report Conceptual Scaffolding (brainstorming, explanations, formula reminders), Explicit Guidance (step-by-step help, complete solutions, and unexpectedly hints), and Technical Tasks (mathematical steps, alternative methods, visualizations).
3. **Integrity groups the uses differently.** Students judge Substitution — complete solutions, step-by-step guidance, and help with mathematical steps — as the most serious violation, and treat conceptual and supplementary assistance as lower-risk.
4. **Hints are used like guidance but judged benign.** Receiving a hint groups with Explicit Guidance on the frequency scale and with Low-Risk Conceptual Assistance on the integrity scale.
5. **Math steps are routine in practice and a violation in principle.** Help with mathematical steps groups with Technical Tasks for use but with Substitution for integrity.
6. **Use and strictness run in opposite directions across the two samples.** Israeli students reported more frequent AI use and US students judged the same uses more serious violations, with large differences in both directions.

## Built from students' own uses

Earlier AI-use [[educational-measurement|instruments]] asked how often students use AI for broad academic tasks such as exam preparation, rather than what a student asks a tool to do inside a problem, and they measured use separately from integrity perception. Carroll and colleagues began from students' open-ended descriptions of their physics homework AI use, wrote 13 parallel item stems, and gave each participant both response formats: a Frequency of AI Use (FAI) scale and an Integrity Perceptions of AI Use (IAI) scale. They administered the instrument at Bar-Ilan University in Israel (Hebrew) and the University of Colorado Boulder (English).

Of 560 students who completed it, 462 responses were usable (190 Israeli, 272 US); half of each country's sample was used to explore the factor structure and half to confirm it. Three uses — requesting clarification or rephrasing, checking the correctness of a solution, and generating practice problems — were dropped because they did not load cleanly on either scale, which the authors read as a sign that each can be used supportively or substitutively.

## What the two scales measure

The FAI scale comprises Conceptual Scaffolding, Explicit Guidance, and Technical Tasks, with a second-order factor capturing overall frequency of use (ω = .912; subscales .875, .732, .878). Conceptual Scaffolding resembles the instrumental [[help-seeking|help-seeking]] that leaves the reasoning with the student, while Explicit Guidance supplies the path or answer, closer to [[cognitive-offloading|cognitive offloading]]. The IAI scale comprises Substitution, Low-Risk Conceptual Assistance, and Supplementary Assistance (ω .87, .87, .76). In both scales the general factor carries most of the shared variance, so the authors suggest that a simple average across the ten items works as a classroom-level summary while the subscale profile adds detail.

The grouping is not the same across the two scales. Receiving a hint is grouped with Explicit Guidance for use and with Low-Risk Conceptual Assistance for integrity; mathematical help is grouped with Technical Tasks for use and with Substitution for integrity; an explanation of the final result moves from Conceptual Scaffolding to Supplementary Assistance. The authors note that these shifts are visible only because use and judgment were collected on the same items, and they interpret the hint pattern as a sign that AI may reveal more than a student bargained for.

Both scales reached second-order scalar invariance across the Hebrew and English versions, which licenses the cross-national comparison. US students reported less frequent use than Israeli students (Δκ = −1.177, d = −1.02) and judged the same uses more serious violations of integrity (Δκ = 1.213, d = .89). The largest use gap was in Explicit Guidance (d = −1.19).

## What the comparison does not settle

The two samples differ on more than country: the US sample was mostly in its first year, the Israeli sample was older and further along, the language of instruction differs, and each country is represented by a single institution with its own AI policy. Country is therefore confounded with institution, course structure, and student experience, and the authors say the data cannot separate these explanations. They also note that the two measures describe how responses vary across students, not whether any individual student uses a form of help that they themselves judge to be misconduct.

## What this means for practice

- **Instructors.** Survey your own class with both scales, then clarify the two uses where students' practice and judgment part company: what an acceptable AI hint looks like, and whether AI help with mathematical steps is allowed.
- **Administrators.** Use the instrument for a discipline-level census about AI practices and integrity norms, and to target professional development at the uses students actually make.
- **Researchers.** Use the paired ten-item scales when the relation between what students do and what they condemn matters; retest measurement invariance before comparing across a new language, country, or STEM discipline.

## Limitations

- Each country is one university with convenience sampling, so institution and country are confounded; US students were mostly first-years and Israeli students older.
- All responses are [[self-report-measures|self-report]] and the design is cross-sectional, collected while generative AI tools and institutional policies were changing quickly.
- On the confirmation half-sample, one item was removed and one loading fixed at 1.000 to resolve a Heywood case, so the confirmation was not fully independent.
- Both scales are dominated by a second-order general factor (loadings .914 to 1.000 for FAI and .921 to .970 for IAI), leaving how much unique information the subscales carry an open question.
- The Hebrew version was translated by a single bilingual author rather than through a team-based translation and back-translation process.

## Citation

Carroll, T. K., Ben-Zion, Y., Perl-Nussbaum, D., West, C. G., & Finkelstein, N. D. (2026). [*A New Assessment of Undergraduates’ Use and Integrity Perceptions of AI for Homework: A Cross-National Validation of Paired Scales*](https://arxiv.org/abs/2612.34859). arXiv preprint arXiv:2612.34859.
