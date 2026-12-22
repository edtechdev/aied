---
title: "Different Students, Different Physics: Teacher-Student Comparisons on Physics-IQ Verified"
created: "2026-12-21T23:02:09-05:00"
updated: "2026-12-21T23:02:09-05:00"
published: "2026-12-05"
type: article
authors: ["Raghav Kachroo"]
venue: "arXiv preprint"
doi: "10.48550/arXiv.2612.09119"
source_url: "https://doi.org/10.48550/arXiv.2612.09119"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research, benchmark]
discipline: [physics education]
audience: [researchers, educational technology developers, assessment designers, instructors]
technology: [generative-ai, machine-learning]
assessment: [educational-measurement]
sources: ["raw/papers/kachroo-different-students-different-physics-teacher-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [benchmark, educational-measurement, generative-ai, machine-learning, quantitative-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Kachroo (2026) asks whether a few-step distilled video model predicts physical outcomes better or worse than the many-step teacher it replaces on Physics-IQ Verified, a [[benchmark]] of physical prediction scored on real footage. The study compares two Wan image-to-video generations with rules fixed before each phase and a paired bootstrap over setups, a [[quantitative-research|quantitative]] design aimed at a [[machine-learning|machine learning]] question about distillation. On the newer generation the four-step student falls inside the band its rule leaves undecided; on the older generation the full distilled model falls below its teacher. A second checkpoint in the same repository, a LoRA, scores well above the full model, so the direction of the difference depends on which student file is used. Kachroo also shows that the benchmark's three camera views are strongly correlated and its leaderboard gaps often narrower than a paired interval can resolve, making [[educational-measurement|measurement]] properties as important as any single score. The result cautions against attributing [[generative-ai|generative AI]] [[physics-education|physics]] ability to distillation as such.

## Key Findings
1. On the newer generation the distilled student scored slightly above its teacher, but the interval spans zero and the contrast is classified as inconclusive.
2. On the older generation the full distilled student scored clearly below its teacher, and the deficit held at the teacher's official sampling setting.
3. A LoRA checkpoint from the same repository scored well above the full distilled model, so two students from one release imply opposite conclusions.
4. The previously reported student gain on the original benchmark is only partly reproduced, and its sign depends on which student file is used.
5. The three camera views of each setup are strongly correlated, so the clip count overstates the benchmark's independent information.
6. Paired intervals between entries often exceed the gaps between nearby leaderboard entries, and generated clips keep moving after real clips stop.

## What the teacher-student comparisons showed

Each arm is a full [[machine-learning|machine learning]] inference configuration run through LightX2V on one NVIDIA L40S: the Wan 2.2 student at four steps and its teacher at 40, four runs each. The student scored 0.65 points above its teacher (95% CI −1.04 to +2.28), higher on 37 of 66 setups, which the rule with a smallest effect of interest of 2.0 points calls inconclusive. On Wan 2.1 the full distilled model scored 3.29 points below its teacher (−6.30 to −0.20), lower on 43 of 66 setups, and 3.81 below at the teacher's official shift of 3.0 (−6.80 to −0.77). A LoRA from the same repository scored 4.63 points above the full model (+3.42 to +5.98), higher on 57 of 66 setups, in one exploratory run. The LoRA file is byte-identical to the Wan 2.2 student's low-noise LoRA, and 290 of its tensors adapt Wan 2.1's CLIP image branch.

## Why leaderboard gaps may outrun the evidence

The unit of analysis is the physical setup: 198 clips are 66 setups filmed from three views. The design effect is substantial, so the clips carry far less independent information than their count suggests. [[quantitative-research|Bootstrap intervals]] on this [[benchmark|benchmark]] resample setups rather than runs, and the leaderboard's plus or minus figure counts only seed noise. Across six four-run pairs the median paired 95% CI half-width is 3.27 points, and the median difference detectable with 80% power is 4.67. Excluding the Wan 2.2 pair, whose scores move together scene by scene, those medians are 3.35 and 4.79. Two Cosmos3-Nano based submissions listed 1.84 points apart differ by +1.86 [−0.62, +4.53] on the same setups, and seven image-to-video entries sit between 31.8 and 34.8.

## Motion that outlasts the real event

In the median real clip motion is over within about a second; all four primary generated configurations are still moving near the end. At the 1% mask threshold the median real clip moves for about 5 frames and stops by frame 15, against 34 to 62 moving frames and a last moving frame of 72 to 79. The share of real clips with at least 1% of the frame moving falls from 41% at 0.5 s to 10% at 3 s; generated configurations stay between 43% and 72%. The Wan 2.2 student moves over less of the frame than its teacher (−3.90 percentage points, −5.19 to −2.66) and the Wan 2.1 full student moves for longer (+7.94 frames, +4.77 to +11.40). In both pairs the configuration with more motion scores lower, and the widest gaps include a camera that zooms in, which the real videos do not.

## What this means for practice

- **Researchers.** Name the exact student checkpoint when reporting a distillation gain or loss, and report intervals that resample setups rather than a pooled student family.
- **Educational technology developers.** Treat speedups as conditional: the 4.9× faster Wan 2.2 student was indistinguishable from its teacher, while the 16.1× faster Wan 2.1 full student scored 3.29 points lower, a comparison [[educational-technology-developers|teams building educational tools]] should replicate.
- **Assessment designers.** Count setups rather than clips when judging precision, because three views of one setup behave as one correlated observation.
- **Instructors.** When generated video demonstrates a physical event, check that motion stops when the event ends and that the camera stays fixed.

## Limitations

- The comparison holds complete inference configurations side by side, so distillation is not separated from step count, guidance and sampling schedule.
- Two model generations from one lab and students from one distillation source leave other families untested.
- Arms range from one to four runs, the single-run LoRA arm has no estimable spread, and plans were amended after the first inconclusive Wan 2.2 run and after the main Wan 2.1 estimate, so interval coverage is approximate.
- The bootstrap treats the 66 curated setups as exchangeable, which is not a random sample of physical events; the account of the published gain is also partial, because that paper does not name its student file.
- All arms ran at 480p on one benchmark with best-practice prompts, and the motion audit is read from the scorer's own masks.

## Citation

Kachroo, R. (2026). [Different Students, Different Physics: Teacher-Student Comparisons on Physics-IQ Verified](https://doi.org/10.48550/arXiv.2612.09119). arXiv preprint arXiv:2612.09119.
