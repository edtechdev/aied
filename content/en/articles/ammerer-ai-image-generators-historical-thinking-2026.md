---
title: "Digital déjà vus: an investigation into how AI image generators s(t)imulate historical thinking"
created: "2026-12-24T06:44:43-05:00"
updated: "2026-12-24T06:44:43-05:00"
published: "2026-06-03"
type: article
authors: ["Heinrich Ammerer"]
venue: "History Education Research Journal"
doi: "10.14324/herj.23.1.11"
source_url: "https://doi.org/10.14324/herj.23.1.11"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research, qualitative-research]
discipline: [history education]
audience: [instructors, curriculum designers, assessment designers, researchers]
foundations: [critical-ai-literacy, information-and-media-literacy]
pedagogy: [inquiry-based-learning, reflection]
technology: [generative-ai, multimodal, prompt-engineering, visualization]
ethics: [equity-in-ai-education]
sources: ["raw/papers/ammerer-ai-image-generators-historical-thinking-2026.md"]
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
> **Synthesis:** Ammerer (2026) tested whether [[generative-ai|AI image generators]] can produce historically coherent pictures and whether those pictures can serve [[history-education|history education]]. In late 2024 the author generated 1,024 images from six leading models and coded them with a standardized visual content analysis scheme built on historical significance, epochal authenticity, synchronic comparison and archetypal representation. Output reliably conveyed an epoch's atmosphere but rarely named a real event or person, and it made almost no independent historical judgments: generic scenes dominated, comparisons divided nothing, and heroes appeared in ancient or medieval dress. Only Leonardo Phoenix, which rewrote prompts automatically, produced recognizable events and explicit contrasts, and it still reproduced Western, male, European stereotypes. Ammerer argues these failures are the teaching resource: have students interrogate anachronisms and absent referents, then redesign prompts and check images against sources.

## Key Findings
1. **Significance was mimicked, not judged.** In the "pivotal moment" and "famous person" series, most images were generic scenes with no identifiable referent; 65% of general-event pictures fell into that category. Recognizable events were canonical icons such as the moon landing or the storming of the Bastille.
2. **Epochal atmosphere was convincing but loosely bounded.** Typical-scene prompts produced realistic, largely anachronism-free images, yet a third of the "1500 to 1900" series looked medieval or early modern.
3. **Comparison prompts produced no comparison.** In the Cold War split-screen series, 88% of images showed no discernible difference between East and West Germany and contained no evaluative judgment. The prompt-augmenting model staged an explicit contrast, but reduced the division to a gloomy East against a bright, prosperous West.
4. **Heroes arrived in classical or medieval costume.** Asked for an allegory of heroism, models produced mythic or historicized figures rather than firefighters or astronauts, with 95% of figures coded White or European. Capes, weapons, bare torsos and celestial symbols clustered into one iconographic type.
5. **Automated prompt augmentation carried the historical work.** The model that rewrote short prompts into detailed instructions produced most identifiable events and the only legible comparisons. Its rewrite of a Magna Carta request offered named events and painters as style cues.
6. **A reasoning model read the same pictures differently.** Claude 3.7 Sonnet matched the human coding closely in most cases. Sometimes it named a specific event the coder had called generic, justifying the guess by the scene's "essence." It identified the Great Fire of London from a flame-lit skyline that included Big Ben, a building erected centuries later.

## Significance without referents
The first three prompt series asked for pivotal moments, famous persons and the single most important event in German history. Models answered with confident period scenery: flags, soldiers, churches, cathedral spires. What they seldom supplied was a referent. National history was recognizable in barely a fifth of images. Where an event could be identified, it arrived as a montage — the proclamation of the German Republic in 1918 absorbed the Spartacist uprising and the Russian October Revolution. The models retrieve annotated pictures rather than weigh significance, so outputs read as plausible but cannot be cited as [[visualization|historical visualization]].

## Atmosphere, comparison and the missing judgment
The three period series produced coherent everyday scenes, though boundaries blurred and the geography was almost entirely Western, with Asian, African and Islamic settings absent. The Cold War comparison exposed the limit: models reproduced the era but not a judgment about it. Splits appeared only as color changes, and the one model that compared reached for drab communist East against bright capitalist West. [[multimodal|Multimodal]] prompt rewriting, not the image generator, supplied the reasoning. Ammerer reads the generator as a historical unconscious: it recombines the visual common sense of its training corpus and mistakes fluency for historical sense.

## Heroes and the Western archive
Heroism prompts returned caped, weapon-bearing figures in ancient or medieval guise, rarely a firefighter or an astronaut. Recurring symbols — capes, bare torsos, suns, wings, halos — merged myth with history and placed nearly all figures in a White European frame; women and androgynous heroes appeared in only two models. Midjourney's art-historical training produced the most pathos-laden men, while DALL-E attempted ethnic and cultural variety. The model does not invent a hero so much as reproduce the hero images a culture already circulates.

## Turning the flaws into an inquiry
Ammerer's central pedagogical claim is that current weaknesses make better lessons than future improvements would. Students can prompt a historical concept, inspect what the model produced, and ask what is missing: which event, whose perspective, which markers are anachronistic. Verifying a convincing image with a reverse image search teaches source criticism directly. Refining prompts, including negative prompts, turns [[critical-ai-literacy|critical AI literacy]] into a design task and makes [[prompt-engineering|prompt engineering]] an exercise in historical precision, not a trick. The same tasks build [[information-and-media-literacy|information and media literacy]] as students compare generated scenes against sources. After conventional teaching establishes significance, students might synthesize it through "historical selfies" or illustrations of oral-history interviews.

## What this means for practice
- **Instructors.** Ask students to generate images of historical concepts and interrogate what the model got wrong, rather than presenting outputs as illustrations.
- **Curriculum designers.** Build source-criticism tasks around AI images: verify provenance with an image search, compare against sources, revise prompts.
- **Assessment designers.** Grade the critique and the prompt revision, not the polish of the picture.
- **Educational technology developers.** Show the rewritten prompt alongside each image, since augmentation changed outputs more than the image model did.

## Limitations
- One author coded the whole corpus in Excel; inter-rater agreement was checked on roughly a tenth of the dataset only.
- Six models, eight prompts and a German-history framing, with a sample unweighted by market share and images generated in late 2024 only.
- The study analyzes images, not students: no classroom trial and no evidence about learning effects.
- Leonardo Phoenix alone used visible prompt augmentation, so model and prompting method are confounded.

## Citation

Ammerer, H. (2026). [*Digital déjà vus: an investigation into how AI image generators s(t)imulate historical thinking*](https://doi.org/10.14324/herj.23.1.11). *History Education Research Journal, 23*(1), 11.
