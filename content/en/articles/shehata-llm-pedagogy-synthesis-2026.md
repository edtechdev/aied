---
title: "Through the looking glass: a synthesis of systematic reviews and meta-analyses on pedagogy paradigms facilitated by large language models"
created: "2026-12-20T04:38:46-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-03-23"
type: article
authors: ["Shehata, B.", "Huang, R.", "Kanwar, A.", "Liu, D.", "Zheng, L.", "Liu, Z."]
venue: "Smart Learning Environments"
doi: "10.1186/s40561-026-00449-x"
source_url: "https://doi.org/10.1186/s40561-026-00449-x"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [learning sciences]
audience: [researchers, instructors, curriculum designers]
pedagogy: [constructivist, scaffolding]
assessment: [feedback]
technology: [llm]
sources: ["raw/papers/shehata-llm-pedagogy-synthesis-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [cognitive-load-theory, collaborative-learning, constructivist, feedback, llm, meta-analysis-systematic-review, pedagogy, problem-solving, scaffolding]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Shehata et al. (2026) synthesize 50 systematic reviews and meta-analyses to ask how [[llm|large language models]] are framed by established [[pedagogy|pedagogy]] paradigms and what that literature leaves unexamined. Following [[meta-analysis-systematic-review|PRISMA]] and the AMSTAR checklist, they coded reviews published through August 2025 for publication year, region, review type, question type, paradigm, learning outcome, and reported challenge. The [[constructivist]] frame was the most frequent, with cognitivism and connectivism close behind; the reviews most often cast LLMs as [[scaffolding|scaffolds]] for knowledge construction, tools for cognitive tasks such as [[problem-solving|problem solving]], or connectors across networked knowledge. The authors name an "enhancement-dependence paradox": cognitive outcomes drew the most positive reports and also the most negative ones, largely concerning over-reliance, while evidence of dependence remained thin. The main limit is that the evidence base is 50 English-language reviews, predominantly hermeneutic rather than causal or economic, so the synthesis maps what reviews discuss rather than establishes what LLMs do.

## Key Findings
1. **Constructivism and cognitivism dominate the framing.** Constructivism and cognitivism were the most frequently addressed paradigms, with connectivism next; behaviorism, social constructivism, and humanism were marginal.
2. **Learning outcomes are read mainly as cognitive.** Cognitive outcomes were the most frequently coded, at 44 instances, and also carried the most reported negative impacts.
3. **The enhancement-dependence paradox is asserted more than measured.** Reviews report cognitive gains far more consistently than they measure dependence, which appears as an identified risk rather than a tested outcome.
4. **Review questions are mostly interpretive.** Most reviewed questions asked what LLMs mean or look like in practice; effect-driven questions were a minority, and the authors found no causal or economic questions.
5. **The review literature is geographically concentrated.** China supplied 21 of the reviews, while most other countries contributed a small handful of first authors each.
6. **Most included reviews are only moderately rigorous.** Only one review met the highest AMSTAR quality band; the rest were rated moderate or low.

## How the synthesis was built

The review team searched Web of Science, ScienceDirect, Springer, Emerald, and IEEE Xplore through August 2025. The initial search returned 1,704 records; removing 82 duplicates left 1,622, and title and abstract screening set aside 1,532 as unrelated to education or general technology. A snowball pass added 32 papers to the 90 already under review, producing 122 full texts; 73 were excluded, leaving 50 reviews. Systematic reviews were the most common type (21), followed by papers described simply as "review" (12) and meta-analyses (9). AMSTAR checks rated one review as high quality, 38 as moderate, and 10 as low. Only 19 of the 50 appraised the quality of the studies they included, and nine assessed publication bias.

## Which pedagogy paradigms the reviews address

Constructivism appeared in 18 reviews, cognitivism in 17, and connectivism in 12; behaviorism followed with 7, social constructivism with 5, and humanism with 2. Under constructivism, LLMs appear as discovery and Scaffolding tools: guided prompts, adaptive hints, and learner-built knowledge. Under cognitivism, they are used to support memory, comprehension, and problem solving, including opportunities for students to examine and correct model output. Connectivist accounts describe LLMs linking learners to resources and each other, often through learning management systems. Behaviorist uses are largely drill, immediate feedback, and acceptance surveys of observable use. Social constructivism and humanism are thin, which the authors read as neglect of collaborative meaning-making and affective growth.

## What the reviews ask, and what they miss

Most questions were hermeneutic: 75% asked what LLMs mean or look like in practice, while hybrid questions were 14% and focused, effect-driven questions 12%. The authors report no causal or economic questions at all. Annual output rose from two reviews in 2019 to five in 2020, six in 2021, and 20 in 2023, then fell to 11 in 2024 and one in 2025. The authors link the 2023 spike to ChatGPT's arrival and suggest the first synthesis wave may have passed. First authors were concentrated in China (21 reviews), with the United States and Spain contributing four each and Germany three. The authors conclude the corpus describes possibilities more than it tests effects, and call for causal and cost questions.

## Outcomes and the enhancement-dependence paradox

Cognitive outcomes were coded 44 times, with 40 positive and 9 negative impacts; affective outcomes 21 times (18 positive, 3 negative), and behavioral outcomes 15 times (14 positive, 1 negative). The negative cognitive cases concern over-reliance impairing critical thinking. The authors call the pattern the enhancement-dependence paradox: LLMs can scaffold learning while eroding cognitive autonomy, and evidence for the first far outweighs evidence for the second. They write that dependence often remains an identified risk or a theoretical concern rather than a consistently measured outcome. Challenges span [[cognitive-load-theory|cognitive load]], accuracy, automation and [[feedback]], personalized discovery, [[collaborative-learning|collaborative learning]], cultural sensitivity, networking, rapid technology change, and learner autonomy.

## What this means for practice

- **Instructors.** Treat over-reliance as a design problem: tasks should require students to evaluate, correct, or justify model output rather than accept it.
- **Instructional designers.** Pick the paradigm first. Constructivist and cognitivist uses dominate the review base; humanist and social-constructivist designs have little reviewed evidence to draw on.
- **Educational technology developers.** Build fading and transparency into AI support: the authors recommend systems that progressively reduce help and make reasoning visible.
- **Researchers.** Measure dependence directly and over time. Evidence for cognitive gains far outweighs evidence for eroded autonomy.
- **Administrators.** Treat effectiveness claims as descriptive until causal and cost evidence exists; the corpus contains neither.

## Limitations

- The synthesis includes only 50 English-language reviews from five databases, with a search cutoff of August 2025; gray literature and non-English reviews were excluded.
- Only one included review reached the highest AMSTAR band, and fewer than half (19) assessed the quality of their included studies, so the synthesized evidence varies in rigor.
- The unit of analysis is reviews, not learners, and the reviewed questions were overwhelmingly interpretive; the paper cannot estimate an effect of LLMs on learning.
- Paradigm codes were assigned from reviewers' descriptions, and a review could receive several, so the frequencies describe attention rather than instructional design.
- Coding was qualitative content analysis by the review team; no inter-coder reliability statistic is reported.

## Citation

Shehata, B., Huang, R., Kanwar, A., Liu, D., Zheng, L., & Liu, Z. (2026). [Through the looking glass: a synthesis of systematic reviews and meta-analyses on pedagogy paradigms facilitated by large language models](https://doi.org/10.1186/s40561-026-00449-x). *Smart Learning Environments, 13*(1), 23.
