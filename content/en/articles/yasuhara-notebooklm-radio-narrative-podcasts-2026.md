---
title: "Generative Artificial Intelligence–Driven Audio Learning Materials for Clinician-Educators: An Exploratory Feasibility Study of Radio- and Narrative-Style Podcasts Using NotebookLM"
created: "2026-12-25T13:19:19-05:00"
updated: "2026-12-25T14:05:30-05:00"
published: "2026-08-14"
type: article
authors: ["Hiroki Yasuhara", "Hajime Kasai", "Osamu Nomura", "Ikuo Shimizu"]
venue: "JMA Journal"
doi: "10.31662/jmaj.2026-0019"
source_url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13639640/"
evidence_context: educational
page_kind: [evaluation]
research_method: [user study]
methods: [mixed-methods-research]
discipline: [medical education]
level: [adult learning]
audience: [medical educators, faculty developers, educational technology developers, researchers]
foundations: [learning-design, human-ai-collaboration]
pedagogy: [storytelling-in-education, self-directed-learning, professional-training]
technology: [generative-ai, llm, speech-and-voice-technologies, human-in-the-loop-ai]
assessment: [self-report-measures]
ethics: [hallucination-risk, ai-use-disclosure]
sources: ["raw/papers/yasuhara-notebooklm-radio-narrative-podcasts-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Yasuhara et al. (2026) tested whether a source-grounded workflow could turn [[medical-education|health professions education]] papers into short Japanese audio for busy clinician-educators. Using [[generative-ai|generative AI]], a [[llm|large language model]] drafted fictional listener letters and fables, and NotebookLM generated radio-style and narrative podcasts from those scripts plus the source PDFs. Six practicing physicians, divided between education specialists and general clinician-educators, rated both formats on an adapted 0–3 quality scale and gave open-ended feedback. Evaluators judged structure, production and clinical utility high, while editorial review transparency scored lowest. They found the voices natural but noted mispronunciations of Japanese terms, and specialists warned of oversimplification. The authors present the workflow as useful for [[self-directed-learning|self-directed learning]], not as evidence of learning gains: only perceived quality and [[self-report-measures|self-reported]] utility were measured.

## Key Findings
1. **General clinician-educators gave both formats the maximum utility score.** They called them extremely helpful for teaching between clinical duties and said they lowered the barrier to self-directed learning.
2. **Specialists were more guarded about depth.** They spread their ratings wider and cautioned that experienced listeners might find the content oversimplified.
3. **AI voices exceeded expectations, with terminology errors.** Reviewers found the audio easier to listen to than expected and praised natural exchanges, but noted occasional mispronunciations of specialized Japanese terms such as *seisatsu* (reflection).
4. **Editorial and review transparency was consistently the weakest item.** Item 5 received the lowest scores from both groups and formats, because reviewers heard no mention of peer review inside the audio.
5. **Evaluators proposed a simple transparency fix.** They suggested noting the process in the [[audio-and-podcasts|podcast]] description, stating that the audio is AI-generated and pointing to the original article.

## Building one workflow, two formats
The workflow begins with a peer-reviewed article in PDF. Gemini 2.5 Pro, prompted as a language model, produced supplementary text: fictional listener letters posing a teaching dilemma for the radio dialogue, and metaphorical fables distilling principles for the narrative format. The scripts and article were uploaded to NotebookLM, whose Audio Overview builds conversation from supplied sources. Prompts told the hosts to answer the dilemma from the paper or unpack the fable's metaphors. The authors describe generative AI supporting [[professional-training|professional training]] for faculty who cannot attend scheduled sessions, and the fable format as [[storytelling-in-education|storytelling in education]].

Two papers served as test cases: a guide to teaching reflection for radio, and clinical feedback guidelines for narrative. The authors adapted the Revised Medical Education Translational Resources: Impact and Quality score. They changed the writing-quality item to production and structure, dropped conflict-of-interest and postpublication items, and added utility and engagement items. Seven items remained, scored from 0 to 3. Three education specialists and three general clinician-educators evaluated independently between November 2025 and March 2026.

## What the evaluators heard
Both formats drew middle or top scores on structure, production and clinical utility. General clinician-educators gave utility the maximum score, calling the podcasts extremely helpful for teaching between clinical duties. Specialists recognized the utility but spread their ratings wider, warning that content might feel oversimplified. The authors link that concern to evidence that language models generalize when summarizing research, dropping nuances and qualifiers.

[[speech-and-voice-technologies|Synthesized voices]] surprised reviewers, who found them much easier to listen to than expected and praised natural conversational exchanges. Complaints were specific: occasional mispronunciations of specialized Japanese terms such as *seisatsu*, the word for reflection. The references item drew high medians for both formats, so the weak point was not sourcing. It was the editorial process. Reviewers observed that peer review was never mentioned inside the audio, and both groups scored it lowest.

Clinician-educators saw a light-touch remedy: state the process in the episode description. The authors go further: transparency and [[ai-use-disclosure|disclosure of AI use]] belong in the introduction or accompanying text, with a pointer to the original article. Provenance thus sits outside the audio, visible before a listener decides how much to trust a claim.

## Curation, not autonomy
The authors describe three explicit [[human-in-the-loop-ai|human-in-the-loop]] checkpoints. After script generation, an educator confirms the script reflects the source without fabrication, guarding against [[hallucination-risk|hallucination risk]]. After audio generation, someone reviews for mispronounced terminology and unwarranted overgeneralization. Before distribution, a second specialist reviews pedagogical validity. The tool is framed as an engine requiring curation, not an autonomous creator, which is how the paper treats [[human-ai-collaboration|human–AI collaboration]].

Using the SAMR model, the authors place the method between augmentation and modification: converting a paper to audio substitutes, dialogue and narrative augment, and restructuring explanations as a talk or theme format modifies how teaching expertise is learned. Redefinition would require adding visual outputs such as infographics and slides toward an adaptive multimodal environment. The authors argue the workflow extends beyond medical education, since any field with dense text and time-pressed practitioners poses a similar [[learning-design|learning design]] problem. That remains a claim about transfer, not a finding: only two papers were tested.

## What this means for practice
- **Medical educators.** Verify scripts against the source, listen for terminology errors and overgeneralization, and have a second specialist review before sharing.
- **Faculty developers.** Use short source-grounded audio as a low-cost bridge for clinicians who cannot attend scheduled sessions, and say it supplements the article.
- **Educational technology developers.** Put provenance and review details in the episode description, and fix pronunciation of domain terms; evaluators accepted off-audio disclosure.
- **Researchers.** Treat perceived utility as a hypothesis and test these formats against measured learning and teaching behavior before calling them effective.

## Limitations
- Small convenience sample: six evaluators, recruited through the authors' professional networks; three of the authors also served as content evaluators.
- Ratings capture perceived quality and utility only; no learning outcomes, teaching behavior change, or use in authentic settings were measured.
- Two source articles, one tool version and one language only, so transfer to other topics, languages or generators is untested.
- The rMETRIQ instrument was designed for medical education blogs and adapted for audio without separate validation.
- The authors call the work exploratory feasibility and ask for larger samples and objective outcomes.

## Citation

Yasuhara, H., Kasai, H., Nomura, O., & Shimizu, I. (2026). [*Generative Artificial Intelligence–Driven Audio Learning Materials for Clinician-Educators: An Exploratory Feasibility Study of Radio- and Narrative-Style Podcasts Using NotebookLM*](https://doi.org/10.31662/jmaj.2026-0019). *JMA Journal, 9*(5), 1231–1237. https://doi.org/10.31662/jmaj.2026-0019
