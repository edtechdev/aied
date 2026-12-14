---
title: "How Creative Is AI Writing? Generative and Collaborative AI in Japanese Fiction"
source_url: "https://doi.org/10.1177/09732586261463934"
created: "2026-12-11T14:41:53-05:00"
updated: "2026-12-14T18:05:00-05:00"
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

---

> **Synthesis:** Asano and Bastos asked fifty-eight Japanese readers with creative writing backgrounds to rank four endings of each of twenty-five short stories: the author's own, a zero-shot [[generative-ai|generative AI]] continuation, one written under a detailed prompt, and one produced jointly by the model and the original author. Collaboration drew the highest average quality ranking and the lowest originality ranking, a split the authors treat as their central contribution. Human writing drew both the strongest praise and the harshest rejection. On their reading, the technology's main effect is to narrow the range of responses rather than to raise the ceiling.

## Key Findings

1. **Collaboration ranked first, by a margin that mostly did not hold.** Human–AI endings averaged 145.0 points against an expected 137.5, then original human text at 139.9, detailed prompting at 134.7 and zero-shot at 130.4.
2. **Only zero-shot generation was reliably rated worse.** The collaboration-versus-zero-shot contrast was the one pairwise difference the mixed model supported, at a moderate effect size; collaboration against original writing was not distinguishable.
3. **The conditions differ more in spread than in average.** Human-authored endings ranged widest and collaboration narrowest, and variance between conditions was roughly an order of magnitude smaller than variance within them.
4. **Polish and originality came apart.** Collaboration was judged most polished and least original: readers called it well structured, free of obvious flaws and safe, and said it lacked the human endings' distinctiveness.
5. **Telling AI prose from human prose was unreliable and genre-dependent.** One focus group could not identify generated text with confidence; the other put accuracy near half, with light novels and dialogue-heavy passages hardest.
6. **Prompt specification helped without closing the gap.** Detailed prompts lifted the mean and tightened the spread against zero-shot, yet generated texts still broke transitions, drifted from the setup and read as generically upbeat.

## Study Design & Method

Twenty-five stories supplied four endings each, for 100 versions and a corpus the authors put at more than 73,000 Japanese syllables. Each opened with 300 to 500 syllables said to come from contemporary Japanese novels by professional or amateur writers with minor awards; the sample ran to 11 literary pieces, 10 entertainment pieces and 4 light novels. Version A was the author's own ending. Version B was ChatGPT-4 given the opening with no further instruction. Version C added persona, audience and genre specification. Version D was model output that the original author then selected from, edited or rewrote, leaving about a quarter of the text machine-produced against roughly half in B and C.

Recruits held degrees in Japanese literature or creative writing, or worked in publishing. Sixty were recruited in July and August 2024; 58 produced usable rankings, each reading all 25 stories in randomized order and ranking the four endings, a sitting that took between 60 and 150 minutes. Ranks were scored 10, 7, 4 and 1 and summed over the 25 stories, against an expected total of 137.5. Two focus groups of four and three participants met on 15 and 16 August 2024, drawing on the same pool, and mixed-effects models in R tested the pairwise contrasts.

## Collaboration Buys Consistency, Not Distinction

The mean hierarchy is the least interesting result, and the authors know it. Across the scale, the four conditions sit within a band of about fourteen points, and the only contrast that clears the noise is zero-shot against collaboration. Original writing, prompt-engineered generation and collaborative editing land close enough that a replication could reorder them. What separates them is the shape of the distribution, not its center.

That shape is the finding worth keeping. Human endings drew the strongest enthusiasm and the strongest dislike, which is what distinctive prose does in a taste market: some readers want exactly that voice, others cannot finish it. Collaborative endings drew neither extreme. They were acceptable to nearly everyone and compelling to almost no one, which the authors call consistency and a less generous reading would call [[creativity|creativity]] sanded down to the mean of the training distribution. Literary value lives in the tail, and collaboration removes the tail at both ends.

The quality and originality split follows. A ranking task that asks which ending is best, without defining best, rewards closure, clean transitions and dialogue that resolves. Those are the properties an editor can install in machine prose, and the ones readers notice in a 300-syllable excerpt. The instrument measures craft competence at the sentence and scene level, where editing has leverage. It cannot see pacing across a chapter, the withheld detail, or the ending that pays off a motif planted fifty pages earlier. That collaboration produces polish without distinction is credible; that it produces lower originality is thinner, since no originality rating appears in the results and the evidence is what focus group participants said about Version D.

The account of algorithm aversion is the paper's cleanest move. Version D carried machine text and scored highest, because the author had rewritten its dialogue, restored proper nouns and removed the verbal tics readers used as cues. Aversion, then, is not a stable dislike of machine involvement but a response to visible markers. The variable that matters is whether the text still carries the signals readers key on, and editing strips them.

## Connection to the broader knowledge base

[[writing-education|Writing education]] already treats revision as the site where writing is learned, and this study gives that position an unusual kind of support: the measurable gain belongs to the editorial layer, not to the generation. The finding also bears on [[assessment|assessment]], since a holistic quality rank rewards exactly the coherence that generated prose supplies cheaply, and a rubric built on polish will score the collaborative text top while missing what the human text was doing. For [[ai-literacy|ai-literacy]], the focus groups supply a usable inventory of cues, from broken transitions to the sentimental positivity readers called cheesy. Poetry studies find the reverse, with short verse classified near chance, so genre rather than reader skill sets the difficulty.

## What this means for practice

- **Instructors.** Collect the model output alongside the revision and grade the editorial decisions, since that layer produced the measured advantage.
- **Writing program leads.** Teach the detection cues as reading skills: broken transitions, unexplained scene shifts, dialogue that states its own emotion.
- **Assessment designers.** Score distinction separately from coherence, or a rubric will rank the safest submission highest and call it the best.
- **Students.** Draft the passages that carry voice yourself and reserve the model for connective tissue, where a plain transition suffices.
- **Researchers.** Report distribution shape beside the means, because the mean ordering here overstates a difference the model cannot support.

## Limitations

- The sample is 58 people, nearly all native Japanese speakers, recruited for literary expertise rather than sampled to represent readers. They ranked 25 stories in one sitting of up to two and a half hours, each judgment resting on 300 to 500 syllables. The authors concede that some human endings came from early in their source narratives and may have read as incoherent out of context, a confound working against Version A. A member of the research team wrote some stories and edited Version D, so the hand that produced the condition also helped set the standard it was judged against. The model is identified only as ChatGPT-4, with no build, date or generation logs. Originality is asserted in the abstract and conclusion but never measured.
- The reported numbers do not fully reconcile. The prose gives means of 139.6, 134.6 and 130.7 where the table gives 139.9, 134.7 and 130.4; the likelihood ratio test is p = .017 in one place and p = .022, with a marginal .066, in another; and the modeling section describes a per-respondent range of 106 to 169 though the table's ceiling of 175 falls below its own observed maximum of 211 and below what the scoring scale allows. Native and non-native shares do not sum to 100, three age bands are given only as "12% and 13%", and the 62% figure for engagement has no stated base. The stories are described both as produced for this research and as extracted from published novels, and the rewritten dialogue in Version D is "nearly all", without a count.

## Citation

Asano, Y., & Bastos, M. (2026). [*How Creative Is AI Writing? Generative and Collaborative AI in Japanese Fiction*](https://doi.org/10.1177/09732586261463934). Journal of Creative Communications, 1–18.
