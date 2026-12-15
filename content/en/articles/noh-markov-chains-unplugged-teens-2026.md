---
title: "What Comes Next? Teens Learning About and Designing Markov Chains Through Unplugged AI Activities"
created: "2026-12-01T09:25:09-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/noh-markov-chains-unplugged-teens-2026.md']
confidence: medium
evidence_context: educational
page_kind: [design case]
research_method: [case study]
discipline: [cs education]
level: [middle school]
audience: [instructors, curriculum designers]
pedagogy: [active-learning, collaborative-learning]
technology: [llm, generative-ai]
assessment: []
methods: [qualitative-research]
institutions: []
ethics: [digital-divide]
foundations: [ai-literacy, computational-thinking]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Noh, Morales-Navarro, and Kafai built five unplugged activities that teach Markov chains as a way into how [[generative-ai|generative language models]] produce text, then piloted them with 19 consenting teenagers aged 14–15 at a science center in the northeastern United States. The sequence moves from single-token prediction through bigrams, state transition diagrams, data collection with a modified [[game-based-learning|rock-paper-scissors game]], and a designed-then-tested dataset, using nothing but paper, fractions and familiar games. The design answers an access problem: most AI learning activities assume devices, prior coding and available internet, while these assume only fraction arithmetic, which is why every group completed the first activity. The evidence is an experience report — worksheet errors, facilitator notes and post-workshop reflections — and it suggests the activities moved some learners from a "search and summarize" model of ChatGPT toward describing it as picking words by probability, a shift the authors explicitly decline to attribute to the intervention across the cohort.

## Key Findings
1. **The entry barrier was fractions, not code.** Activity one required only dividing counts, and all groups computed the next-token probability with the correct numerator and denominator.
2. **Context length needed a second activity.** In the bigram-to-trigram step, one pair kept computing first-order chains when asked for the last two tokens, showing that "more context changes the prediction" is not obvious.
3. **Most groups handled state transitions correctly.** Six of nine groups completed the weather-state activity fully; the three errors were single numerator mistakes, likely counting rather than conceptual.
4. **Data quality became the lesson.** The rock-paper-scissors activity used self-collected datasets, making sample size, bias and representativeness concrete through competition.
5. **Initial models were search-based.** Before the workshop, every group independently described ChatGPT as searching the web and summarizing sources.
6. **Some post-activity talk turned probabilistic.** One learner described AI as "not human… it just picks words based on probability," and two others connected their own models to Markov chains.
7. **It was feasible without prior background.** Every group produced a completed worksheet for each activity, and the authors report errors were mostly computational.

## Why unplugged, and why Markov chains

Unplugged computing activities exist because devices are unequally distributed and sometimes banned: the paper points to district-level restrictions on devices and generative AI in classrooms. Markov chains are an unusually good target for the constraint, because a next-token probability is a fraction of observed counts — arithmetic a 14-year-old already has — and the whole model can be written on paper as a transition table. That choice also sidesteps the black box: rather than asking learners to accept a description of a model, it has them build a small one, collect its data, and see why its output changes when the data changes. For [[ai-literacy|AI literacy]], that is a different kind of knowledge from learning what a prompt does.

## What the workshop actually showed

The evidence is thin by design, and the paper treats it that way. Nineteen teenagers is a pilot, there was no comparison group, and the reflections are illustrative rather than representative. What the artifacts do show is where the activities break: learners confuse the order of a Markov chain, miscount numerators, and need prompting to check that transition probabilities sum to one — all of which the authors folded back into a revised facilitator guide. The more interesting signal is conceptual: learners who began with a search-and-summarize model produced, after building their own models, descriptions of probabilistic generation. That is a hypothesis about mechanism, not a measured outcome, and the authors say so.

## What this means for practice

- **[[k-12|Middle-school]] teachers.** Use the fraction-based entry point before any device-based AI unit; it requires no prior coding and works when devices are restricted.
- **Curriculum designers.** Sequence prediction, then context length, then state diagrams, then data collection. The context-length step is where learners stumble and needs explicit contrast between first- and second-order chains.
- **Facilitators.** Build in the check that transition numerators sum to the denominator; most observed errors were counting slips, not misunderstandings.
- **AI literacy programs.** Have learners build a small probabilistic model before explaining large ones; the shift from search [[metaphors-and-analogies|metaphors]] to probability language is the outcome worth designing for.

## Limitations

- **Pilot-scale experience report.** 19 consented teenagers at one science center, with no comparison group and no pre/post measure.
- **Illustrative evidence.** Post-activity claims rest on selected quotations and worksheet artifacts, not systematic coding of all learners.
- **Attribution not established.** The authors state they cannot attribute the change in learners' models to the activities across the cohort.
- **Narrow demographic and setting.** A voluntary out-of-school workshop with an unusually well-resourced facilitation team.
- **No retention or transfer data.** Whether probabilistic descriptions persisted, or transferred to a new model, was not tested.

## Citation

Noh, D. J., Morales-Navarro, L., & Kafai, Y. B. (2026). [*What Comes Next? Teens Learning About and Designing Markov Chains Through Unplugged AI Activities*](https://arxiv.org/abs/2611.41631). arXiv:2611.41631.
