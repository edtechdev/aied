---
title: "MAESTRO: Multilingual AI-driven Educational System for Training and Online Learning"
created: "2026-12-31T07:00:00-05:00"
updated: "2026-12-31T07:00:00-05:00"
published: "2027-01-01"
type: article
authors: ["Yijun Zhao", "Fernando Martinez", "Joseph Margolis", "Ankit Sanjyal", "Mintesnot Kassa", "Aaron Tame", "JR Goldberg", "Sarthak Pokhrel", "Gary M. Weiss"]
venue: "Proceedings of the 60th Hawaii International Conference on System Sciences"
source_url: "https://hdl.handle.net/10125/114325"
sources: ["raw/papers/zhao-maestro-multilingual-ai-education-2027.md"]
evidence_context: educational
page_kind: [design case, evaluation]
research_method: [survey]
methods: [mixed-methods-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, educational technology developers, administrators]
foundations: []
pedagogy: []
technology: [generative-ai, llm, conversational-ai, speech-and-voice-technologies]
assessment: []
institutions: []
ethics: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-31"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Zhao et al. (2027) present MAESTRO, an integrated multilingual [[generative-ai|generative AI]] platform that turns existing slide decks or lesson outlines into narrated lecture videos using [[llm|LLMs]], [[speech-and-voice-technologies|speech synthesis]], and voice cloning. Instructors use an authoring workspace, while students watch the generated lectures and ask questions through a safeguarded [[conversational-ai|retrieval-augmented chatbot]]. MAESTRO was deployed across three data mining classes at Fordham University, and 109 survey responses were collected from 86 students. Students rated the generated lectures positively on quality and usefulness, especially for revisiting material, but were hesitant about replacing live instruction entirely.

## Key Findings

1. **MAESTRO combines two lecture-generation pipelines.** The Image-to-Video pipeline converts existing slides into narrated videos, while the Text-to-Video pipeline turns lesson outlines into animated lectures.
2. **The platform has separate instructor and student modes.** Instructors generate and revise videos; students browse lectures and use a retrieval-augmented chatbot grounded in the lecture scripts.
3. **Students rated quality positively but noticed artifacts.** None of the five quality statements drew more than 10% negative responses, although some students noted mispronunciations and problems with equations and LaTeX.
4. **Students valued the lectures for review.** Over 53% strongly agreed and another 39% agreed that the videos were useful for revisiting material for exams or assignments; over 90% agreed that they covered key concepts.
5. **Students did not endorse full replacement of live teaching.** About 84% agreed that the videos were valuable supplements to in-person instruction, and about 54% saw them as a possible substitute when an instructor was absent.

## System design and evaluation

The authors developed MAESTRO at Fordham University as an integrated platform for creating and delivering instructional content. The instructor workspace supports two content pipelines: Image-to-Video, which uses slide images and script generation, and Text-to-Video, which builds animated lessons from a text outline. Both use [[generative-ai|generative AI]] and [[speech-and-voice-technologies|text-to-speech]]; instructors can choose an AI-generated voice or a cloned version of their own voice.

The student workspace includes video playback and a retrieval-augmented chatbot. Generated slide scripts are embedded in a vector space and stored in a local FAISS database, so student questions retrieve relevant script passages. The design gives instructors separate control over content generation and chatbot guardrails.

The evaluation covered KNN classification and K-means clustering lectures deployed in three Data Mining classes. The authors collected 109 survey responses from 86 students and analyzed video quality, perceived usefulness, and views on replacing live instruction. They also report qualitative observations of eight lecture videos across both pipelines and four audio conditions, and multilingual outputs in Spanish, Mandarin, Hindi, and Italian assessed by the team.

## What this means for practice

- **Instructors.** Use generated lectures as review and continuity material, not as a wholesale replacement for live teaching; students valued rewatching but questioned the system's ability to notice confusion.
- **Instructional designers.** Plan for human review of scripts and visuals, especially equations and technical terms, where generated audio may fail to represent source content accurately.
- **Institutions.** Treat [[higher-ed|higher education]] uses of [[llm|LLM]] lecture generation as a supplement that needs accessibility, quality, and disclosure checks before scaling.

## Limitations

The evaluation relies on student self-reports from one institution and three courses, not on learning outcomes or a controlled comparison. Voice cloning was introduced after the survey and was not included in student feedback. The authors report occasional pronunciation errors and note that one pipeline was not yet fully integrated into the graphical interface. Students' positive perceptions do not show that AI-generated lectures improve achievement.

## Citation

Zhao, Y., Martinez, F., Margolis, J., Sanjyal, A., Kassa, M., Tame, A., Goldberg, J., Pokhrel, S., & Weiss, G. M. (2027). [*MAESTRO: Multilingual AI-driven Educational System for Training and Online Learning*](https://hdl.handle.net/10125/114325). In *Proceedings of the 60th Hawaii International Conference on System Sciences*.
