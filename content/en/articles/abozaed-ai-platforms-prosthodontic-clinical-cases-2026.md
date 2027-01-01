---
title: "An Exploratory Multidimensional Expert Assessment of Three AI Platforms for Generating Undergraduate Removable Prosthodontic Clinical Cases"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-22"
type: article
authors: ["Abozaed, H. W.", "Alkhtani, F.", "Almalki, A.", "Robaian, A.", "Alenazi, A."]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.2002584"
source_url: "https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2026.2002584/pdf"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [medical education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: []
pedagogy: []
technology: [generative-ai, llm]
assessment: [rubrics]
ethics: []
sources: ["raw/papers/abozaed-ai-platforms-prosthodontic-clinical-cases-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Abozaed and colleagues asked whether three commercial AI platforms could write complete removable prosthodontic cases for undergraduate dental students. Each platform generated 54 cases from the same prompt and reference framework, giving 162 text cases that two blinded prosthodontists scored on a six-domain rubric. Mean totals sat above 27 of 30 for every platform. The scores carry little weight: agreement between the two raters was close to zero, one rater scored every case at the ceiling on two domains, and the platform rank order reversed between raters. Platform identity was also confounded with a single generation session. The paper describes what two experts noticed in one batch of outputs rather than comparing models, and concludes that AI-generated cases could supplement teaching only after faculty review.

## Key Findings

1. **All three platforms produced cases that these raters judged usable.** Mean total scores for each platform exceeded 27 of 30, and educational value clustered near the top of the scale.
2. **The two raters did not agree on which cases were better.** Overall agreement was near zero, and the ordering of the three platforms reversed: Mistral scored lowest for one rater and highest for the other.
3. **One evaluator was consistently more lenient.** The second rater scored higher on average and gave the maximum score to every case in two of the six domains, leaving no variance to analyze.
4. **Domain profiles did not line up.** Perplexity sat at the ceiling for clinical accuracy and reference adherence but was rated weakest on completeness and realism; DeepSeek and Mistral were rated better on realism and completeness.
5. **Educational value did not separate the platforms.** All three were judged similarly useful for teaching despite the differences in other domains.
6. **Ratings drifted within the generation session.** Later cases were scored higher for Perplexity and DeepSeek, which the authors read as possible output variation or rater drift across one long session.
7. **The design cannot support a ranking.** Platform was confounded with session, the rubric was unvalidated, and the authors report every comparison as descriptive.

## How the cases were made and scored

Each of three web platforms, DeepSeek-V4, Mistral Medium 3.5 and Perplexity, received one prompt in August 2026 asking for 54 unique undergraduate-level [[generative-ai|generative AI]] cases built only from a supplied reference framework. Every case had to include patient information, clinical findings, a main problem, three questions and expected answers. Each platform returned all 54 cases in a single turn, and no case was edited or regenerated afterwards. Perplexity's underlying [[llm|large language model]] was not disclosed, and its native retrieval could not be fully disabled.

Two prosthodontists with ten years each of clinical and academic experience rated all 162 cases blind to platform, in randomized order, on six domains scored 1 to 5: clinical realism, clinical accuracy, completeness, educational value, reference adherence, and difficulty and reasoning. The [[rubrics|rubric]] was written for the study and never formally validated.

## What the two raters recorded

Averaged across raters, total scores were 28.67 for DeepSeek, 28.34 for Mistral and 27.81 for Perplexity, out of 30, and nearly every domain rating was 4 or 5. Yet the single-measure intraclass correlation for the total was 0.044, with a confidence interval spanning zero, and the average-measure value was 0.083. Rater two averaged 1.64 points higher than rater one. The gap was not uniform: it was 1.07 points for DeepSeek, 2.94 for Mistral and 0.89 for Perplexity, which is why the ranking flipped. Gwet's AC2 stayed high, but the authors argue that this reflects the ceiling rather than genuine agreement.

Within-session order correlated with score for Perplexity and DeepSeek, while Mistral showed no trend. The authors treat this as evidence that outputs, or ratings, may change across a long session, not as a stable property of a model.

## Why the authors call the comparison descriptive

Because the average score was unreliable, the team did not treat it as an outcome. They fitted ordinal models on individual ratings with rater as a fixed effect, and linear mixed models where those would not converge. Both rest on assumptions the data violate: independence of the two ratings per case, no clustering of cases within a session, and normal residuals. Platform and session are perfectly confounded, so the effective number of independent observations per platform is one. The paper is explicit that no statistical adjustment can repair [[assessment-validity|invalid measurement]].

That leaves a practical claim rather than a comparative one. Multidimensional review caught problems a single score hides: a platform can be rated accurate and complete in one domain and thin in another. The authors also note that the cases were text only, with no radiographs or photographs, and that no student learning was measured.

## What this means for practice

- **Instructors.** Treat generated cases as drafts for discussion, and check completeness and clinical realism before use; students with little clinical exposure may not notice errors in fluent text.
- **Instructional designers.** Build expert review into any case bank built with AI, with a per-domain checklist rather than one overall quality judgment.
- **Administrators.** Budget staff time for verification, and do not plan procurement around platform rankings from a single evaluation session.
- **Researchers.** Use several independent generation sessions, larger and calibrated rater panels, validated rubrics with tested anchors, and student outcome measures.

## Limitations

- Two evaluators, no third adjudicator, no formal intra-rater check, and a calibration session but no pilot rating study.
- All 54 cases per platform came from one prompt in one session, so platform effects cannot be separated from session effects.
- The six-domain rubric was created for the study and lacks content and construct validation; one reference textbook chapter defined correctness.
- Model versions, settings and sampling parameters were not controlled, Perplexity's model was undisclosed, and retrieval could not be excluded.
- Only text cases were judged, and no effect on student knowledge, reasoning or confidence was tested.

## Citation

Abozaed, H. W., Alkhtani, F., Almalki, A., Robaian, A., & Alenazi, A. (2026). [*An exploratory multidimensional expert assessment of three AI platforms for generating undergraduate removable prosthodontic clinical cases*](https://doi.org/10.3389/feduc.2026.2002584). *Frontiers in Education, 11*, 2002584.
