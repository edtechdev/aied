---
title: "Gemini Notebook"
created: "2026-09-22T02:55:00-04:00"
updated: "2026-12-16T14:34:11-05:00"
type: resource
summary: "Google's source-grounded notebook assistant (NotebookLM until July 2026): upload a set of documents and ask questions, generate study aids, and produce audio, video and slide outputs grounded in those sources."
url: https://notebook.google/
author: "Google Labs"
author_url: https://notebook.google/
resource_type: [custom app builder, application]
access: [free with account, freemium]
last_verified: "2026-09-22"
technology: [generative-ai, rag, llm, multimodal]
foundations: [ai-literacy]
pedagogy: [self-directed-learning, retrieval-spacing-interleaving, video-education]
audience: [learners, instructors, researchers]
level: [secondary, higher ed]
confidence: high
contributors: [editor]
reviewed_by: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-22"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
verified: [links]
connected_concepts: [rag, ai-literacy, self-directed-learning, retrieval-spacing-interleaving, generative-ai, multimodal, video-education, hallucination-risk]
---

**Gemini Notebook** is Google Labs' [[rag|retrieval-augmented]] study and research assistant, known as NotebookLM until the July 2026 rename. A notebook is a set of sources the reader chooses — PDFs, documents, slides, websites, pasted text, or the transcripts of YouTube videos — and every answer the assistant gives is drawn from that material with citations back to it. Where a general-purpose [[conversational-ai|chat assistant]] answers from its training data, Gemini Notebook answers from the reader's own shelf of documents, and that constraint is the product.

## What you can do with it

Ask questions across the whole source set, summarize long documents, and follow citations to check an answer against the passage it came from. Beyond chat, Notebook produces study and presentation artifacts: Audio Overviews, a podcast-style conversation between two synthetic hosts that can be interrupted with questions; [[video-education|Video Overviews]], including short vertical versions added in 2026; [[visualization|Mind Maps]], Reports, [[retrieval-spacing-interleaving|Flashcards]], Quizzes, Data Tables, Infographics and Slide Decks. A July 2026 update gave each notebook a secure cloud computer for running code, which extended the tool from summarizing sources toward analyzing them.

## Who it is for

[[self-directed-learning|Self-directed learners]] revising from their own course materials, instructors assembling readings into a questionable digest, and researchers working through a literature set. The free tier is open to anyone with a personal Google account and is where the audience for classroom use sits; higher limits, longer sources and sharing come with the paid Workspace and Google One AI tiers.

## Notes and caveats

Google states that personal-account content is not used to train its models unless the user submits feedback, that Workspace uploads, queries and responses are not used for training even when feedback is given, and that [[privacy|data is not shared with third parties]]; deleted notebooks, however, cannot be recovered. The capability claims above are the vendor's own, and a district or institution should confirm them against its data processing agreement rather than a product page. Coverage in 2026 also described a lawsuit over the voice used in generated podcasts, which Google denied, a reminder that audio outputs raise [[legal-issues-and-risks|likeness questions]] separate from the source-grounding safeguards. Treat generated flashcards, quizzes and summaries as drafts to check against sources, and note that the free tier's limits change without notice.
