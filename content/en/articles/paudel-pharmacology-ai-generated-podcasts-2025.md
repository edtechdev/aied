---
title: "AI-Generated Podcasts as a Supplemental Pharmacology Learning Tool: A Feasibility Study in Undergraduate Medical Education"
created: "2026-12-25T13:19:19-05:00"
updated: "2026-12-25T14:05:30-05:00"
published: "2025-10-02"
type: article
authors: ["Keshab Raj Paudel"]
venue: "Medical Science Educator"
doi: "10.1007/s40670-025-02521-6"
source_url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12960974/"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [mixed-methods-research, quantitative-research]
discipline: [medical education]
level: [graduate, higher ed]
audience: [faculty developers, instructors, medical educators, researchers]
foundations: [learning-design, teacher-role]
pedagogy: [active-learning, cognitive-load-theory, self-directed-learning, student-engagement, student-experience]
technology: [generative-ai, llm, speech-and-voice-technologies]
ethics: [ai-use-disclosure]
sources: ["raw/papers/paudel-pharmacology-ai-generated-podcasts-2025.md"]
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
> **Synthesis:** Paudel (2025) reports a retrospective, single-site feasibility study of [[generative-ai|AI-generated]] pharmacology podcasts at a US osteopathic [[medical-education|medical school]]. Lecture slides from four organ-system courses became ten conversational episodes built with NotebookLM, edited in Riverside.fm, and posted beside slides and textbook links on the learning management system for first- and second-year students. The study tracks download counts and comments from routine course evaluations; no learning outcome was measured. [[audio-and-podcasts|Podcast]] downloads ranged from 6–25% across topics, far below the share that opened lecture slides. Students described the episodes as portable, clear and useful for repeating material during commutes and daily tasks. Paudel treats the deployment as early evidence of feasibility and [[student-engagement|student engagement]], not of learning, and frames podcast production as a [[learning-design|learning design]] decision that keeps faculty review in the loop.

## Key Findings
1. **Production proved feasible with existing tools.** One instructor generated episodes from lecture-slide PDFs and edited the scripts and audio before release.
2. **Podcast uptake lagged lecture slides by a wide margin.** Even the most-downloaded episode reached only 25% of its class.
3. **Practice questions coincided with slightly more use.** Episodes carrying embedded questions averaged a 13.1% download rate, a small edge over episodes without them.
4. **In-person lecture pairings showed a modest lift.** Episodes attached to in-person lectures averaged a higher download rate than those paired with pre-recorded lectures.
5. **A few topics attracted disproportionate interest.** Gastrointestinal autonomic regulation, toxicology and Parkinson disease drew the most downloads; spasticity and opioid abuse drew the least.
6. **Students valued portability and reinforcement.** Evaluation comments praised listening during driving and daily tasks, and using episodes as a quick summary after study.
7. **The author stops at feasibility and reception.** Academic performance, retention and long-term comprehension were not measured, so the paper supports claims about uptake and perception only.

## From lecture slides to a two-host episode
The study ran from January to May 2025 at one US osteopathic medical school, in four organ-system courses across the first and second years. Lecture slides were exported as PDFs and uploaded to NotebookLM, which generated a conversation between a faculty expert and a student host. Producing that exchange required [[speech-and-voice-technologies|speech and voice technologies]] to turn scripts into audio. Prompting asked the tool to name the instructor, emphasize highlighted slide content, and add practice questions with explanations. Each script was then checked for accuracy and shortened in Riverside.fm, a step the author calls necessary because unchecked [[llm|LLM]] output can carry inaccuracies or omit clinical nuance. Episodes ran 11–30 minutes, averaged 18.1 minutes, and were posted to the Leo LMS beside lecture slides and textbook links as "AI audio podcast" files.

## What the download numbers show
Podcast downloads stayed far below those for lecture slides. Slide access ranged from 50% to 97% of enrolled students, while podcast downloads ranged from 5.7% to 25.2% and averaged about 12%, with recommended textbook links trailing at 1–9%. The most-downloaded episode drew 75 downloads in a class of 175. Toxicology and Parkinson disease episodes also did well, while episodes on spasticity and opioid abuse sat at the bottom. Episodes carrying practice questions averaged 13.1% downloads against 11.4% without, and those paired with in-person lectures averaged 14.1% against 11.3% for pre-recorded lectures. Paudel reads these gaps as suggestive; topic, timing and lecture format moved together, and no control group was used.

## What students said, and what it can support
Comments from routine course evaluations were uniformly positive. Students called the episodes a helpful pairing with lectures, a convenient way to repeat material during daily tasks or while driving, and a quick summary after study. Those remarks point to a [[student-experience|student experience]] benefit rather than a measured achievement gain. Paudel connects them to [[self-directed-learning|self-directed learning]] and self-determination theory, arguing that autonomy and flexible timing suit the study habits of adult learners. He invokes [[cognitive-load-theory|cognitive load theory]] and Mayer's multimedia principles, suggesting short audio segments let students process dense material in manageable pieces. Practice questions are framed through [[active-learning|active learning]] and the generation effect, where retrieval strengthens encoding. None of these mechanisms was tested; they frame the comments and downloads.

## Oversight, integrity and the faculty role
Paudel argues the workflow's main appeal is scale: once a template exists, episodes can be regenerated and retargeted for new topics or courses where teaching loads limit multimedia production. That efficiency shifts the [[teacher-role|teacher role]] toward editorial oversight: reviewing scripts, correcting inaccuracies, and deciding which clinical nuance must survive. The paper raises [[academic-integrity|academic integrity]] as an open question for AI-generated materials. It also asks programs to be transparent about authorship and editorial control, where [[ai-use-disclosure|disclosure of AI use]] becomes a practical policy rather than a footnote. The author cautions that episodes supplement rather than replace in-person teaching, and heavy AI reliance may erode critical thinking and peer interaction. He calls for faculty training in digital pedagogy, not just in the tools.

## What this means for practice
- **Instructors.** Treat AI-generated episodes as a review and first-pass resource, not a replacement for lecture or assessment.
- **Medical educators.** Review every script for drug names, mechanisms and clinical caveats before release, since the platform will not flag its own errors.
- **Faculty developers.** Train faculty in the editorial and disclosure practices this workflow requires, not only in the prompting.
- **Researchers.** Design controlled comparisons with pre- and post-tests and listening analytics before claiming learning effects.

## Limitations
- Single US osteopathic medical school, one instructor's courses and ten topics, with no comparison group.
- Download counts do not show who listened, for how long, or whether the same students returned.
- Feedback came from routine course evaluations, not validated qualitative analysis or interviews.
- No learning outcome was measured, so claims about knowledge, exam performance or retention are unsupported.
- Delivery mode varied across topics, so in-person and pre-recorded comparisons are confounded.
- One semester only, January to May 2025, with no follow-up on sustained use.

## Citation

Paudel, K. R. (2025). [*AI-Generated Podcasts as a Supplemental Pharmacology Learning Tool: A Feasibility Study in Undergraduate Medical Education*](https://doi.org/10.1007/s40670-025-02521-6). *Medical Science Educator, 35*(6), 2735–2741. https://doi.org/10.1007/s40670-025-02521-6
