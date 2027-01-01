---
title: "Measuring School AI Leadership and Readiness: A Rasch Rating Scale Model Analysis"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-21"
type: article
authors: ["Yue, H.", "Samsudin, M. A.", "Goh, K. M.", "Abdullah, J."]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1983568"
source_url: "https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2026.1983568/pdf"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: []
level: [k 12]
audience: [researchers, administrators, policymakers]
foundations: [ai-literacy]
pedagogy: []
technology: []
assessment: []
ethics: []
sources: ["raw/papers/yue-school-ai-leadership-readiness-rasch-2026.md"]
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Yue, Samsudin, Goh, and Abdullah (2026) test the 20-item School AI Leadership and Readiness Scale with Rasch Rating Scale modeling on 398 Malaysian teachers. The scale holds together as a mainly single dimension, explaining about 63% of the variance, with high person and item reliability. Two items misbehaved: one on AI-supported administrative decisions and one on the school as an AI-literacy exemplar. Scores sat near the ceiling, with 53 teachers endorsing every item at the highest category, so the instrument cannot yet separate highly ready schools. The clearest substantive result is a hierarchy in which innovation support is easiest to endorse and AI-supported decision-making hard. The paper also states that school identifiers, recruitment records, and item-development documentation could not be confirmed and that its no-identifiers claim cannot stand, so the scale reads as teacher perception.

## Key Findings

1. **The scale mostly measures one thing.** Rasch measures explained 63.2% of the variance, and the first residual contrast sat below the screening threshold, supporting a dominant general evaluative dimension.
2. **Precision was good for the sample.** Person reliability was 0.93 and item reliability 0.97, with separation indices above 3, so the measures distinguish teachers and items well.
3. **Two items did not fit.** The statement about AI-supported administrative decisions using student and teacher data, and the statement about the school being an example of AI-literate educators, both exceeded acceptable fit.
4. **The instrument was too easy for these teachers.** Fifty-three teachers endorsed every item at the highest category, and most ratings fell in the top two categories, leaving too few harder statements to tell highly ready schools apart.
5. **Support beats strategy in the item order.** Encouraging creativity and innovation was easiest to endorse, while AI-supported decision-making, institutional AI literacy, and technical expertise were hardest.
6. **The proposed stages are a reading, not a result.** The authors group the items as cultural, professional, and strategic readiness but say the cross-sectional data cannot show a sequence or separate validated dimensions.
7. **Source records were incomplete.** School labels resolved for 392 respondents to at least 13 institutions, six labels remained unresolved, and the paper states that recruitment, consent, and item-development documentation require verification.

## What the analysis did

The sample was 398 teachers in Malaysian schools involved in AI-related initiatives, answering the Malay-language 20-item SAILRS on a five-category scale. Statements cover strategic AI vision, decision-making, innovation, professional learning, communication, collaboration, AI literacy, and technical capacity, and all are phrased as "my school", which the authors read as perception of school practice rather than observation of it.

Analysis used Rasch Rating Scale modeling, a [[quantitative-research|quantitative research]] method, in Winsteps 3.74.0. Dimensionality was checked through principal component analysis of Rasch residuals, with an explanatory-variance floor of 40% and a first-contrast ceiling of three eigenvalue units treated as screening conventions. Item fit was judged against infit and outfit mean squares of 0.50 to 1.50, reliability against 0.80, and separation against 2.0. A Wright map then ordered items by endorsement difficulty. The paper is explicit that the unit is the individual teacher and that aggregation to school scores would need separate evidence of within-school agreement; an ICC of 0.052 was reported as descriptive only, and the 398 records contained no missing item responses.

## What the Rasch results showed

Dimensionality checks were favorable. Winsteps reported 34.4 eigenvalue units explained by the measures, or 63.2% of variance, and a first contrast of 2.3 units, or 11.6% of residual variance. Loadings on that contrast spread from 0.67 for the administrative-decision item to -0.57 for a collaboration item, which the authors say warrants examining secondary patterns but does not by itself show separate forms of leadership.

Fit was acceptable for most items, with infit ranging from 0.63 to 1.70 and outfit from 0.52 to 1.93. The administrative-decision item recorded infit 1.70 and outfit 1.93; the AI-literacy exemplar item recorded infit 1.42 and outfit 1.59. Both kept positive point-measure correlations, at 0.74 and 0.80. Dropping either or both from a classical alpha coefficient changed it by less than 0.001, which the authors note is not a Rasch re-estimation and cannot settle whether to keep the items.

Reliability was high, and targeting was the problem. Person reliability was 0.93 with a separation of 3.74, rising to 0.95 and 4.24 among the 345 non-extreme respondents; item reliability was 0.97 with separation 5.84. But the average person measure was 5.65 logits against an item mean of zero, and 13.3% of teachers scored the maximum. Across 7,960 ratings, 85.7% were in categories 4 or 5, and only 1.1% were in categories 1 or 2. The Wright map placed most people between 4 and 6 logits while items spanned about -1 to +2. The easiest statement was encouragement of creativity and innovation, at -1.01 logits; the hardest were the administrative-decision item at 1.95, the AI-literacy exemplar at 1.93, and technical skills and domain knowledge at 1.23.

## What the scale does and does not support

The authors' main substantive claim is about order, not stages. Teachers more readily endorsed items about encouragement, innovation, and openness to change than items about AI-driven decision-making, technical competence, or the school as an AI-literacy exemplar. They link this to diffusion of innovations and to organizational readiness theory, and argue that [[teacher-role|teachers]] are well placed to report on it because they live with leadership practice. The claim aligns with a view of [[ai-literacy|institutional AI literacy]] as multi-dimensional, but the cross-sectional design cannot show that schools move through cultural, professional, and strategic phases in that order.

The paper is unusually open about what its records cannot establish. School identifiers were reported as eight in an earlier description, then reconciled only to at least 13 institutions, with six labels unresolved. Recruitment dates, the invitation denominator, response rate, participation criteria, consent procedure, and ethics approval could not be confirmed from primary records. Item development, expert review, content validation, pilot testing, and the translation procedure are likewise listed as unconfirmed. The ethics statement says no personal identifiers were recorded, while the uploaded workbook contained identifiable respondent information and free-text entries; the paper now says that claim cannot be maintained. Category threshold estimates, category probability curves, differential item functioning, person-fit counts, and re-estimation without the misfitting items are all listed as outstanding.

## What this means for practice

- **School leaders.** Treat SAILRS scores as staff perception of practice, not an audit of capability, and do not use them for comparison across schools before further validation.
- **Professional development providers.** Start with the area teachers endorse least, AI-supported decision-making and institutional expertise, rather than adding more encouragement of innovation.
- **Policymakers.** Fund measurement work that links teacher perception to observed school practice, because a reliable perception score does not establish institutional readiness.
- **Researchers.** Ask for the item-development record and school-label reconciliation before reusing the scale, and test invariance and person fit, which this analysis did not report.

## Limitations

- The cross-sectional design cannot establish change over time, and the authors state the proposed cultural, professional, and strategic groupings have not been tested as stages or as separate dimensions.
- Source records were incomplete: school identifiers, recruitment and participation documentation, item-development documentation, and ethics records could not be confirmed.
- The ethics statement and the uploaded workbook conflict on personal identifiers, and the reported ethical approval status is that no review was required.
- Scores were strongly skewed, with a ceiling for 53 teachers, so the instrument may lack power to distinguish highly developed schools.
- Key Rasch diagnostics remain outstanding, including category functioning, differential item functioning, person fit, and sensitivity analysis after removing the two misfitting items.
- The sample is not described as representative of Malaysian schools, and the unit is the individual teacher, so school-level scores are not supported.

## Citation

Yue, H., Samsudin, M. A., Goh, K. M., & Abdullah, J. (2026). [*Measuring School AI Leadership and Readiness: A Rasch Rating Scale Model Analysis*](https://doi.org/10.3389/feduc.2026.1983568). *Frontiers in Education*, 11, 1983568.
