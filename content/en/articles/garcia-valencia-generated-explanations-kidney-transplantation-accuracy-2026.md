---
title: "AI-generated explanations in kidney transplantation: accuracy vs. readability and implications for patient education"
created: "2026-12-21T16:30:09-05:00"
updated: "2026-12-21T16:30:09-05:00"
published: "2026-03-11"
type: article
authors: ["Oscar A. Garcia Valencia", "Charat Thongprayoon", "Jing Miao", "Iasmina M. Craici", "Wisit Cheungpasitporn"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1806516"
source_url: "https://doi.org/10.3389/frai.2026.1806516"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [medical education]
level: [adult learning]
audience: [administrators, educational technology developers, medical educators, researchers]
technology: [generative-ai, llm, prompt-engineering]
ethics: [accessibility]
institutions: [governance]
sources: ["raw/papers/garcia-valencia-generated-explanations-kidney-transplantation-accuracy-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [accessibility, equity-in-ai-education, generative-ai, governance, llm, medical-education, prompt-engineering, quantitative-research, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Garcia Valencia et al. (2026) test whether [[generative-ai|generative AI]] can explain kidney transplantation to patients in plain language without losing accuracy. They asked GPT-5.1, a current [[llm|large language model]], for short explanations of 100 clinically relevant transplant terms under two prompts a week apart, and had two clinician reviewers rate accuracy on a 5-point Likert scale while readability was scored with Flesch metrics in a paired [[quantitative-research|quantitative]] comparison. Accuracy sat at the ceiling in both rounds, with no clinically significant errors. Readability did not: the first prompt yielded college-level text, and only the revised prompt naming an eighth-grade reading level brought every explanation to middle school or below. The authors conclude that [[accessibility]] is set by [[prompt-engineering|prompt design]] rather than by model capability, and they urge [[governance]] of version drift through monitoring and transparency in health systems. The evidence covers written term explanations for adult patients, not comprehension, recall, or adherence.

## Key Findings
1. Both prompting rounds produced explanations that clinician reviewers rated highly accurate, and neither round contained a clinically significant error.
2. A generic request for short, accurate patient explanations returned text that read at college level even though the content was sound.
3. Adding an explicit eighth-grade reading target to the prompt raised every explanation to middle school level or below.
4. Accuracy ratings held steady after the prompt change, with nearly every explanation still rated highly accurate.
5. The authors trace the readability gap to prompt design, which they treat as an auditable lever that does not require changing the model.
6. The study measured readability scores rather than patient comprehension, so gains in understanding, recall, or adherence remain untested.

## What the two prompts asked for

The study evaluates 100 predefined kidney transplantation terms rather than clinical cases, drawn from transplant guidelines, patient education materials, and common clinic questions. Each term was queried on its own in November 2025, when GPT-5.1 was the most recent model available, and the authors followed the TRIPOD-LLM reporting guideline.

The first prompt asked for a brief, accurate, patient-facing explanation of each term. The second round, run one week later, asked the model to modify that text for someone who reads at or below an eighth-grade level.

Two investigators reviewed every explanation jointly and assigned a consensus rating on a 5-point Likert scale from highly inaccurate to highly accurate. Readability was scored with two textbook formulas: Flesch Reading Ease, where higher scores mean easier text, and Flesch-Kincaid Grade Level, which estimates the school grade needed to understand a passage. Because the same terms appeared in both rounds, rounds were compared with paired t-tests. Both measures reward short sentences and simple vocabulary, a point that matters for [[medical-education|health professions education]].

## Where the readability gain came from

Accuracy was near ceiling from the start: 97% of first-round explanations were rated highly accurate and 3% mostly accurate, against 96% and 4% in the second round, with none rated neutral or inaccurate.

Readability was the problem. The first round averaged 23.6 ± 23.4 on Flesch Reading Ease, the very difficult band, with 65% of explanations rated very difficult and another 19% difficult. The mean Flesch-Kincaid grade level was 13.4 ± 4.8, and 46% of explanations needed college-level reading ability.

The revised prompt moved both measures: mean Flesch Reading Ease rose to 62.4 ± 7.5, the standard band, and mean grade level fell to 6.3 ± 1.1. All explanations landed at middle school (63%) or elementary (37%) level, with none requiring high school or college reading. Paired analyses confirmed the shift on both metrics, each with p < 0.001.

## What the study adds and what it leaves open

The paper's contribution is to locate the readability problem in the deployment layer. Earlier reports describe models that produce technically correct but overly complex patient materials when no reading-level constraint is specified; here the same model, asked in one sentence to lower the reading level, complied while accuracy ratings barely moved. The authors argue that prompt templates can be standardized, audited, and refined without touching the underlying model, a cheaper lever than retraining for services that want [[trust|trustworthy]] patient materials.

Qualifications belong beside that claim. The accuracy ceiling is partly an artifact of the task: explaining discrete terms makes fewer inferential demands than case-based reasoning or risk stratification, and the authors warn against reading the results as uniform reliability across transplant applications. Readability scores also do not measure comprehension, recall, numeracy, or emotional burden, so the step from easier text to better-informed patients is assumed rather than shown. Reach matters too: only 12% of U.S. adults demonstrate proficient health literacy and the average adult reads at approximately an eighth-grade level, which makes college-level text a barrier for [[equity-in-ai-education|equity]].

## What this means for practice

- **Medical educators.** Treat a target reading level as an explicit instruction in the prompt, then check the output with a Flesch measure before it reaches patients, since correct content alone reads as difficult.
- **Administrators.** Standardize and audit approved prompt templates instead of approving a model once, and record which model version each patient-facing explanation came from.
- **Educational technology developers.** Build reading-level targets into default settings and show the computed grade level beside generated patient material, so staff notice a prompt that slipped back toward college level; [[educational-technology-developers|teams building educational tools]] should keep that indicator visible to staff.
- **Researchers.** Pair accuracy ratings with comprehension testing, add independent multi-rater scoring with agreement statistics, and test case-based counseling tasks.

## Limitations

- Two clinician reviewers scored accuracy by consensus, so inter-rater reliability could not be quantified.
- The study covers 100 predefined terms, not long educational materials, real-time clinical conversations, or case-based counseling.
- Readability formulas do not measure patient comprehension, recall, decision quality, numeracy, cultural context, or emotional burden.
- Ratings clustered in the top accuracy category, and the 5-point Likert scale may have limited sensitivity to subtle differences among good explanations.
- Only one model and one prompting framework were tested in November 2025, so generalizability to other architectures and deployment settings is uncertain.

## Citation

Garcia Valencia, O. A., Thongprayoon, C., Miao, J., Craici, I. M., & Cheungpasitporn, W. (2026). [AI-generated explanations in kidney transplantation: accuracy vs. readability and implications for patient education](https://doi.org/10.3389/frai.2026.1806516). Frontiers in Artificial Intelligence, 9, 1806516.
