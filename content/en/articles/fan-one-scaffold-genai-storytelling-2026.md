---
title: "One Scaffold Does Not Fit All: Differential Storytelling Outcomes with a Child-Centric GenAI System"
created: "2026-12-27T04:31:00-05:00"
updated: "2026-12-27T04:31:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/fan-one-scaffold-genai-storytelling-2026.md"]
authors: ["Min Fan", "Wanqing Ma", "Xinyue Cui", "Xiaolu Dai", "Shengyu Huang"]
venue: "International Journal of Human-Computer Interaction"
doi: "10.1080/10447318.2026.2769659"
source_url: "https://doi.org/10.1080/10447318.2026.2769659"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: []
discipline: [writing education]
level: [primary education]
audience: [instructors, researchers]
foundations: []
pedagogy: [storytelling-in-education, creativity, scaffolding, cognitive-load-theory]
technology: [generative-ai]
assessment: []
ethics: [differential-effects-across-learner-groups]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Fan and colleagues (2026) report a counterbalanced within-subjects study in which 40 children in primary grades wrote illustrated stories twice, once with the StoryPrompt [[generative-ai|generative AI]] system and once with paper storyboards. The system supplied keywords and comic-style images while children composed all narrative text, and expert raters scored [[creativity|creativity]], richness, coherence, and narrative structure. Gains were largest for the lowest-rated children and the median-split quality gap narrowed by 83.5%, but convergence appeared only in creativity and richness; coherence and narrative structure stayed tied to baseline performance.

## Key Findings

1. In the AI condition the median-split quality gap narrowed by 83.5%, as lower-rated children gained and higher-rated children declined.
2. Lower-rated children gained most in creativity and richness, while higher-rated children lost ground in coherence and narrative structure.
3. Under AI, creativity and richness were no longer tied to baseline performance, but coherence and narrative structure remained tied to it.
4. Lower- and higher-grade children reached similar richness with the system, yet the grade gap in narrative structure persisted.
5. Grade level was not associated with gain, and keyword type predicted no quality dimension.
6. Image regeneration was associated with coherence and narrative structure, but the association weakened once baseline quality was controlled.
7. AI scaffolding helped some children through ideas and burden reduction, while uniform prompts constrained some stronger storytellers.

## A floor-raising pattern that moved both ends

Forty children in Grades 2–6 from one public elementary school in China took part; two did not finish their storyboard stories, leaving 38 with complete paired stories for the quantitative analysis. Each child completed both conditions in a counterbalanced order on two days, after the same 30-minute lesson. Five expert raters, blind to condition but told each child's grade, scored every story on a 1–5 scale for creativity, richness, coherence, and narrative structure. Traditional storyboard quality served as the baseline, a within-age relative measure because ratings were made against grade-level expectations. The study asks whether [[storytelling-in-education|creative storytelling]] with such a system would help every child equally.

Baseline and gain were strongly and negatively related: lower-rated children gained most, higher-rated children gained least or lost ground. Children in the bottom third gained 0.808 points on average, with large movement in creativity and richness, while the top third lost 0.292 points, concentrated in coherence and narrative structure. Order did not explain the pattern, and rater-split sensitivity checks held up. The authors describe this as floor-raising convergence.

## Gains concentrated in content, not structure

AI creativity and AI richness were unrelated to any traditional-condition dimension, whereas AI coherence and narrative structure correlated with all four baseline dimensions. Grade comparisons matched: under AI the lower- and higher-grade groups reached similar age-normed richness, while the gap in narrative structure persisted. Text length told the same story. In the traditional condition, character counts tracked quality closely, and that link weakened under AI. Lower-grade children wrote shorter stories on paper, 152 characters against 208, but not with the system. Because children composed all narrative text themselves, with the system supplying six keywords and six illustrations per story, the authors read the pattern as a limited scaffolding frontier. Keywords and images directly supported content generation, while holding temporal sequence, causal logic, and emotional arcs together still depended on the child. They note that length and quality cannot be fully separated in expert ratings and treat that association descriptively.

## Two ways the system helped and two ways it constrained

Qualitative analysis of logs, observations, interviews, and stories produced four patterns. Lower-performing children benefited through [[scaffolding|compensatory scaffolding]], where keywords supplied narrative ideas they lacked; one child built his whole story from accepted keywords and made the largest gain in the sample. A second mechanism, restorative release, covered children whose ideas were hidden by production demands. One had strong ideas but weak drawing and writing, an execution barrier; others over-invested in elaborate drawings that competed with narrative composition for working memory. Older children who drew equally elaborately kept high scores, a developmental boundary consistent with [[cognitive-load-theory|cognitive load theory]]. Higher-performing children declined through scaffold-autonomy interference, when the child with the highest baseline resisted the keyword and image prompts and asked to type her own keywords. A second constraint was visual-control interference, when one child spent 30 image regenerations pursuing visual accuracy. A boundary case refused to incorporate any unexpected keyword despite full access, suggesting that scaffolding cannot substitute for willingness to engage.

## Age shaped process, and engagement did not predict quality

The study separated baseline ability from developmental stage, and the [[differential-effects-across-learner-groups|differential effects]] it reports ran through the former. Grade level was not associated with gain magnitude. Age showed only a trend-level link with choosing strongly associated keywords, and baseline performance showed none, so semantic preference looks developmental rather than ability-driven. Qualitative cases fit: younger children picked distant keywords and used them as turning points, while older children searched for words matching a plan. Engagement orientation, however, cut across age, with exploratory, goal-directed, and plan-persistent children appearing in both grade groups. Keyword type predicted nothing, as neither strongly nor weakly associated keyword counts related to any AI quality dimension. Image regeneration was positively associated with coherence and narrative structure, but those associations fell to non-significance once baseline quality was controlled. Regeneration itself also trended with baseline. The authors call this a candidate pathway for reflection worth testing in a larger sample, not an established mechanism.

## What this means for practice

- **Instructors.** Treat a child-centric GenAI storytelling tool as a scaffold you can withdraw, not a uniform support; notice which children are held back by prompts they no longer need.
- **Instructional designers.** Build in bypasses for children who already have a story plan, and question children before generating an image so visual iteration becomes planning rather than a distraction.
- **Educational technology developers.** Infer the operative constraint from behavior, since a low score can reflect missing ideas, weak drawing skill, or competition between drawing and writing, and each needs a different response.
- **Researchers.** Report outcomes by quality dimension and by learner baseline; an aggregate gain can hide children whose scores fell, and age should not stand in for ability.

## Limitations

- The sample was 40 children from a single school, with 30 boys and 10 girls, so gender analyses were not possible and generalization is limited.
- Grade-group comparisons are qualified because the two groups were tested on different days, and ratings reflect within-age relative performance rather than absolute skill.
- The cross-sectional design and 20–30 minute storytelling window cannot show whether the pattern persists with repeated use or supports long-term development.
- Traditional-condition quality served as the baseline rather than an independent pretest, so change-score coupling and regression to the mean cannot be ruled out.
- The AI condition bundled keywords, images, structured planning, and voice or text input, and facilitator roles were not counterbalanced or analyzed, so no single feature's effect is isolated.

## Citation

Fan, M., Ma, W., Cui, X., Dai, X., & Huang, S. (2026). [*One Scaffold Does Not Fit All: Differential Storytelling Outcomes with a Child-Centric GenAI System*](https://doi.org/10.1080/10447318.2026.2769659). *International Journal of Human-Computer Interaction*. https://doi.org/10.1080/10447318.2026.2769659
