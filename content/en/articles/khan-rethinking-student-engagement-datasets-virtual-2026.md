---
title: "Rethinking Student Engagement Datasets for AI in Virtual Learning: A Narrative Review"
created: "2026-12-21T13:33:52-05:00"
updated: "2026-12-21T13:33:52-05:00"
published: "2026-04-01"
type: article
authors: ["Shehroz S. Khan", "Ali Abedi", "Tracey J. F. Colella"]
venue: "Education Sciences"
doi: "10.3390/educsci16040548"
source_url: "https://doi.org/10.3390/educsci16040548"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
discipline: [learning sciences, information technology]
level: [k 12, secondary, higher ed, adult learning]
audience: [researchers, learning analytics designers, instructors]
foundations: [theories-and-frameworks]
pedagogy: [student-engagement, online-teaching-and-learning]
technology: [machine-learning, affective-computing]
assessment: [assessment-validity, self-report-measures]
ethics: [privacy, equity-in-ai-education]
institutions: [governance]
sources: ["raw/papers/khan-rethinking-student-engagement-datasets-virtual-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [affective-computing, assessment-validity, bias-mitigation, educational-measurement, equity-in-ai-education, governance, learning-analytics, machine-learning, online-teaching-and-learning, privacy, self-report-measures, student-engagement, theories-and-frameworks]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Khan et al. (2026) review 31 [[student-engagement|student engagement]] datasets collected in computer-based virtual learning and ask how consistent the definitions and annotation protocols behind model labels really are. They code each dataset on seven dimensions of engagement annotation, drawing on [[affective-computing|affective computing]] practice for sources, modality, timing, temporal resolution and level of abstraction, and adding combination and quantification, then compare the coding against [[theories-and-frameworks|established engagement theory]]. Only 3 of the 31 datasets explicitly ground their annotations in psychometrically validated or theoretically established constructs, and the rest vary widely. The finding is a measurement problem more than a modeling one: [[machine-learning|machine learning]] models trained on labels whose source, timing and scale differ across datasets cannot be compared, transferred or trusted to mean the same thing. The authors connect each design choice to [[assessment-validity|validity]], generalizability and interpretability, and they raise [[privacy]], [[governance]] and [[equity-in-ai-education|equity]] concerns for [[online-teaching-and-learning|virtual learning]] data that are [[self-report-measures|self-reported]] or recorded on video.

*This page summarizes a review. It reports no new primary data: the authors code 31 existing datasets on seven annotation dimensions and derive guidelines for future dataset construction.*

## Key Findings

1. Construct grounding is rare: only 3 of the 31 datasets explicitly tie annotations to psychometrically validated or theoretically established engagement constructs.
2. Annotation sources range from trained experts and untrained crowdsourcers to self-reports, and untrained observers often work without guidance on what engagement means.
3. Annotation modality frequently diverges from the modality used for model training, as when retrospective self-report labels support video-based prediction.
4. Almost all observer annotation is retrospective, and temporal resolution runs from single frames to whole sessions, so one segment can hold several engagement states.
5. Most datasets flatten engagement into a single label, and where components are combined the rule is rarely justified.
6. Quantification spans two-point to six-point scales and continuous values, so a model trained on one dataset cannot be applied or compared on another.
7. Public availability is scarce and concentrated, with all publicly available datasets for this task originating from India.

## How the review was built

The authors call their search a narrative one, transparent but non-exhaustive: IEEE Xplore, ACM Digital Library, SpringerLink, ScienceDirect and Google Scholar, English publications from 2010 to 2025, engagement measurement terms paired with machine learning and dataset. Approximately 118 records yielded 31 original datasets from computer-based virtual learning, with no PRISMA flow or risk-of-bias appraisal and eight baseline characteristics coded per dataset.

## What the dimensions exposed

The scheme extends an earlier five-dimension approach to affect annotation with combination and quantification, since engagement must be measured as a level, not only detected. Sources included expert observers, untrained crowdsourcers and students, and self-report; reliability was reported through Cronbach's alpha, Cohen's kappa, Fleiss's kappa and Krippendorff's alpha, with disagreement handled by voting, removal or tie-breakers. Untrained annotators often received no guidance, and noisy crowdsourced labels were sometimes filtered after the fact.

Modality and timing carried the sharper risks. Some studies annotated with retrospective self-reports while training on video, so the model reproduced labels derived from information it never observed. Nearly all observer annotation was retrospective, with one dataset using in situ coding, and temporal resolution ranged from single frames to sessions: segments of 10 s in one dataset, 100 s in another, 5 min in a third, against affective dynamics that shift every 10 to 60 s. Most datasets treated engagement as a single construct; a few annotated components separately. Quantification ran from dichotomous labels to ordinal, interval and categorical schemes, which blocks benchmarking and makes [[learning-analytics|learning analytics]] models incomparable in [[educational-measurement|educational measurement]] terms. Collapsing components, the authors argue, obscures distinctions and weakens interpretability.

## Validity, culture and the case for new protocols

The review reads annotation choices as validity threats: missing components weaken content validity, unclear mapping to theory undermines construct validity, and modality mismatches reduce criterion validity. Its guidance asks for multiple trained annotators with explicit protocols, aligned annotation and training modalities, adaptive temporal resolution triggered by state change, separate annotation of affective, behavioral and cognitive components, and quantification justified against engagement theory. The authors concede that large-scale collection forces compromises: fixed windows or binary scales may be acceptable if their limits are stated.

The dataset base is narrow: about 25% of datasets were collected in the United States, 23% in India and 10% in Turkey, with 42% from other countries; most covered a single country, and the public datasets all come from India. Because culture shapes facial expressivity, gaze and interaction, the authors treat this concentration as [[bias-mitigation|bias]] risk requiring transparent reporting and mitigation such as reweighting, domain adaptation and calibration. They also note skewed engagement distributions, sparse demographic reporting and re-identification risks in video and audio records.

## What this means for practice

- **Learning analytics designers.** Document who annotated each label, on what modality, at what resolution and with what agreement, before expecting transfer across contexts.
- **Researchers.** Report the construct definition and annotator training alongside accuracy, and treat component-level labels as the more informative target.
- **Instructors.** Read engagement dashboards as estimates shaped by annotation choices, and ask which behaviors the labels actually captured.
- **Institutions.** Set rules for recording, retention, consent and reuse of engagement data, and require demographic reporting before procurement.

## Limitations

- The approach is narrative, with no PRISMA procedure, flow diagram or formal risk-of-bias appraisal, and the authors acknowledge potential selection bias.
- The guidelines are derived from interpretation of existing studies and were not tested empirically; the authors call for implementation studies.
- The review examines dataset design rather than model performance, so it offers no evidence on which annotation choices improve accuracy in practice.
- Coding relies on what the source datasets reported, and many age, gender and class-distribution entries are marked not reported.
- Few datasets are public (DAiSEE, EmotiW-EW, EngageNet), so most annotation practices could not be independently audited.

## Citation

Khan, S. S., Abedi, A., & Colella, T. J. F. (2026). [Rethinking Student Engagement Datasets for AI in Virtual Learning: A Narrative Review](https://doi.org/10.3390/educsci16040548). Education Sciences, 16(4), 548.
