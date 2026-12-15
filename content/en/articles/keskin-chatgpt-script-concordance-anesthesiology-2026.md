---
title: "ChatGPT-Assisted script concordance testing in anesthesiology education: a validity study of scenario generation and automated scoring"
created: "2026-11-30T09:15:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026"
doi: "10.1186/s12909-026-10903-6"
sources: ['raw/papers/keskin-chatgpt-script-concordance-anesthesiology-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [instrument development]
discipline: [medical education]
level: [graduate]
audience: [medical educators, assessment professionals, assessment designers]
pedagogy: [professional-training]
technology: [llm, generative-ai]
assessment: [assessment-validity, automated-assessment, automated-question-generation, psychometrically-aware-ai]
methods: [quantitative-research]
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Keskin and colleagues tested ChatGPT in two roles at once: drafting pediatric anesthesiology Script Concordance Test scenarios and standing in for the expert panel that turns responses into a scoring key. GPT-4 produced clinical scenarios and items in under three hours, and an expert review removed one item before administration to anesthesiology residents. Two keys were then built — one from board-certified specialists, one from a GPT-4 simulation of virtual experts — and applied to the same responses. The AI key held together less well: internal consistency was lower for both experts and residents than under the expert key, agreement between keys was poor for experts and moderate for residents, and only the expert key separated specialists from trainees. The authors conclude that [[generative-ai|generative AI]] is a workable drafting aid for [[automated-question-generation|item generation]] under expert supervision, but that a simulated panel cannot yet carry the [[assessment-validity|validity]] weight of a human reference panel in [[summative-assessment|summative]] use.

## Key Findings
1. **Item generation was fast and mostly acceptable.** Six scenarios and 24 items took 170 minutes, and expert review rated 108 items (75.0%) scientifically appropriate before removing one, leaving 23.
2. **Internal consistency was low under both keys.** The expert key held together better than the ChatGPT key for both groups, and neither reached more than borderline consistency, with the ChatGPT key weakest of all for the experts themselves.
3. **The expert key separated specialists from trainees.** Experts averaged 18.3 against residents' 15.9, a gap of more than two points — though those experts had built the key themselves.
4. **The AI key did not separate them.** Experts averaged 15.36 against residents' 14.9, a difference the authors report as too small to be distinguished from chance, so the ChatGPT-built key did not sort specialists from trainees the way the expert key did.
5. **Agreement was poor for experts and moderate for residents.** The expert-derived and ChatGPT-derived keys agreed poorly for experts and only moderately for residents, so which key a program used could change an individual's score considerably.
6. **Training level still came through the AI key.** Mean scores rose from 13.0 to 15.5 to 16.5 across junior, intermediate and senior residents with the expert key, and from 12.3 to 14.8 to 15.4 with the ChatGPT key.
7. **The simulated panel scored everyone lower.** The expert key gave experts 2.71 more points on average and residents 0.98 more, the same direction of gap across both groups.

## How the test was built

Item generation ran as a single continuous conversation with GPT-4, under the guidance of a [[medical-education|medical education]] specialist and an anesthesiologist, using a trial–review–refine prompting strategy with a separate prompt for each scenario and no reference materials supplied to the model. A blueprint fixed the content balance at eight diagnostic, eight interventional and eight treatment items across air embolism, anaphylaxis, difficult airway, hypotension, local anesthetic systemic toxicity and malignant hyperthermia. Six senior anesthesiologists with an average of 20 years of experience then rated each case and item for scientific and content appropriateness on a structured form; items needed majority agreement to survive. The result is a genuinely [[rubrics|rubric]]-governed instrument, but also a hybrid one: the clinical content is machine-drafted and the clinical judgment about it is entirely human.

## Two panels, two keys, one set of responses

The expert key came from 15 board-certified anesthesiologists with at least five years of pediatric experience, 13 of them specialists and two faculty members, who took the test independently under standardized instructions. As in standard Script Concordance Test practice, the modal response earned full credit and other responses were weighted by how many panelists chose them, with total scores converted to a 100-point scale. The comparison key came from the same GPT-4 model, prompted inside the same chat session to simulate 15 specialists with 5 to 29 years of experience and to return all 15 responses together on the −2 to +2 scale. That design keeps the scoring arithmetic identical across panels, which is what makes the comparison interpretable, but it also means the AI panel is one model's impression of a panel rather than 15 independent judgments.

## What the psychometrics show about substitution

The authors frame the results through Kane's argument-based validity framework, distinguishing scoring, generalization and extrapolation inferences, and the weak point is generalization. Reliability was below the conventional threshold of 0.70 for every group and key, which the paper attributes partly to test length: six scenarios cannot support a stable estimate. Agreement between the two keys was poor for experts, with 95% limits of agreement from 0.14 to 5.28 points, and moderate for residents, from −2.04 to 4.00 points — close enough to correlate but not close enough to interchange, since a 0.98-point bias persists even where the ICC looks acceptable. The pattern is what a compressed reference distribution would produce: the AI key flattened the top of the scale, where expert reasoning differs most from competent trainee reasoning.

## Why the expert–resident difference is not validity evidence

The paper is unusually direct that its headline discrimination result cannot be read as criterion validity, because the same 15 experts both built the expert scoring key and supplied the expert comparison group. Their high scores are partly a consequence of answering in their own modal pattern. The authors still report the comparison, as a description of score distributions rather than as independent evidence, and they note that the design cannot tell whether the AI key's failure to separate the groups reflects a genuine limit of the model or the particular simulated panel. That leaves the stronger claim resting on the reliability and agreement analyses, which are independent of who built the key and which point the same way.

## What this means for practice

- **Medical educators.** Use ChatGPT to draft scenarios and items, then route every item through structured expert review. One of 24 items failed the scientific threshold and others needed terminological repair, so review is the step that makes the output usable.
- **Assessment designers.** Do not substitute a simulated panel for a human panel on consequential decisions. Moderate agreement among residents still came with a 0.98-point bias and limits of agreement spanning −2.04 to 4.00 points.
- **Assessment professionals.** Expect attenuation at the top of the scale. The ChatGPT key lowered expert scores by 2.71 points on average, which is exactly where a test meant to distinguish consultants from trainees needs resolution.
- **Program directors.** Keep AI-keyed results for formative monitoring of progression rather than certification: the training-level gradient survived both keys, but the AI key also compressed expert scores by 2.71 points.

## Limitations

- **Short test.** Six clinical scenarios and 23 items cap reliability, and the paper notes that internal consistency is sensitive to test length; no coefficient reached 0.70.
- **Single site and specialty.** All 79 residents came from one tertiary care center in Türkiye, representing 51.3% of the 154 who were eligible.
- **One model, one simulation.** Only GPT-4 was tested, and its panel was 15 virtual experts generated in a single continuous chat session whose accumulated context was not assessed.
- **One time point.** Residents at three training levels were compared in a single administration, so the score gradient describes differences between cohorts rather than measured progression within any resident.
- **No independent criterion.** The expert–resident comparison is confounded by the experts' role in building the scoring key, as the authors state.
- **Reproducibility unknown.** Separate prompts were used per scenario, but whether the same items would emerge in a fresh session was not tested.

## Citation

Keskin, G., Çelik, N., Taşdelen Teker, G., & Akın, M. (2026). [*ChatGPT-Assisted script concordance testing in anesthesiology education: a validity study of scenario generation and automated scoring*](https://doi.org/10.1186/s12909-026-10903-6). BMC Medical Education (Article in Press). https://doi.org/10.1186/s12909-026-10903-6
