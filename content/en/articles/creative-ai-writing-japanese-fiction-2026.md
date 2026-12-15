---
title: "How Creative Is AI Writing? Generative and Collaborative AI in Japanese Fiction"
source_url: "https://doi.org/10.1177/09732586261463934"
created: "2026-12-11T14:41:53-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/creative-ai-writing-japanese-fiction-2026.md']
confidence: medium
contributors: [editor]
evidence_context: educational
discipline: [writing education]
methods: [quantitative-research]
research_method: [experiment]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Asano and Bastos (2026) asked 58 Japanese readers with literary backgrounds to rank four endings for each of 25 short stories: the author's own, an unprompted [[generative-ai|generative AI]] continuation, one written under a detailed prompt, and one the model drafted and the original author edited. [[human-ai-collaboration|Collaboration]] drew the highest quality rank and the lowest originality rank, a split the authors treat as their central contribution. Human writing drew both the strongest praise and the harshest rejection. On their reading, the technology's main effect is to narrow the range of responses rather than to raise the ceiling. Readers could not reliably identify machine text, and the one contrast that held up statistically was collaboration against unprompted generation. The sample is small, and the originality claim rests on focus-group comments rather than on a measured rating of the endings. Aversion is not fixed to machine involvement; it responds to visible markers that editing can remove.

## Key Findings

1. **Collaboration ranked highest on quality and lowest on originality.** Readers found the edited endings polished, coherent and safe, and said they lacked the distinctiveness of the human endings.
2. **Only collaboration versus unprompted generation separated reliably.** The other three rankings sat close enough that a repeat study could easily reorder them. The gap was too small to trust.
3. **Human endings drew the strongest praise and the strongest dislike.** Collaborative endings rarely delighted or repelled anyone, a tightness the authors describe as consistency of a narrow kind.
4. **Prompt detail helped without closing the gap.** Detailed prompts raised the average and narrowed the spread, but generated endings still broke transitions and drifted from the setup.
5. **Readers struggled to identify AI text.** Focus groups put accuracy near chance, with dialogue-heavy light novels the hardest passages to judge even for literary specialists.
6. **Editing removed the cues readers disliked.** When the original author revised machine output, readers no longer treated it as AI text and ranked it highly.

## How the endings were judged

Twenty-five stories, each with an opening of 300 to 500 Japanese syllables taken from contemporary fiction, supplied four endings. Version A was the author's own; B was ChatGPT-4 given the opening with no further instruction; C added persona, audience and genre; D was model output that the original author selected, edited or rewrote. Fifty-eight readers with degrees in Japanese literature or [[creative-writing|creative writing]], or publishing experience, ranked all four endings for each story in randomized order over a sitting of one to two and a half hours. Ranks were scored 10, 7, 4 and 1 and summed, then compared with [[quantitative-research|mixed-effects models]]. Two focus groups discussed the criteria behind the rankings.

## Polish without distinction

The mean ordering is weak evidence: the four conditions sat within about fourteen points of each other, and only the collaboration-versus-unprompted contrast cleared the noise. What separated them was distribution, not center. Human endings produced both the strongest enthusiasm and the strongest dislike. Collaborative endings produced neither extreme: acceptable to nearly everyone, compelling to almost no one. The authors call this a reduction of variance; a less generous reading is that editing sands the prose toward the middle of what the model has seen. Quality and originality came apart in the same way. Collaboration ranked most polished and least original, though originality was reported from focus-group comments rather than measured with a rating.

The focus groups also supplied cues readers used to spot machine text: broken transitions, unexplained shifts of scene, dialogue that states its own emotion, and a generic cheerfulness. Telling human from machine prose was unreliable overall, near chance in one group and about half in the other, and light novels and dialogue-heavy passages were hardest. The authors' account of aversion fits this: Version D contained machine text and ranked highest because the author had rewritten dialogue and removed the verbal tics.

## What the ranking suggests for writing classrooms

[[writing-education|Writing instruction]] already treats revision as the place where writing is learned, and the study locates the measurable gain in the editorial layer rather than in generation. That matters for [[assessment|assessment]]: a [[rubrics|rubric]] built on coherence rewards what generated prose supplies cheaply and can rank the safest submission highest while missing what a distinctive human text was doing. For [[ai-literacy|AI literacy]], the focus groups give a usable inventory of cues to teach as reading skills.

## What this means for practice

- **Instructors.** Collect the model output alongside the student's revision and grade the editorial decisions, because that layer produced the measured advantage.
- **Instructional designers.** Score distinction separately from coherence, or a rubric will rank the safest submission highest and call it the best.
- **Instructors.** Teach the [[ai-detection|detection cues]] as reading skills: broken transitions, unexplained scene shifts, dialogue that states its own emotion, and generic cheerfulness.
- **Policymakers.** Treat authorship and editing, not just text origin, as the issue in [[educational-policy-ai|detection policy]]. Readers reacted to visible markers, and editing removes them.
- **Researchers.** Report the spread of scores as well as the average. Here the mean ordering overstated a difference the model could not support.

## Limitations

- The readers were a small group recruited for literary expertise, not sampled to represent ordinary readers, and they ranked in one long sitting.
- Each judgment rested on a short opening, so the task measures craft at the sentence and scene level, not pacing across a chapter or an ending that pays off an earlier motif.
- Some human endings came from early in their source narratives and may have read as incoherent out of context, a confound working against the human condition.
- A member of the research team wrote some stories and edited the collaborative condition, so the hand that produced it also helped set the standard it was judged against.
- The model is identified only as ChatGPT-4, with no build date or generation logs, and originality was asserted in the discussion rather than measured.
- The reported numbers do not fully reconcile across text and tables, and the stories are described both as written for this research and as drawn from published novels.

## Citation

Asano, Y., & Bastos, M. (2026). [*How Creative Is AI Writing? Generative and Collaborative AI in Japanese Fiction*](https://doi.org/10.1177/09732586261463934). Journal of Creative Communications, 1–18.
