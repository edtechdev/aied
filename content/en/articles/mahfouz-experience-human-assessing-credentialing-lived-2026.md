---
title: "From experience to evidence: a human–AI conceptual model for assessing and credentialing lived learning"
created: "2026-12-20T17:39:24-05:00"
updated: "2026-12-20T17:39:24-05:00"
published: "2026-07-13"
type: article
authors: ["Julia Mahfouz", "Geeta Verma", "Helen Douglass", "Susan J. Davis", "Rana Bassaj", "Anahi Galvan", "Eumie Jhong", "Mohammad Arif Alam"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1802418"
source_url: "https://doi.org/10.3389/feduc.2026.1802418"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study, instrument development]
methods: [mixed-methods-research]
discipline: [learning sciences]
level: [higher ed, secondary]
audience: [administrators, assessment designers, educational technology developers, instructors, researchers]
foundations: [human-ai-collaboration, agency]
pedagogy: [experiential-learning, social-emotional-learning]
technology: [human-in-the-loop-ai, educational-nlp]
assessment: [authentic-assessment, assessment-validity]
ethics: [explainable-ai, equity-in-ai-education, bias-mitigation]
institutions: [governance]
sources: ["raw/papers/mahfouz-experience-human-assessing-credentialing-lived-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [agency, assessment-validity, authentic-assessment, bias-mitigation, educational-nlp, equity-in-ai-education, experiential-learning, explainable-ai, governance, human-ai-collaboration, human-in-the-loop-ai, mixed-methods-research, social-emotional-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Mahfouz et al. (2026) introduce LivedX, a socio-technical platform that turns narratives of lived experience into evidence of competence. The paper reports a five-phase development of a hierarchical taxonomy that joins [[social-emotional-learning|social and emotional learning]], employability, and lifelong learning frameworks into domains, skills, subskills, and behavioral indicators, then an empirical validation of the annotation pipeline on a corpus of approximately 3,000 learner narratives. An [[educational-nlp|educational NLP]] engine maps passages to the taxonomy and attaches highlighted evidence, confidence scores, and a short justification; trained reviewers confirm, adjust, or reject each mapping before any credential is issued. Agreement among six annotators rose to strong levels after calibration, and the hierarchical classifier matched human coding better than baseline models. The authors present the platform as [[human-ai-collaboration|human-AI collaboration]] that widens [[equity-in-ai-education|equity]] in recognition and answers documented risks through [[explainable-ai|explainable AI]] and [[bias-mitigation|bias mitigation]]. They frame the work as provisional: no usability testing with learners or employers was conducted, subgroup representation was thin, and a fixed taxonomy can constrain how experience is read.

## Key Findings

1. Five phases of taxonomy development produced a hierarchical codebook running from domains to skills, subskills, and behavioral indicators.
2. Agreement among annotators improved from moderate to strong once they trained together and met weekly to resolve discrepancies.
3. The hierarchical classifier's suggestions converged with human coding more closely than baseline classifiers did.
4. Most disagreements between people and models involved implicit or context-dependent statements of competence.
5. The model sometimes flagged indicators human annotators had overlooked, sending reviewers back to the evidence.
6. A bias-aware framework reduced measured disparities across gender and ethnicity categories relative to baseline models.
7. Every credited competency keeps a traceable chain from narrative excerpt to code to human review before a credential is issued.

## How the taxonomy was built

The authors wanted a taxonomy that the literature could defend, scorers could apply, and machine learning systems could operate. The first phase mapped constructs from the Collaborative for Academic, Social, and Emotional Learning, the OECD, and the National Research Council into four provisional domains: intrapersonal, interpersonal, cognitive, and civic. They then coded inductively, using constant comparative methods and memoing, and tested overlap through semantic proximity and observed behavior instead of renaming existing silos. The second phase built the hierarchical codebook and checked it with sentence embeddings, cosine similarity, t-SNE, and UMAP; near-neighbors such as initiative and proactivity went to human review and were merged or redefined. A later phase annotated at scale: six trained annotators coded 50 narratives per round, of which 34 were unique and 16 were shared, sampling typical narratives, edge cases, and low-confidence predictions. Double, triple, and sometimes quadruple coding, plus weekly calibration, carried the reliability work. The design is [[mixed-methods-research|mixed-methods]] work on an [[authentic-assessment|authentic assessment]] problem: whether reflection on real experience can carry [[assessment-validity|evidential weight]].

## What the validation showed

Initial rounds produced an ICC of 0.46, described as moderate agreement; after structured training and weekly calibration the post-training rounds reached an ICC of 0.83. Models trained on the annotated corpus then produced suggestions that reviewers could accept or reject. Compared with baseline classifiers, the hierarchical model achieved a 12% improvement in F1 score and a 5% increase in AUROC. Ten-fold cross-validation across logistic regression, support vector machines, and naive Bayes on TF-IDF representations gave average accuracy from approximately 0.94 to 0.96 across classifiers. Two details matter. The corpus averaged 2.4 microcredential indicators per narrative (SD = 0.9), and top-level annotations split across Social Emotional Learning at approximately 28%, Academic and Professional Skills at 34%, Collaboration at 23%, and Communication at 15%, a spread the authors read as breadth.

## Fairness, transparency, and what the study adds

Fairness was examined with conditional statistical parity and equalized odds across gender and ethnicity, and the bias-aware pipeline reduced disparities by more than 20% relative to baseline models. Error analysis located most disagreement in implicit or context-dependent statements; the authors also report cases where the model caught indicators humans had missed. The workflow keeps [[human-in-the-loop-ai|human-in-the-loop]] authority: high-confidence outputs get light-touch validation, ambiguous cases get full review, and learners can see the trace from excerpt to code to decision. That answers a gap the authors identify in Recognition of Prior Learning and Credit for Prior Learning, where portfolio review stays manual, institution-specific, and hard to scale. It also builds on [[experiential-learning|experiential learning]] theory, in which experience becomes learning through reflection, and on [[agency|learner agency]] as the unit of analysis. The authors set out three contributions: narrative as data for competence, infrastructure linking informal learning to microcredentials and badges, and a model that can evolve under [[governance|governance]] with versioning, audit trails, and community feedback.

## What this means for practice

- **Administrators.** Treat narrative evidence as a complement to transcripts, and publish how review, versioning, and appeals work before asking learners to disclose personal experience.
- **Assessment designers.** Calibrate raters before trusting agreement statistics, and keep the excerpt-to-code trace visible in every score a learner receives.
- **Instructors.** Coach learners to describe context, action, and growth concretely, since implicit statements are where human and model readings diverge.
- **Educational technology developers.** Quote the passage in each explanation and state its limits instead of returning a score alone.
- **Researchers.** Test usability with learners and employers, and check whether the taxonomy over-credits loosely related behavior.

## Limitations

- Platform usability was not tested with learners or employers; the validation reported here concerns coding reliability and model fit.
- Demographic coverage was uneven: information existed for 91.3% of the sample, and smaller subgroups were too thin for stable conclusions about fairness.
- No evidence is reported that credentialed learners are judged more fairly by employers, so equity claims rest on design intent and disparity metrics.
- A fixed taxonomy can flatten experiences that do not fit its categories, and the authors flag strategic self-presentation, construct inflation, and algorithmic drift as open risks.
- The paper does not report how narrative length or writing quality affected scoring.

## Citation

Mahfouz, J., Verma, G., Douglass, H., Davis, S. J., Bassaj, R., Galvan, A., Jhong, E., & Alam, M. A. (2026). [From experience to evidence: a human–AI conceptual model for assessing and credentialing lived learning](https://doi.org/10.3389/feduc.2026.1802418). Frontiers in Education, 11, 1802418.
