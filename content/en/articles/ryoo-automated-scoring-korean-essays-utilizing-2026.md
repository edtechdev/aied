---
title: "Automated scoring for Korean essays utilizing the neural pairwise contrastive regression along with Korean NLP models"
created: "2026-12-21T11:38:33-05:00"
updated: "2026-12-21T11:38:33-05:00"
published: "2026-04-22"
type: article
authors: ["Ji Hoon Ryoo", "Jeongheum Cho", "Yeongjin Jo"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1775485"
source_url: "https://doi.org/10.3389/feduc.2026.1775485"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [writing education]
level: [secondary]
audience: [researchers, assessment designers, assessment professionals, instructors]
technology: [educational-nlp]
assessment: [automated-essay-scoring, assessment-validity]
sources: ["raw/papers/ryoo-automated-scoring-korean-essays-utilizing-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-essay-scoring, educational-nlp, machine-learning, quantitative-research, rubrics, writing-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ryoo et al. (2026) test whether Neural Pairwise Contrastive Regression, a ranking-aware [[automated-essay-scoring|automated essay scoring]] framework developed on English benchmarks, applies to Korean student essays. The authors analyze Grade 11 essays from the AI-Hub Korean essay corpus and compare Korean-specific and multilingual transformer backbones inside the same architecture, scoring them with two agreement metrics. Through [[quantitative-research|quantitative research]] with five-fold cross-validation, they find that predictions agree closely with human ratings overall and that a large Korean-specific model, KLUE-RoBERTa-large, performs best. Agreement also depends on the prompt, with argumentative tasks highest and an expository task lowest. The authors read these results as evidence that [[educational-nlp|Korean-language NLP resources]] shape performance more than the ranking objective alone, and they caution that high agreement with human scores does not establish the [[assessment-validity|construct validity]] of automated scoring. The design is prompt-specific and includes no pointwise baseline, so the ranking framework and the encoder cannot be separated.

## Key Findings

1. A ranking-aware scoring framework developed for English essays transfers to Korean student writing with strong agreement against human ratings.
2. A large Korean-specific transformer backbone yields the strongest overall agreement with human scores.
3. Multilingual and smaller Korean-specific backbones perform at similar levels, below the large Korean model.
4. One base Korean BERT backbone performs far worse than the others under the same settings.
5. Agreement varies substantially by prompt, with argumentative tasks highest and an expository task lowest.
6. Model predictions systematically fall below human scores in the upper score range, underrating strong essays.
7. Adding non-adjacent essay pairs raises the number of informative comparisons under a skewed score distribution.

## How the ranking framework turns comparisons into scores

NPCR treats scoring as a relative judgment rather than a pointwise regression. Each essay is encoded by a pretrained transformer, reduced to a document embedding from the final layer's [CLS] token, projected, and subtracted from its pair partner. The difference vector enters a single-unit regression head with no bias term, so an essay paired with itself yields zero and reversing the pair negates it. Training minimizes mean squared error between predicted and observed differences.

At inference the model never predicts an absolute score. Each test essay is paired with 40 reference essays from the same prompt's training set, and the reconstructed differences are averaged. The authors trained separate models per prompt with five-fold cross-validation on 4,418 essays from six prompts. Three trained raters had scored each essay against an eleven-criterion [[rubrics|rubric]], averaged onto a 0-30 scale.

## The pretrained model matters more than the objective

KLUE-RoBERTa-large reached a PCC of 0.858 and QWK of 0.852, the highest overall. XLM-RoBERTa-base, KLUE-RoBERTa-base, and a base Korean ELECTRA model followed closely, while multilingual BERT reached a PCC of 0.847 and a QWK of 0.839. KLUE-BERT-base collapsed to a PCC of 0.539 and QWK of 0.457. Because every backbone used the same architecture and settings, the gap points to representation quality rather than training procedure. The authors attribute the advantage of their top model to Korean pretraining corpora, a SentencePiece tokenizer suited to agglutinative morphology, and greater capacity. They note that Korean texts resist English-based BERT models because of spacing conventions and subword sparsity.

## Prompt differences and what they may reflect

Performance varied across the six prompts. The prompt on racial discrimination reached a PCC of 0.911 and a QWK of 0.909, and the anonymity prompt reached a PCC of 0.904, QWK of 0.901. The expository prompt on failing to consider others fell to a PCC of .683 and a QWK of .647. The authors suggest that prompts with clearer rhetorical structure yield more stable scoring, but note that dispersion, essay length, and sample composition also differ by prompt, and that released metadata lack inter-rater agreement statistics.

## What the study adds and what it cannot settle

For [[writing-education|writing education]] research, the contribution is a first test of a ranking-based framework on Korean essays and a controlled comparison of [[educational-nlp|Korean NLP]] backbones inside it. The authors frame NPCR as a prompt-conditioned approach, and they report no pointwise baseline on the same splits, so the design cannot separate gains from the ranking objective from gains from the encoder. A further concern is validity: [[machine-learning|machine learning]] scorers reproduce human ratings without modeling reasoning, coherence, or rhetorical organization, and their opacity limits diagnosis of bias and response-process validity, which the authors say keeps feature-based systems relevant for formative feedback.

## What this means for practice

- **Assessment designers.** Treat ranking-based scores as prompt-specific and compare against a pointwise model on the same data splits before adopting NPCR, since the design cannot separate the ranking loss from the encoder.
- **Educational technology developers.** Invest in a large Korean-pretrained encoder and a tokenizer suited to agglutinative morphology; a base Korean BERT reached a PCC of 0.539 and a QWK of 0.457 where KLUE-RoBERTa-large reached 0.858 and 0.852.
- **Assessment professionals.** Check score distributions across prompts before comparing agreement rates, because dispersion, essay length, and inter-rater reliability are confounded with prompt type in this corpus.
- **Researchers.** Extend the design to cross-prompt transfer and other learner populations before claiming generalizability; reference sets drawn from the same prompt make the approach prompt-conditioned.
- **Instructors.** Use predicted scores to complement human judgment rather than replace it, especially at the top of the scale where the model underrates strong essays.

## Limitations

- No pointwise AES baseline ran on the same data splits, so the NPCR loss cannot be separated from the backbone encoder.
- The design is prompt-specific only; reference essays are sampled from the same prompt, so cross-prompt transfer and generalization to other learner populations remain untested.
- Inter-rater agreement statistics for the three human raters were not in the released AI-Hub metadata, so the reliability of the aggregated scores is unknown.
- Prompt-level differences may reflect score dispersion, essay length, sample size, or label reliability rather than prompt type.
- All essays came from Grade 11 students in one national corpus, which limits claims about other grade levels, languages, or educational settings.

## Citation

Ryoo, J. H., Cho, J., & Jo, Y. (2026). [Automated scoring for Korean essays utilizing the neural pairwise contrastive regression along with Korean NLP models](https://doi.org/10.3389/feduc.2026.1775485). Frontiers in Education, 11, 1775485.
