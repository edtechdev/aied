---
title: "Where Does AI Fit? Integrating Generative AI into Academic Work"
created: "2026-12-15T09:33:29-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
published: "2026-12-12"
authors: ["Xu, Z."]
venue: "arXiv preprint (cs.HC)"
source_url: "https://arxiv.org/abs/2612.20210"
sources: ['raw/papers/xu-genai-academic-work-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [interviews]
audience: [researchers, librarians, instructors, administrators]
level: [higher ed, graduate]
discipline: [library and information science]
technology: [generative-ai, llm, conversational-ai]
pedagogy: [self-regulated-learning]
assessment: [assessment, academic-integrity]
methods: [qualitative-research]
foundations: [human-ai-collaboration, critical-thinking, ai-literacy]
ethics: [privacy]
institutions: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
---

> **Synthesis:** Xu (2026) interviewed 17 faculty members, [[graduate-education|graduate students]], academic staff and [[librarians|librarians]] at North American [[higher-ed|universities]] about how they fit [[generative-ai|generative AI]] into everyday academic work. Participants treated AI as one source among several, moving between it and scholarly databases, search engines, reference managers and colleagues; the tool proposed candidates and the person chose among them. They took checking seriously — one participant asked ChatGPT for ten references and could locate only two — but verification was uneven because time was short and judging unfamiliar material required expertise they did not yet have. Participants also set boundaries, declining AI where it added little, cost more to repair than it saved, blurred their own voice, or raised concerns about [[privacy|data use]] and provider concentration. The contribution is a selective, effort-sensitive account of AI use, and its design proposals target the gap between trusting an output and doing the work to check it.

## Key Findings

1. **AI was one source among several, not a replacement.** Participants moved between chatbots, databases, search engines, reference managers and colleagues, starting from the problem and then choosing which tool fit.
2. **AI mainly generated candidates that people then filtered.** It produced search terms, titles, outlines, ideas and summaries; participants selected, corrected and combined these before anything entered their own work.
3. **Checking references exposed invented sources.** One participant asked for ten scholarly references and found only two in her institution's databases; another learned that a plausible citation named a real author but a nonexistent article.
4. **Verification often stopped short in practice.** Participants said they did not always follow up because of time limits, and checking unfamiliar topics required domain knowledge they did not yet possess.
5. **The same person used AI for some tasks and refused it for others.** After fabricated references, one participant dropped AI for literature review but kept it for coding; others declined it for writing to protect their own voice.
6. **Reservations about data and providers shaped boundaries.** Participants worried that uploaded papers might train future models, preferred tools grounded in their own documents, and questioned the concentration of power among a few providers.
7. **The design prescription is control, provenance and reversible edits.** The paper proposes letting users specify what kind of help they want, labeling where each claim came from, and showing item-by-item changes that can be rejected or undone.

## What the study did

Xu conducted 17 semi-structured interviews between June and August 2025 with people engaged in academic work at universities across North America: professors, graduate students, academic consultants and librarians, drawn from software engineering, the humanities, geography, business, literature, [[libraries|library and information science]], and other fields. Participants were recruited through professional networks, conferences and direct email, and all had prior experience with generative AI tools such as ChatGPT. Interviews covered participants' information needs, their use of traditional resources such as Google Scholar and commercial databases, the tasks where they applied AI, and their views on agency, academic integrity and trust. Analysis followed a three-round codebook thematic approach, beginning with two coders independently coding five transcripts before refining the codebook across the remaining interviews.

## How AI fitted into existing academic work

The interviews identified four clusters of use. The first was information discovery and comprehension: generating research topics, formulating database queries, summarizing papers and finding conceptual connections across the literature. The second was academic writing: titles, outlines, rewriting and tone adjustment, translation, and summarizing sources in other languages. The third was programming and technical support, including custom code, updating legacy applications and help with data analysis and visualization. The fourth was teaching preparation and academic support: syllabi, assignment design, learning objectives drawn from uploaded documents, turning slide decks into podcasts, and drafting recommendation letters.

Participants described a problem-led sequence rather than tool-led search. They started with the question and intention, then selected the tool, and often used Google or professional association databases before turning to AI when stuck. One librarian described combining Scopus searches, Elicit and Zotero into a single workflow; others returned to peers when AI could not meet their needs. Participants valued faster brainstorming — two estimated that an activity taking an hour could now yield useful ideas in about five minutes — and the availability of a patient sounding board that did not require scheduling a meeting. In this arrangement AI acts as an information intermediary: it produces preliminary material, and the person retains the decisions about what to keep. That division of labor is the paper's account of [[human-ai-collaboration|human-AI collaboration]], with the human setting the terms of the contribution rather than accepting it wholesale.

## Checking, its limits, and the boundaries people set

Checking took several forms. Participants looked up cited sources in institutional databases or Google Scholar, tested whether links resolved, and asked whether a real paper actually supported the claim the AI attached to it. The paper distinguishes three separate tasks: locating a cited paper, verifying its connection to a specific claim, and judging whether its evidence is sufficient. A participant who asked ChatGPT for ten references and found only two describes the first failure mode; a participant who questioned whether the AI could capture tone and regional meaning in interview data describes the second. Even so, checking was not routine: one participant conceded that they do not always follow up because "there are only so many hours in the day," and another noted that scholars cannot rely solely on personal expertise to judge accuracy outside their field. When AI output conflicted with professional knowledge, one participant trusted her own judgment; another leaned toward the AI because it was easier to understand and surfaced viewpoints he had overlooked. Deciding when to use the tool and how much to check is itself [[self-regulated-learning|self-regulation]] of one's own research practice.

Boundaries were selective rather than blanket rejection. One participant stopped using AI for literature review after discovering fabricated references but continued using it for programming; another judged AI unnecessary for qualitative coding and for writing that already grew from her own teaching experience. Some weighed the repair cost against the benefit: after receiving nonexistent subject headings for a search strategy, one asked, "Is this worth my time or not?" Others protected authorship and voice, saying "I want the work to be my own" or objecting when revisions made their text sound like "some random person that is not me." Two participants worried that outsourcing the whole task would leave them with nothing learned and a weakened ability to defend their views. Concerns about [[academic-integrity|academic integrity]] and ownership sat alongside practical worries about whether uploaded PDFs would be retained for model training, and about consolidation of power among a few AI providers. One participant preferred a tool that answered only from her own documents because wider internet material could "cloud my judgment."

## What this means for practice

- **Instructors.** Teach checking as a sequence, not a single act: require students to locate a cited source, confirm that it supports the specific claim, and state whether the evidence is sufficient. Model what to do when they cannot tell.
- **Librarians.** Treat AI as part of the research workflow alongside databases and reference managers. Advise patrons to start from the question, keep a trail of sources consulted, and escalate unfamiliar claims to a specialist.
- **Researchers.** Budget time for verification and record which AI-generated material was checked and which was not. Where the checking cannot be completed, label the claim as unresolved rather than letting it pass into a draft.
- **Administrators.** Ask vendors for provenance labels, in-flow source links and clear data-use terms before adopting academic AI tools, and support staff whose verification load rises with adoption.
- **Educational technology developers.** Give users explicit controls over how much help they receive, show where each statement came from, and make edits visible and reversible so authorship stays with the user.

## Limitations

- The study rests on 17 interviews, with few participants in each role or discipline group, so the patterns illustrate experiences rather than support comparisons between groups.
- All participants worked at North American institutions, and their accounts reflect those institutions' resource access and systems; academic work elsewhere may differ.
- Eligibility required prior experience with generative AI, excluding people who had never used these tools and those who avoid them deliberately.
- Accounts are retrospective self-reports; the study did not observe verification or AI use in practice, and stated practices may be more thorough than actual behavior.
- Perceived time savings are participant estimates rather than measured outcomes, and the sample draws heavily on library and information science and graduate students.

## Citation

Xu, Z. (2026). [*Where Does AI Fit? Integrating Generative AI into Academic Work*](https://arxiv.org/abs/2612.20210). arXiv preprint (cs.HC).
