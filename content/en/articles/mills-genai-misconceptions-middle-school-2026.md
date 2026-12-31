---
title: "Misconceptions of generative AI: Busting the myths in middle school"
created: "2026-12-02T12:30:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
published: "2026-12-01"
authors: ["Kathy A. Mills", "Renee Morrison"]
venue: "Journal of Research on Technology in Education"
doi: "10.1080/15391523.2026.2761387"
foundations: [ai-literacy, misconceptions, information-and-media-literacy]
pedagogy: [metaphors-and-analogies]
technology: [generative-ai, llm]
methods: [qualitative-research]
level: [middle school, primary education]
audience: [instructors, curriculum designers]
page_kind: [evaluation]
research_method: [interviews, thematic analysis]
sources: ["raw/papers/mills-genai-misconceptions-middle-school-2026.md"]
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Mills and Morrison talked with early adolescents about [[generative-ai|generative AI]] in two audio-recorded focus groups of four and six students, aged 11–13 and in Years 7 and 8 at one independent school in Australia, each session running about an hour. Reflexive thematic analysis plus Faircloughian [[discourse-analysis|critical discourse analysis]] of the transcripts yielded four themes: overestimating what GenAI can do, misunderstanding how it works, technophobic fear of it, and [[anthropomorphism|anthropomorphizing]] it. The paper reports what students said, not what they know: with one school, volunteer participants, no pre-instruction baseline, no observation of actual use and no learning task, it cannot establish how widespread these beliefs are, where they came from, or whether instruction displaces them.

## Key Findings

1. **The evidence base is ten students in one school.** Two focus groups of four and six participants, drawn from Years 7 and 8 (ages 11–13) at a single Australian independent school, discussed eight open-ended prompts for about an hour each with two researchers and a familiar [[teacher-role|teacher]] present.
2. **Four themes organized everything the students said.** The authors group the discourse as overestimating GenAI's abilities, misunderstanding GenAI's functionality, technophobia, and anthropomorphizing GenAI — and argue each was carried by recurring linguistic habits rather than isolated slips.
3. **Most students described a limitless vault rather than a next-word predictor.** "AI is all the answers humans know packed into one vault," one said; another that "it can help you answer stuff that a normal, average human probably can't." The paper notes that no participant showed awareness that [[conversational-ai|chatbots]] predict text, and that universal quantifiers ("all," "everything") did the work of certainty.
4. **Several described a search engine that vets sources for them.** Students said AI is "just scanning the web… to find the most trusting source," "just a website… coded to search everything and summarise the best answer," and that "it'll look for more useful and reliable sources" — a belief the authors treat as the most consequential, because it converts an unreliable generator into an apparent authority.
5. **Almost no one named the failure modes the paper asked about directly.** Asked about limits, one student raised faked images and video that "can defame people" and one mentioned AI being "buggy" at programming; no student mentioned [[hallucination-risk|hallucination]], bias or discrimination, or opacity about training data.
6. **The same students underestimated AI in other ways.** "AI can only be as smart as us," one said; another that "it can't learn because they need us to learn." Another held that "if you don't want an AI to do something, then don't let it do something," and one proposed stopping a rogue system by putting water on it — a solution lifted from *The Mitchells vs. the Machines*.
7. **Technophobic language was frequent and quantified.** Across the groups there were 12 references to "the world," eight of them phobic in stance, and 12 uses of "take over" or "taking over" — including "the world's just pretty much doomed. An apocalypse."
8. **Anthropomorphism ran through the vocabulary.** GenAI was "basically a person… a very friendly person… just a normal person," and students gave it speech ("it could say, 'Sorry, I don't understand'"), which the authors read as granting it conversational agency rather than describing machine output.

## Why a student's model of the machine matters

The paper's premise, borrowed from Bearman and colleagues, is that a response to AI "depends not only on what AI is, but also on what it is understood to be." That is not a philosophical nicety. A student who thinks the chatbot retrieves and filters the web has no reason to check its output, because the imagined mechanism already supplies the verification. A student who thinks AI is a bounded program sitting in a box has no reason to think about data, networks, or scale, and may simultaneously fear a takeover and believe a bucket of water would end it. The authors' critical-discourse framing adds a political claim: misconceptions are not innocent gaps but "common sense" that shifts authority away from users and toward the companies selling the tools. Their practical worry is dependence — students who cannot evaluate what they cannot describe will keep using it. For teaching, the implication is that [[misconceptions|misconceptions]] are not noise around the [[curriculum-design|curriculum]] but the [[prior-knowledge|prior knowledge]] the curriculum lands on, and that [[ai-literacy|AI literacy]] has to start from the model students already hold.

## What the students actually believed

Reported as their own accounts, the beliefs cluster tightly. GenAI knows everything humans have discovered, holds it in one place, and answers on demand; it also searches, indexes, and picks the "most trusting" source, which makes it better than a "normal, average human." It blocks the obviously forbidden — drugs, adult content — through keywords, though a few students were unsettled by what slipped "past the border." It cannot exceed its programmers ("they are just programmed to know what we know"), it is "stuck in a computer," and it will become dangerous only "if we give them the power to go through the internet." It may also, eventually, take over the world, which is why one student would not tell young children about ChatGPT, and why another proposed building AI "off us" so it would respect humans. The contradictions are the interesting part: omniscient yet helpless, offline yet world-ending, morally policed yet leaking. None of this is treated by the authors as stupidity; they read it as the sediment of product naming, chat interfaces, and science fiction.

## Which myths teaching can correct and which it reinforces

Some misconceptions are tractable with explanation. The vault model and the search-engine model both yield to a concrete account of next-token prediction and training data, and the "it can't learn" claim yields to the observation that the same prompt produces different output and that systems are updated. Hallucination is especially teachable, because it can be demonstrated rather than asserted — and its absence from these transcripts, despite a direct question, suggests it is simply not part of the ambient story students have absorbed. Others are harder. The anthropomorphic frame is reinforced by the products themselves: students noticed that companies name chatbots, and one speculated that the naming is meant to "make it seem like you're not chatting to a straight up robot." Technophobia is reinforced by film and news, and the authors point out that AI literacy was not a priority for the Australian policymakers they cite, who favored risk mitigation and teacher [[educational-development|professional development]] instead. The risk in a correction is substitution: telling students "AI makes things up" without a mechanism can install a new myth, of a basically sound search engine with occasional glitches. [[metaphors-and-analogies|Metaphors]] help here, but they need to be examined, not installed.

## What this means for practice

- **Teachers.** Elicit the model before teaching the mechanism: ask "what is AI, and what can it not do?", collect the answers, and use the four themes here as a diagnostic checklist for what will surface. Then teach hallucination as a property of the method rather than a bug, by showing a confident wrong answer and explaining next-word prediction; that demonstration attacks the "most trusting source" belief more effectively than a warning.
- **Curriculum designers.** Build the offline/online contradiction into the unit. Students who think AI is contained in a box and also fear a networked takeover need that inconsistency named out loud, not smoothed over.
- **Teachers.** Audit their own language. Calling the tool a "helper" who "knows" things reproduces the anthropomorphism the students already display; naming it a system that generates text is a small, repeatable correction.
- **Instructors.** Treat science fiction and product marketing as texts to analyze. The student who proposed water as a defense had taken a film literally; that is a media-literacy opening, not a discipline problem.
- **School leaders.** Do not assume a digital-native label implies conceptual understanding. The students here used GenAI and still described it as an all-knowing vault; [[trust-calibration|calibration]] has to be taught.

## Limitations

- **One school, ten volunteers.** Purposive sampling at a single Australian independent school with teacher-nominated participants means the themes describe this group, not adolescents generally.
- **[[self-report-measures|Self-report]] only.** The data are what students said in focus groups, with no observation of their actual use, so the link between stated beliefs and practice is untested.
- **No baseline or comparison.** There was no pre-instruction measure and no contrast group, so the study cannot show whether these beliefs are pre-existing, school-shaped, or changeable.
- **No frequency claims.** The paper reports recurring discursive patterns rather than prevalence; the counts it does give (12 references to "the world," eight phobic, 12 uses of "take over") are tallies of talk, not of students.
- **Analysis is interpretive.** Consensus coding by two researchers with no inter-rater reliability, plus critical discourse analysis, means the themes are an argued reading rather than a reproducible coding scheme.
- **Focus groups are social occasions.** Peer dynamics in a group of four or six can amplify dramatic framings, and the authors do not analyze how much of the hyperbole was performance for the room.

## Citation

Mills, K. A., & Morrison, R. (2026). [*Misconceptions of generative AI: Busting the myths in middle school*](https://doi.org/10.1080/15391523.2026.2761387). Journal of Research on Technology in Education. https://doi.org/10.1080/15391523.2026.2761387
