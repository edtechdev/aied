---
title: "How Stable Are the Baselines? A Reproducibility and Generalization Audit of YOLO Detectors on SCB-Dataset3-S"
created: "2026-12-27T08:57:32-05:00"
updated: "2026-12-27T08:57:32-05:00"
published: "2026"
type: article
sources: ["raw/papers/sivenas-yolo-detector-baselines-scb-2026.md"]
authors: ["Tryfon Sivenas"]
venue: "arXiv preprint"
doi: "10.48550/arXiv.2612.35898"
source_url: "https://arxiv.org/abs/2612.35898"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [benchmark]
discipline: [learning sciences]
level: [k 12]
audience: [researchers, learning analytics designers]
foundations: []
pedagogy: []
technology: [learning-analytics]
assessment: []
ethics: []
institutions: []
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Sivenas (2026) audited the SCB-Dataset3-S classroom behavior [[benchmark|benchmark]] by training six YOLO detectors with five random seeds on both the distributed split and a recording-level split, then comparing the results with published baseline values. Judging by file names, every validation image in the distributed split comes from a recording that also appears in training, and the models lost 7.7 to 8.6 mAP50 points when validation used unseen recordings. Changing only the seed moved a model by up to 1.75 points and changed its per-image behavior counts. For [[learning-analytics|learning analytics]] that relies on camera-based indicators, published detector gains remain unproven until comparison happens on checked, held-out recordings. The paper is an arXiv preprint and has not been peer reviewed.

## Key Findings

1. The same detector, trained with the same settings and only a different random seed, varied by up to 1.75 mAP50 points on the distributed split.
2. Among the four nano models the ranking changed from seed to seed, while the two small models kept their order.
3. Published baselines for the same detectors were almost always lower than the author's default runs, and the studies differed in split, epochs, batch size, and pretraining.
4. By the author's file-name check, all 1,026 validation images came from recordings that also appear in training.
5. Removing the 99 validation images that duplicated or nearly duplicated training images lowered mAP50 in every run.
6. On recordings absent from training, every model lost 7.7 to 8.6 mAP50 points, and the published baselines then mostly sat above the author's best run.
7. Two runs of the same model disagreed on the number of raised hands in about a third of images, and no confidence threshold removed that instability.

## What the audit measured

The audit used SCB-Dataset3-S: 5,015 school-classroom images labeled for hand-raising, reading, and writing, with a distributed split of 3,989 training images and 1,026 validation images. Six YOLO detectors served as [[benchmark|baselines]]: the nano models YOLOv8n, YOLOv10n, YOLO11n, and YOLO12n, plus the small models YOLOv8s and YOLO11s. All were trained through the Ultralytics library, version 8.4.249, with library defaults: 100 epochs, 640 × 640 images, batch size 16, COCO-pretrained weights, and no hyperparameter tuning. Each model ran five times under seeds 0 to 4.

The author then rebuilt the split by recording, holding out whole recording groups, and trained the same models for 30 more runs. For the comparison he collected studies citing the dataset in OpenAlex, extracted 25 baseline values from seven of the 13 studies that reported using this subset, and described the studies' proposed models without retraining them. Nothing here involved teachers or students: the subjects are object detectors whose counts feed [[learning-analytics|learning analytics]].

## Baselines drift with the seed and sit below published values

Changing the seed was enough to move a model by up to 1.75 mAP50 points. The small models held their order in all five seeds, with YOLO11s first each time; the nano models did not. YOLO12n was best in two seeds and last in one, and YOLOv8n and YOLO11n swapped places, so a single run could rank either at the top or the bottom.

Published baselines were lower still. Of 25 values, 23 fell below the author's weakest run of the same model, 24 below the mean, and none exceeded his best; the median gap was 2.88 points. The studies had not skimped on training either, most running 200 or 300 epochs while he used 100. They differed in every other parameter: three different splits, batch sizes from 4 to 32, one at a larger image size, two without pretrained weights, and one that reused baseline numbers from an earlier paper. None reported more than one run. Five of the seven proposed models scored below the mean of an unmodified YOLO11s, at 75.53, and the two that exceeded it had 46.75 and 22.3 million parameters.

## The distributed split leaks recordings

Judging by seven-digit file-name prefixes, 117 of the 122 recordings appear in both parts of the distributed split, and all 1,026 validation images come from recordings also present in training. Duplicates and near copies affect 99 validation images. Removing them lowered mAP50 in every run, by 1.28 points on average, and a control that removed random images with the same behavior mix did not reproduce the drop. The author notes the runs are not independent evidence because all were scored on the same images, and the overlap is likely a lower bound: visual inspection found same-scene pairs the automated threshold missed.

The decisive test retrained every model on a split with no shared recordings. mAP50 fell in all six models by 7.72 to 8.60 points, and about half the drop remained when both sets of models were scored on the images the two validation sets share. Reading lost the most, hand-raising less, and writing barely moved. On this split the published baselines sat between the two estimates, with 24 of 25 above the author's best run.

## Behavior counts move with the seed

Detection scores and the counts an analytics system would consume are different quantities. At a confidence threshold of 0.25 every model in every run overcounted all three behaviors against the annotations. Two runs of the same model gave a different raised-hand count in about a third of images. Reading counts differed in about 30% of images and writing counts in about 15%. Across all five runs, at least one disagreed on the hand-raising count in more than half the images.

The instability survived all four thresholds tested. Only the direction of the error flipped, from overcounting at the low end to undercounting at the high end. The writing total of one model still moved across seeds by 8% to 28% of the annotations. YOLO11s, the best detector, ranked first in all five seeds yet produced between 729 and 908 writing detections against 684 annotations. A detector can therefore look stable by mAP50 and still hand a pipeline counts that change with the seed.

## What this means for practice

- **Researchers.** Report the mean and spread of at least three seeds for the baseline and the proposed model, check splits by recording or classroom, publish the file lists, and retrain the baseline rather than reusing a number.
- **Learning analytics designers.** Test per-image counts, not only mAP50, and declare the confidence threshold; check whether an indicator built from summed counts shifts between runs before it informs a dashboard.
- **Educational technology developers.** Evaluate on classrooms absent from training, because the distributed split rewards recognition of familiar rooms, students, and camera angles.
- **Administrators.** Ask a vendor for evaluation on held-out classrooms plus count error and variability, and treat a single reported score as insufficient evidence for a school purchase.

## Limitations

- The paper is a preprint; it has not been peer reviewed.
- Recording identity comes from a seven-digit file-name prefix, not confirmed by the dataset creators, and visual inspection found same-scene pairs the similarity check missed, so the overlap is a lower bound.
- Only one recording-level split was made, so the size of the drop partly reflects those particular recordings; about half persisted on the images shared by both validation sets.
- Training used fixed 100-epoch defaults on one dataset with six models and five seeds; variance under other budgets or with tuning is unknown.
- Best-epoch weights were chosen on the same validation set used for reporting, so the reported values are optimistic.
- Extraction covered seven of the 13 studies that reported using the subset, and the count analysis compared counts rather than matched boxes at one threshold.

## Citation

Sivenas, T. (2026). [*How Stable Are the Baselines? A Reproducibility and Generalization Audit of YOLO Detectors on SCB-Dataset3-S*](https://arxiv.org/abs/2612.35898). *arXiv preprint*. https://doi.org/10.48550/arXiv.2612.35898
