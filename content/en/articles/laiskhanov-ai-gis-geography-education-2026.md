---
title: "A model for enhancing the quality of geography education based on the integration of Artificial Intelligence and Geographic Information Systems"
doi: "10.3389/feduc.2026.1990735"
created: "2026-11-04T14:09:25-05:00"
updated: "2026-11-04T16:20:00-05:00"
type: article
sources: ['raw/papers/laiskhanov-ai-gis-geography-education-2026.md']
confidence: high
page_kind: [evaluation, framework]
research_method: [survey]
discipline: [stem education, environmental education]
level: [higher ed, undergraduate, graduate]
audience: [instructors, curriculum designers, faculty developers, researchers]
technology: [generative-ai, llm, personalized-learning]
assessment: [self-report-measures]
pedagogy: [project-based-learning, problem-based-learning, inquiry-based-learning, tpack]
methods: [quantitative-research]
ethics: [hallucination-risk, bias-mitigation, privacy]
foundations: [ai-literacy, teacher-ai-competency, curriculum-design]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-04"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** A cross-sectional survey of 100 geography students at al-Farabi Kazakh National University found that 67% called themselves ready to use [[ai-technologies|AI]] and GIS together in lessons — 12% fully ready, 55% ready only with further training. Familiarity ran well ahead of capability: 68% knew AI well against 26% for GIS and 8% for GeoAI, and 99% had used ChatGPT or a similar tool, yet 6% had ever applied the combination in teaching practice. The paper's five-component model is built from these self-reports and has not been tested.

## Key Findings

1. The sample was 100 [[higher-ed|university]] geography students — 63% female, 91% aged 20–29, 79% bachelor's, 13% master's and 8% doctoral — surveyed online in May–June 2026, all taught in Kazakh; they described their AI familiarity as high, their GIS familiarity as moderate and their GeoAI knowledge as thin, with 37% never having heard the term.
2. Readiness to use AI-GIS as a future teacher split four ways: 12% fully ready, 55% ready but needing more training, 28% expecting difficulty, 5% seeing no need — the 67% figure the paper reports.
3. Tool use was broad but shallow. ChatGPT, Gemini or Claude had been used by 99%, alternative [[generative-ai|generative AI]] tools by 35%, Copilot by 26% and Midjourney or DALL-E by 14%; ArcGIS led GIS platforms at 66%, ahead of QGIS (33%), Google Earth (30%), ArcGIS Online (14%) and Sentinel Hub (13%), and 15% had used none.
4. Readiness tracked GIS skill, not AI familiarity. It rose with GIS familiarity, GIS proficiency and GeoAI knowledge but not with AI familiarity or computer literacy, and differed sharply by study level — 43% of master's and doctoral students fully ready against 4% of bachelor's students — while gender made no difference.
5. Practice lagged far behind intention. Only 6% had actively used AI-GIS during teaching practice and 31% partially, while 41% had not yet done practice and 22% had no opportunity. Just 3% could build an AI-GIS lesson plan independently, 37% could with support, 37% only with difficulty and 23% could not. Eighteen percent understood how to combine AI-GIS with [[project-based-learning|project-based]], problem-based, case and interdisciplinary teaching; 56% understood partially and 26% not at all.
6. [[ethics|Ethical awareness]] was the weakest area. Sixty-seven percent were not familiar with [[bias-mitigation|algorithmic bias]] (4% very, 14% somewhat, 15% had heard of it); for [[privacy|data-privacy]] risk the figures were 13%, 24%, 29% and 34%. Even so, 88% said AI-GIS integration improves or significantly improves lesson quality, 89% rated the knowledge important for a future geography teacher and 78% said teachers must critically evaluate AI outputs. Only 43% judged the university's instruction in these technologies adequate, 47% partial and 10% inadequate.
7. The seven-item index held together well enough to read as a general indicator, but its items split into two related aspects rather than one construct, and the authors present it that way rather than as a validated single scale.

## What the study measured, and what it did not

The design is a single-institution, cross-sectional online questionnaire with convenience sampling. There was no comparison group, no pre-test and post-test, no classroom observation and no measure of what students learned. Item Q16 asked students to recall whether they had used AI-GIS in practice, and item Q19 asked whether they believed integration improves lesson quality. Both are [[self-report-measures|self-reports]] of perception and recollection, and the authors say so explicitly.

The instrument was written by the authors from the literature and the Intelligent-TPACK and TPACK-Place-AI frameworks. It was not adapted from a validated scale, and no expert validation or pilot testing was carried out — a limitation the paper states rather than conceals. The 27 closed items analyzed here sit in three blocks: social and intellectual characteristics (Q1–Q10), experience and integration (Q11–Q20), and professional needs and ethics (Q21–Q27). Three open-ended items, Q28–Q30, are reported separately and are not part of this article.

That combination bounds the claim sharply. A 67% readiness figure from one university describes what these 100 students say about themselves. It does not show that a training program works, that AI-GIS raises achievement, or that readiness predicts classroom behavior. The paper is candid on this point: its model is "informed by" the survey and "has not yet been tested empirically," and the authors call for a quasi-experimental or experimental implementation as the next step.

## Why GIS skill, not AI familiarity, tracked readiness

The most useful result is the near-zero correlation between general AI familiarity and readiness, *ρ* = 0.071. Students who knew AI well were no more likely to say they would teach with it. The authors offer an explanation they did not test: with 99% of the sample already using generative tools, AI familiarity has almost no variance left to explain, while GIS proficiency varies widely and sits closer to the task named in the readiness question.

That reading is consistent with the rest of the correlation matrix. GIS familiarity and GIS proficiency were the strongest pair (*ρ* = 0.650), GeoAI knowledge tracked both, and readiness tracked the GIS-side variables at roughly 0.42 to 0.51. If the explanation holds, "[[ai-literacy|AI literacy]]" as generic tool familiarity is the wrong target for [[teacher-education|geography teacher preparation]]; the binding constraint is spatial-analytical competence with the software and data.

It also fits the [[tpack|TPACK]] tradition the paper builds on. [[teacher-ai-competency|Teacher AI competency]] here is not knowledge about AI in the abstract but the intersection of tool, subject matter and pedagogy — knowing how to make a GIS layer or a satellite image do instructional work. The [[personalized-learning|personalization]] promise that dominates vendor messaging barely appears; students report needing methodological support for lesson design.

## Confidence without competence

Sixty-seven percent had never encountered algorithmic bias, while 88% expected quality gains from integration and 78% endorsed critical evaluation of AI outputs. Beliefs run ahead of skills, and that is the paper's real finding. Thirty-three percent say AI-generated geographical content always requires verification, yet 2% call it always accurate and 25% mostly accurate.

The practice items show the same gap from the other side. Six percent active use, 3% independent lesson planning, 18% full understanding of how AI-GIS fits established methods. The authors read this through Ertmer's first- and second-order barriers: students recognize the technology, but have not built the pedagogical confidence or the experience of using it in a lesson. Their proposed remedy is a five-component model — content, technological, methodological, integrative and competency — with [[feedback|feedback]] and assessment blocks added as proposals.

Read carefully, that model is a design argument, not a validated intervention. Each measured component maps to survey items, and the strongest evidence behind it is a correlation of 0.468 and a chi-square of 24.56; the feedback and assessment blocks were never measured at all. Its value is as an organizing scheme for a training program, which is what "informed by survey data" means.

## What this means for practice

- **Geography teacher educators.** Teach GIS seriously before teaching GeoAI. Readiness in this sample moved with GIS proficiency and GeoAI knowledge, not with familiarity with [[conversational-ai|chatbots]], so a course that adds an AI module to an unchanged GIS sequence is unlikely to shift students' capacity to plan lessons.
- **Program designers.** Build the ethics unit around algorithmic bias, not around a general warning. Two-thirds of students had never encountered the concept, and bias in a map or a spatial analysis is exactly the failure mode their future work will meet.
- **Practicum coordinators.** Give students a real occasion to use the tools. Forty-one percent had not yet done teaching practice and another 22% had no opportunity to use AI-GIS during it; the 6% who used it actively are the only ones with anything like experience to draw on.
- **[[curriculum-design|Curriculum]] committees.** Differentiate by level. Bachelor's students mostly want foundational training (59% asked for more knowledge), while 43% of master's and doctoral students already felt fully ready — one uniform course serves neither group well.
- **Researchers.** Treat readiness surveys as scoping work, not as evidence of effect. The instrument here is unvalidated and two-dimensional, and the field still lacks the quasi-experimental test the authors themselves request.

## Limitations

- Single institution and convenience sample of 100 students at one Kazakh university, surveyed once: no control group, no pre-post comparison and no learning-outcome measure, so every construct is self-reported perception.
- The questionnaire was author-written, with no expert validation, pilot testing or confirmatory factor analysis; the seven-item index is not unidimensional and its two-factor structure is only exploratory.
- The proposed five-component model has not been implemented or evaluated, and two of its blocks (feedback and assessment) were never measured.
- Nearly all respondents were instructed in Kazakh and 91% were aged 20–29, leaving language of instruction and older learners unexamined; 41% had not yet completed teaching practice, which limits what the practice items can show.
- Three open-ended items (Q28–Q30) are reported separately, so the quantitative picture has no [[qualitative-research|qualitative triangulation]], and [[technology-acceptance-model|perceived usefulness]] and institutional support — established readiness drivers — were not measured.

## Citation

Laiskhanov, S., Tabyldina, A., Abdulla, A., Kalimurzina, A., Orynbek, B., & Bisheyeva, B. (2026). [A model for enhancing the quality of geography education based on the integration of Artificial Intelligence and Geographic Information Systems](https://doi.org/10.3389/feduc.2026.1990735). *Frontiers in Education, 11*, 1990735.
