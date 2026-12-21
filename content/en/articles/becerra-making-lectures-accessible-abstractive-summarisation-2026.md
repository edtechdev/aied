---
title: "Making Lectures Accessible: AI-Based Abstractive Summarisation for Video Content"
created: "2026-12-21T05:01:26-05:00"
updated: "2026-12-21T05:01:26-05:00"
published: "2026-07-22"
type: article
authors: ["Helard Becerra", "Muireann Walsh", "Conor Fagan", "Andrew Hines"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-026-10015-6"
source_url: "https://doi.org/10.1007/s10758-026-10015-6"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [mixed-methods-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, instructional designers, educational technology developers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [video-education]
technology: [generative-ai, llm]
ethics: [universal-design-for-learning, accessibility]
sources: ["raw/papers/becerra-making-lectures-accessible-abstractive-summarisation-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [accessibility, educational-nlp, generative-ai, hallucination-risk, human-ai-collaboration, human-in-the-loop-ai, llm, mixed-methods-research, prompt-engineering, speech-and-voice-technologies, universal-design-for-learning, video-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Becerra et al. (2026) ask whether current AI models can produce text-based abstractive summaries as a complementary representation of recorded lectures, extending the multiple means of representation principle of [[universal-design-for-learning]] in service of [[accessibility|accessibility]]. They build a modular [[video-education|lecture video]] pipeline that pairs [[speech-and-voice-technologies|speech recognition]] with [[llm|large language models]], then compare machine and human summaries through a [[mixed-methods-research|mixed-methods]] evaluation involving 25 current and former [[higher-ed|college students]] alongside objective G-Eval scores. Students preferred the machine summaries on readability, usefulness and overall preference, with accuracy closer and slightly favoring human summaries for natural science lectures, while G-Eval detected no significant overall difference across coherence, consistency, fluency and relevance. The authors qualify the result: transcription errors, weaker coherence and relevance for mathematics lectures, and a small student sample mean that teachers should curate outputs. They frame the workflow as [[human-ai-collaboration|human-AI collaboration]], with [[generative-ai|generative AI]] shifting educators from content creation toward content curation.

## Key Findings
1. Current models produced coherent lecture summaries that students judged valuable additions to their learning materials.
2. Students preferred AI-generated summaries over researcher-written ones on readability, usefulness and overall preference.
3. Accuracy was the closest contest, with human summaries rated slightly more accurate for natural science lectures.
4. Objective G-Eval scoring found no significant overall difference between AI and human summaries.
5. Lecture topic shaped judgments, with AI summaries strongly favored for humanities and no clear advantage for mathematics.
6. Speech recognition errors clustered on proper nouns and could propagate into summaries.
7. Clear prompts of several styles performed comparably, and no single prompt was best across materials.

## Designing the summarization pipeline
The pipeline follows a design and development research methodology and separates three stages: audio extraction with FFMPEG, transcription with OpenAI's Whisper, and summary generation with an LLM via DuckDuckGo. Stages were kept modular because they expose error propagation that a single multimodal model masks. Ten English-language YouTube clips of 2 to 8 min, from several disciplines were selected for clear audio, mostly verbal delivery and open availability; the design stage used two.

Transcription quality moved the pipeline most. Word error rate and match error rate began at 15 to 20% and fell to 5 to 10% after punctuation removal and lowercasing. Manual comparison found mostly filler-word disagreements, with garbled Irish place and personal names as the notable exception; most errors preserved meaning. Models asked to repair transcripts located major errors but rarely corrected them reliably, so manual revision was judged sufficient, although [[speech-and-voice-technologies|automatic speech recognition]] remains the stage most likely to degrade a summary.

Models moved administrative asides such as deadlines and exam dates to the end of summaries regardless of transcript position, showing content discernment. Fixed word limits failed, while requests to condense a draft worked better. Simple and elaborate prompts, including role-play and extractive-abstractive variants, performed comparably. Four models were tested, including Claude 3 and Llama 3.1. Because the model summarizes a supplied transcript, [[hallucination-risk|hallucination risk]] was bounded, although [[prompt-engineering|prompt engineering]] controlled length and scope.

## How students and automated metrics judged the summaries
The subjective study ran on the GoListen platform, with seven survey versions covering two lecture clips each and 50 recorded entries from 25 current and former students. Training used a 90 s neuroscience clip before scored responses. Summaries were shown at random without labels, and participants chose between human and AI versions on readability, accuracy, usefulness and overall preference. Majority votes favored AI summaries, but by topic the picture split. Humanities lectures produced the strongest preference for AI summaries, especially on readability and overall preference; mathematics produced no significant difference; natural science produced a narrower gap, with human summaries slightly ahead on accuracy.

The objective evaluation used G-Eval, scoring coherence, consistency and relevance from 1 to 5 and fluency from 1 to 3. Mean scores showed no significant overall difference, though mathematics favored human summaries on coherence and relevance. Exploratory chi-squared tests associated lecture topic with readability (p = 0.011), understanding with readability (p = 0.001), and education level with preference (p = 0.019).

## What the study adds
The quality-of-experience lens supplies the main conceptual contribution. Human factors (age, English first language, degree level), context (lecture topic) and technology factors (speech recognition accuracy, LLM consistency, prompt refinement) map to the framework, with only technology factors actionable. It refines [[human-in-the-loop-ai|human-in-the-loop AI]]: models win on structural readability while domain experts remain necessary for semantic accuracy, shifting the educator's role from content creation to content curation. The contrast between positive preference and null objective scores supports [[educational-nlp|educational natural language processing]] as a drafting aid for expert review.

## What this means for practice
- **Instructors.** Treat generated summaries as drafts and check names, places and technical terms against the lecture before posting.
- **Instructional designers.** Add a named curation step, with a reviewer checking consistency across transcript and final text.
- **Educational technology developers.** Keep transcription and summarization as separate, inspectable stages so staff can edit transcripts and regenerate summaries.
- **Institutions.** Scale study aids by moving educator time from writing summaries to reviewing them, and budget that review time into course workload.
- **Researchers.** Use the quality-of-experience categories to separate controllable technical factors from learner and contextual factors.

## Limitations
- Materials were ten design clips and seven evaluation clips selected for clear audio and minimal visual dependence, so results may not hold for visually dense, noisy or longer lectures.
- The study involved 25 students, mostly native English speakers (88%) and degree holders or candidates (80%), limiting demographic inference; chi-squared results are exploratory.
- The human comparison summaries came from one researcher, so they represent one expert standard rather than the normal variation among instructors.
- Only Claude 3 generated the summaries that students rated, and model behavior and prompting practice change quickly.
- G-Eval is itself an LLM-based judge, so objective scores inherit model biases, and the study measures perceptions rather than learning or comprehension gains.

## Citation

Becerra, H., Walsh, M., Fagan, C., & Hines, A. (2026). [Making Lectures Accessible: AI-Based Abstractive Summarisation for Video Content](https://doi.org/10.1007/s10758-026-10015-6). Technology, Knowledge and Learning.
