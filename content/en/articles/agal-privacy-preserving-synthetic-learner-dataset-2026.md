---
title: "A privacy preserving synthetic learner dataset for learning analytics in technology enhanced higher education"
created: "2026-12-21T13:55:32-05:00"
updated: "2026-12-21T13:55:32-05:00"
published: "2026-03-23"
type: article
authors: ["Sanjay Agal"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-44990-8"
source_url: "https://doi.org/10.1038/s41598-026-44990-8"
evidence_context: educational
page_kind: [evaluation]
research_method: [system development]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [learning analytics designers, researchers, educational technology developers, institutions, administrators]
pedagogy: [student-engagement]
technology: [learning-analytics, generative-ai, machine-learning]
ethics: [privacy, equity-in-ai-education]
institutions: [governance]
sources: ["raw/papers/agal-privacy-preserving-synthetic-learner-dataset-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [benchmark, bias-mitigation, equity-in-ai-education, generative-ai, governance, higher-ed, learning-analytics, machine-learning, privacy, quantitative-research, regulation, self-regulated-learning, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Agal (2026) reports the construction and validation of SynEdu-HEDL, a synthetic [[learning-analytics|learning analytics]] dataset built so [[higher-ed|higher education]] institutions can share realistic student data without releasing a student record. The author trains a three-component [[generative-ai|generative]] pipeline of conditional tabular GANs, temporal sequence models, and relational consistency constraints on three years of records from one large public United States university, applies [[privacy|differential privacy]], and releases 20,000 synthetic student records with 85 features spanning demographics, weekly [[student-engagement|engagement]], and performance. Validation is a [[quantitative-research|quantitative]] study in three dimensions: membership inference, attribute inference and reconstruction attacks; univariate, multivariate and temporal fidelity; and utility on six analytics tasks against [[machine-learning|machine learning]] models trained on the original data. Synthetic-trained models stayed close to the originals, attack success stayed near chance, and pretraining improved transfer with limited real data. The qualification is that one institution and one team produced every result, so the author's claims about [[equity-in-ai-education|equitable representation]] and [[governance|institutional governance]] describe a demonstrated pipeline rather than a settled standard.

## Key Findings
1. Synthetic records reproduce the univariate, multivariate, and temporal structure of real learning data closely enough for model development.
2. Privacy attacks tested against the dataset performed no better than random guessing or the majority-class baseline.
3. Models trained on the synthetic data performed close to models trained on the original data across six representative analytics tasks.
4. Pretraining on the synthetic data improved early-warning performance when only a small share of real institutional data was available.
5. The transfer advantage narrowed as more real data became available and was no longer statistically significant at the largest tested share.
6. Educationally significant rare patterns, including engagement drops and at-risk trajectories, were recovered at high recall.

## How the dataset was generated
The source records cover 15,672 [[undergraduate-education|undergraduate]] students in 347 courses over three academic years, 2021 to 2024, at one large public United States university. Learning management system logs supplied approximately 4.2 million events at minute granularity across 16-week terms, alongside demographic, enrollment, and grade records. Identifiers were pseudonymized before researcher access; disability status, financial aid, and disciplinary histories were excluded; and the host institution's policies were [[regulation|FERPA-aligned]].

Generation ran through a five-phase framework. Conditional tabular GANs handled demographic and enrollment features, a TimeGAN variant with bidirectional LSTM layers handled weekly interaction sequences, and a relational consistency module tied the streams together. Features carried educational meaning, for example [[self-regulated-learning|self-regulated learning]] indicators such as session spacing and help seeking. Demographic parity constraints and subgroup representation checks handled [[bias-mitigation|bias mitigation]] at generation time. The pipeline produced 85 features, and validation used 27 metrics across privacy, fidelity, and utility.

## What the privacy and fidelity tests show
Attack experiments returned results at chance. Shadow model membership inference reached an AUC-ROC of 0.512 (95% CI: [0.498, 0.526]), against 0.687 for the CTGAN baseline, and attribute inference returned 0.503 accuracy. Only 2.3% of synthetic records fell within a Mahalanobis distance below 3.0 of an original record, against 18.7% for CTGAN. Attacks on underrepresented groups succeeded at 0.498 against the 0.634 baseline, which the author reads as even protection. Empirical checks on a privacy budget of epsilon 1.03 agreed with the theoretical guarantee.

Fidelity was measured against the original distributions. The average Wasserstein distance was 0.043, correlation matrix similarity was 94.1%, and the autocorrelation function correlated at 0.937 at lag 1. Rare educational events averaged 0.847 recall. One tension deserves notice: the comparison is with the same training sample the generator learned, so these tests show fit to that sample, not representativeness of any wider population.

## Utility, transfer, and the boundary of the evidence
Utility was tested on machine learning pipelines trained on synthetic and original data and scored on held-out records. An early-warning model reached an AUC-ROC of 0.861 on original data and 0.849 on synthetic data, a 1.4% difference, and causal estimates of a simulated intervention carried a bias of 0.014. With only 10% of real institutional data for fine-tuning, synthetic pretraining produced a 24.4% improvement over training on that limited real data. At 50% real data the difference fell to 5.1% and was no longer significant (p = 0.087), and pretrained models retained 89.4% of their synthetic knowledge after fine-tuning. The dataset therefore works as a starting point rather than a finished [[benchmark|benchmark]], with utility within 1-6% of original-trained models. What remains unproven is generality: every evaluation used one institution's records and one team's protocol.

## What this means for practice
- **Researchers.** Prototype and compare analytics pipelines on the released dataset before negotiating institutional data access, and read the reported task gaps as an optimistic estimate for local data.
- **Learning analytics designers.** Consider synthetic pretraining when a campus has little labeled history, since the transfer gain was largest at the smallest real-data share.
- **Institutions.** Ask a synthetic-data provider for its attack results, privacy budget, and subgroup representation checks before accepting the file as a sharing route.
- **Educational technology developers.** [[educational-technology-developers|Teams building educational tools]] should test candidate model families and feature sets on the dataset early, since task coverage is broad but limited to the author's chosen pipelines.
- **Administrators.** Treat the dataset as a research resource and a validation template rather than a substitute for local evidence, and route its release through existing data governance.

## Limitations
- All source records come from one large public United States university, so distributions reflect that setting.
- Validation ran inside the author's team, and the causal ground truth came from the same original data used to train the generator.
- Privacy was tested against three attack families at a fixed budget of epsilon 1.03, leaving stronger adversaries and other budgets unexamined.
- The author notes the trade-off may need recalibration for analyses requiring finer temporal resolution or detection of extremely rare events.
- The release excludes disability status, financial aid, and disciplinary records by design, and includes no video, text, or physiological data.
- Transfer was demonstrated on an early-warning task at 10% to 50% real data, so other tasks and institutions remain unchecked.

## Citation

Agal, S. (2026). [A privacy preserving synthetic learner dataset for learning analytics in technology enhanced higher education](https://doi.org/10.1038/s41598-026-44990-8). Scientific Reports, 16(1), 14772.
