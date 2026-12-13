---
title: "Harnessing generative AI to assess clinical reasoning: a cognitive model approach to multiple-choice question generation"
created: "2026-12-13T10:20:00-05:00"
updated: "2026-12-13T10:20:00-05:00"
type: article
doi: "10.1186/s12909-026-11022-y"
sources: ['raw/papers/pugh-cognitive-model-mcq-clinical-reasoning-2026.md']
confidence: medium
evidence_context: educational
research_method: [instrument development]
discipline: [medical education]
audience: [instructors, assessment designers, researchers]
technology: [generative-ai, llm]
assessment: [assessment-validity, automated-question-generation, formative-assessment]
methods: [quantitative-research]
foundations: [human-ai-collaboration]
page_kind: [evaluation]
source_depth: full text
connected_concepts: [automated-question-generation, assessment-validity, formative-assessment, human-ai-collaboration, medical-education]
connected_articles: [assessing-quality-ai-generated-exams-field-2025, baudin-ai-generated-mcq-psychology-exams-2025, item-writing-flaws-irt-difficulty-2026, generate-then-validate-question-gen]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
---
> **Synthesis:** Pugh, Guo and Alves had a [[generative-ai|generative model]] write a differential-diagnosis cognitive model before writing each multiple-choice question, then compared those items with prompt-only items and with questions already in a national licensing bank.

Multiple-choice questions carry much of the weight in health professions licensing, and writing them well is slow. Large language models make [[automated-question-generation|automated question generation]] cheap, but reviews report that many generated items contain factual errors, and studies aimed at higher-order thinking find AI items drifting toward recall. This study tests whether one structural step — making the model state the reasoning before it writes the question — changes that.

## Key Findings

1. **The cognitive model step did not cost item quality.** Hybrid items were rated comparably to human items on overall quality and freedom from item-writing flaws; prompt-only items trailed both.
2. **Human writers kept the two criteria that protect fairness.** Human items were more often judged to have the keyed answer as the best option (0.89, against 0.81 hybrid and 0.77 simple) and plausible distractors (0.87, against 0.80 and 0.79).
3. **AI items looked more like application than recall.** Blinded experts judged hybrid items to assess data interpretation or application in 0.97 of their ratings and simple items in 0.99, against 0.94 for human items, before any revision.
4. **Difficulty and discrimination were statistically indistinguishable.** The three item sets behaved alike on how hard they were and on how well they separated strong from weak candidates, with no difference that survived the authors' tests.
5. **Reliability separated the methods.** Cronbach's alpha was 0.782 for human items, 0.639 for hybrid, and 0.563 for simple, a significant difference that survived projection to a common test length.
6. **Expert review rejected a substantial share of generated items.** Retention was 66 of 100, split 36 of 50 for hybrid and 30 of 50 for simple, against roughly 95 percent for human-authored items.
7. **Hybrid items carried slightly fewer quality flags.** 81 percent were free of any flag, against 77 percent of simple and 76 percent of human items.

## How the pipeline turned a diagnosis into an item

The workflow imitated the early stages of human item writing: choose a topic, document the reasoning, draft the item, then check the draft against house style. LangChain and LangGraph orchestrated prompts sent to GPT-4 and Llama-3. One prompt combined interface variables — dimension of care, physician activity, patient age and gender, topic exclusions — to produce subtopics such as chest pain or abdominal pain. Another produced the cognitive model, a set of differential diagnoses grounded in current guidelines, which supplied the material for the question and every distractor, so each wrong option corresponds to a plausible differential. Retrieval augmented generation matched laboratory results to an internal vector database of standard ranges in Canadian units, accounting for age, gender, or menstrual-cycle phase, and further prompts checked each draft against MCC Qualifying Examination Part I item-writing guidelines. Rationales for the key and each distractor were generated afterward; the expert-facing interface was built in Django with ReactPy-Django.

The comparison set was three groups of 50 items at the level of a graduate entering supervised practice, across Internal Medicine, Surgery, Psychiatry, and Obstetrics and Gynecology. One used the hybrid method, one standard prompt engineering without a cognitive model, and one a random draw from the MCCQE Part I bank matched to the generated items' discipline distribution. All items carried a clinical stem, a lead-in question, and between 3 and 5 options: the correct answer plus 2 to 4 distractors.

## What the blinded experts saw

Seven subject matter experts — six family physicians and one emergency medicine specialist, all experienced in writing for the licensing examination — completed an orientation module and a calibration exercise, then rated all 150 items blinded to generation method, anonymously, and without rationales. Six dichotomous metrics covered answer correctness, cues and flaws, distractor plausibility, content appropriateness, edit burden, and overall quality; cognitive complexity was judged with a tool derived from Miller's pyramid, and items rated above recall were tagged by reasoning aspect. Internal consistency ranged from 0.78 to 0.82 and inter-rater reliability from 0.54 to 0.72.

The ratings split by criterion. Hybrid items matched human items on overall quality (0.66 against 0.71) and freedom from obvious cues or flaws (0.67 against 0.73), and both AI methods scored higher on content appropriateness, with the hybrid–human difference at p = 0.021. Human writers held the advantage where fairness is decided: a single unambiguously correct answer and plausible distractors, both significant against either AI method. On cognitive complexity the direction reversed, and the reasoning tags skewed the same way: information gathering at 0.21 for hybrid, 0.26 for simple, and 0.12 for human; diagnosis at 0.64, 0.61, and 0.54; management or treatment at 0.51, 0.49, and 0.51.

## What the exam data showed

Sixty-six generated items survived review and joined 49 pre-existing human items in the 115-item PE-Lite preparatory examination, administered online between April and June 2025 to 534 candidates; 500 completed every item and entered the reliability analysis, and 314 first-time takers who finished in exam mode entered the item analyses.

Difficulty was indistinguishable across methods: 0.68 (SD 0.22) for human items, 0.75 (SD 0.17) for hybrid, and 0.74 (SD 0.19) for simple, with a Kruskal-Wallis test of χ2(2) = 2.708 and p = 0.258. Discrimination followed, at mean item-total correlations of 0.21 (SD 0.09), 0.17, and 0.16, with an ANOVA F of 2.65 at p = 0.075. Reliability did not: 0.782 (95% CI 0.754–0.809) for the human set, 0.639 (95% CI 0.592–0.683) for hybrid, and 0.563 (95% CI 0.505–0.616) for simple, with the omnibus test at χ2(2) = 97.660, p < 0.001, and every pairwise comparison significant. Projected to 30 items, the alphas were 0.679, 0.596, and 0.563, in the same order.

## What the findings support, and what they do not

Asking for the differential first hands the model a structured list of competing explanations, which is what an item needs and plausibly explains the application-level ratings and the flag profile. It does not supply the clinical nuance that tells an expert which answer a candidate could defend and which distractor a clinician would actually consider. The reliability gap says the same thing: a test measures consistently when its items cohere in content and demand, and items drawn from separate generated topics cohere less than items written to one blueprint.

For [[assessment-validity|validity]] arguments, generated items can support the intended construct when generation is structured and review is real, but review is doing substantial work: the psychometrics describe items already edited or discarded. Because this was [[formative-assessment|formative assessment]], performance may be flattered relative to a summative sitting. Read beside field evidence that iterative refinement can match expert discrimination, the pattern supports a division of labor: models draft at volume, experts decide what survives. That is a [[human-ai-collaboration|human–AI collaboration]] claim, and for [[medical-education|medical education]] the notable point is that a structural prompt moved items toward application with no expert present at generation time.

## What this means for practice

- **Instructors.** Ask the model for the differential or reasoning chain before the item and keep both artifacts; that step distinguished the hybrid items and costs one extra prompt.
- **Assessment designers.** Budget review as the real cost center: 20 minutes to generate 100 items, then four half-day sessions with 30 experts and 211.3 hours of staff time to review them, 66 retained. Staff to the 66 percent retention rate, not the generation speed.
- **Medical educators.** Do not accept a generated item because its difficulty looks right. Difficulty and discrimination were indistinguishable across methods; answer clarity was not, so screen for a single defensible answer first.
- **Assessment designers.** Expect a reliability penalty when assembling a form from generated items across topics; human items reached 0.782 against 0.639 for hybrid and 0.563 for simple, and length standardization did not reverse the order.
- **Researchers.** Report retention alongside psychometrics and code reasons for rejection; a 66 percent retention rate changes what a favorable difficulty result means, and this study did not classify failures.

## Limitations

- **Model vintage.** Items came from GPT-4 and Llama-3 as available in May 2024, and the authors note that GPT-5 and Gemini 2.5 now reason better, so results may understate current capability.
- **Reviewed items only.** Psychometric analyses used items that had passed review and revision, so they describe the pipeline plus its editors, not raw output.
- **Formative setting.** The examination was voluntary preparation rather than a high-stakes sitting, which may have influenced behavior and may not transfer to a summative examination.
- **Unclassified rejections.** Reasons for discarding items were not systematically recorded, so failure modes behind the retention rate remain undescribed.
- **Insider authors.** All three authors are employees of the Medical Council of Canada, and the work draws on one program's item bank and review process, limiting generalization.

## Citation

Pugh, D., Guo, Q., & Alves, C. (2026). [*Harnessing generative AI to assess clinical reasoning: a cognitive model approach to multiple-choice question generation*](https://doi.org/10.1186/s12909-026-11022-y). *BMC Medical Education*. https://doi.org/10.1186/s12909-026-11022-y
