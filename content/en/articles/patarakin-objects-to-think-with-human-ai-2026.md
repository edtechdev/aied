---
title: "Building objects-to-think-with in mixed human-AI teams: a stigmergic–mutualistic framework for collaboration on shared digital artifacts"
created: "2026-12-16T13:10:00-05:00"
updated: "2026-12-16T13:10:00-05:00"
type: article
authors: ["Evgeny D. Patarakin"]
venue: "Frontiers in Education, 11, 1904146"
published: "2026-12-11"
doi: "10.3389/feduc.2026.1904146"
source_url: "https://doi.org/10.3389/feduc.2026.1904146"
sources: ["raw/papers/patarakin-objects-to-think-with-human-ai-2026.md"]
confidence: medium
evidence_context: educational
foundations: [human-ai-collaboration, agency]
pedagogy: [collaborative-learning, distributed-cognition, constructivist]
technology: [simulation]
methods: [network-analysis, quantitative-research]
audience: [researchers, educational technology developers, instructors]
page_kind: [framework]
research_method: [process-outcome modeling, secondary analysis]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---
> **Synthesis:** Patarakin (2026) proposes a two-level framework for [[human-ai-collaboration|human-AI collaboration]] on shared digital artifacts, asking what constructionist learning—[[constructivist|constructionism]] in Papert's sense—becomes when some co-builders are generative AI agents. With no public dataset of attributable human-AI co-editing, the paper builds instruments rather than observing teams: a two-axis map of constructionist practice and a runnable agent-based model, STiMUS. The map separates who acts on an artifact from how the artifact participates in thinking, and it derives five configuration types of collaborative practice. The model formalizes stigmergy, which coordinates where contributors work through shared traces, and mutualism, which sustains their investment, then compares its human-only version with revision histories from six Scratch wiki communities. Simulated mixed teams suggest that team-level indicators can stay flat while human-to-human continuation falls, a pattern called compositional camouflage. Those results are conjectures, not observations of real teams, and the paper warns that collaborative production is not the same thing as learning.

*This page summarizes a conceptual paper. It reports no new data: the human-AI results are simulation only, and the human-only comparison is secondary analysis of existing public Scratch wiki edit logs, not a new experiment, sample, instrument or observation of real mixed teams.*

## Key Findings

1. **Constructionist practice sits on two independent axes.** One runs from individual action to a collective subject; the other from instrumental tool to object-to-think-with. Five configuration types span microworlds to co-editing wikis.
2. **AI co-builders raise two questions with different evidence.** Whether humans take up one another's work shows in editing traces; whether the artifact functions as an object-to-think-with needs episode-level study.
3. **Stigmergy and mutualism are separate levers.** Stigmergy coordinates where contributors work through shared traces; mutualism explains why they keep investing.
4. **A human-only model reproduces succession in three of six wiki communities.** It matches English, Japanese and Russian but underproduces co-editing density for German, French and Indonesian.
5. **Team-level indicators can hide thinning human-to-human work.** In simulated replacement teams, quality, task completion and co-editing density stay near flat while human-to-human continuation falls: compositional camouflage.
6. **How AI enters matters more than how much there is.** Replacing people keeps output but removes partners; adding AI to an intact group preserves uptake and raises output.
7. **Assumed AI weakness on judgment work produces a spreading cost.** Quality falls by as much as 42% at high AI share and heavy judgment work, while unfinished judgment artifacts pull effort through a stigmergic trap.

## A map of constructionist practice

The first instrument is a two-axis map. The [[agency|agency]] axis runs from individual action to a collective subject, and the second runs from instrumental use to epistemically generative engagement, where the artifact is an object-to-think-with. Public accessibility is kept off both axes, since an artifact can be public and edited by many while contributors remain a potential collective subject.

Five configuration types, T1 to T5, run from individual microworlds such as Logo, through models of collective phenomena such as NetLogo, to remix and co-editing communities. Whether people still take up one another's work—the observable side of [[collaborative-learning|collaborative learning]]—shows in edit traces; whether the artifact still serves as an object-to-think-with cannot.

## Stigmergy and mutualism

STiMUS is an agent-based [[simulation|simulation]] of a co-editing community organized by two mechanisms. Stigmergy coordinates work indirectly through traces: a stub or a broken link tells the next contributor where to continue. Mutualism is the reciprocal loop in which effort improves the artifact, and the artifact returns usefulness and recognition that sustain effort. This places coordination in the shared medium, adjacent to [[distributed-cognition|distributed cognition]].

The model separates them: stigmergy decides where a contributor works, and mutualism acts only on how strongly they work, through the investment channel alone. AI co-builders take full part in stigmergy but stand outside the mutualistic loop and add nothing to a human team's shared mental model when a human continues their work. That asymmetry, the paper suggests, lets a shared artifact stay active while human joint work thins.

## What the human-only model reproduces and what it misses

The empirical side is secondary [[quantitative-research|quantitative research]] on public revision logs from six Scratch wiki communities: English, French, German, Russian, Japanese and Indonesian. The logs hold 101,925 human revisions on 6,935 pages by 2,216 contributors, and the human-only succession ratio ranges from 0.18 to 0.67.

Contributor-page graphs and their projections carry the [[network-analysis|network analysis]]. Succession is reproduced within 0.04 for English, Japanese and Russian, but co-editing density fits closely only for English; German and French reach about a third of observed density, and Indonesian is a structural mismatch. The author reads these failures as a missing mechanism that keeps the same contributors returning to the same pages.

## Compositional camouflage in simulated mixed teams

STiMUS-HAI adds AI agents that share stigmergic rules but hold no shared mental model, draw no motivation from the mutualistic loop, lose edit strength on judgment artifacts, and return only trust-gated benefit to humans following them. In replacement teams, team-level indicators barely respond as AI rises, while human-to-human succession falls from 0.675 to 0.589, 0.507 and 0.309 at shares of 10%, 25% and 50%.

Taking the pattern apart shows the fall is compositional. On the human-only subsequence, AI presence does not reduce human uptake; the decline comes from fewer human partners and from AI edits interleaving. Replacing humans keeps output but loses partners, while adding AI to an intact group preserves uptake and raises output.

Task mix matters: as AI share reaches 0.9, quality falls by 17% at judgment-share 0.15, 26% at 0.3, 36% at 0.6 and 42% at 0.9, with no cost at zero judgment work. The penalty's course was not assumed: it grows faster than assumed and spreads to prediction artifacts through a stigmergic trap.

## Collaborative production is not learning

The educational warning is sharp. A team can produce a high-quality public artifact without that artifact serving as an object-to-think-with for any human member, and quality, task completion and co-editing density can hold while human-to-human continuation falls.

The practical choice is not how much AI to admit but how it enters: replacing participants or adding to an intact group. Platforms should report coordination by author type and distinguish direct continuation from uptake across interleaved AI work. The model cannot say whether a learner constructed or revised an idea; that needs edit content, reflection prompts and interviews, with indicators as tripwires.

## What this means for practice

- **Instructors.** Decide how AI joins a group before deciding how much: keep the group intact and add AI rather than replacing members when peer uptake matters.
- **Instructional designers.** Report who continues whose edits by author type, separating direct continuation from uptake across interleaved AI work.
- **Educational technology developers.** Record attributable authorship (human, AI, bot) in logs so all three succession variants can be computed.
- **Researchers.** Test the conjectures on logs with disclosed AI authorship and in classrooms assigning AI by replacement or augmentation.
- **Faculty developers.** Challenge quality-only evaluation of AI-supported group work: a polished artifact may not have served any student as an object-to-think-with.

## Limitations

- Six communities only; correlations computed on six data points are suggestive, not a scaling relation.
- The human-only model underproduces co-editing density for German, French and Indonesian; five communities with 80 to 1,675 contributors are matched to a simulated population of 50.
- The human-AI extension is simulation only and not fitted to mixed-team data; its later questions came after the first results, so they test the model, not the world.
- Only the investment channel of mutualism is implemented, so the model cannot show contributors leaving; shared mental model and trust are declared constructs, not measured states.
- Bots are identified from the bot group at collection time, so an account that had left counts as human; no real mixed-team observations are reported.

## Citation

Patarakin, E. D. (2026). [*Building objects-to-think-with in mixed human-AI teams: a stigmergic–mutualistic framework for collaboration on shared digital artifacts*](https://doi.org/10.3389/feduc.2026.1904146). *Frontiers in Education, 11*, Article 1904146.
