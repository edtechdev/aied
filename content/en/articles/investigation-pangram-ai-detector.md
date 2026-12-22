---
title: "Investigation of the Pangram AI Detector"
created: "2026-12-22T08:05:00-05:00"
updated: "2026-12-22T08:05:00-05:00"
published: "2026-12-21"
type: article
authors: ["Adam Conway"]
venue: "XDA Developers"
source_url: "https://www.xda-developers.com/spent-three-months-investigating-pangram-building-own-ai-detector/"
evidence_context: non_educational
page_kind: [commentary]
technology: [generative-ai]
assessment: [ai-detection, academic-integrity, assessment-validity, process-oriented-assessment]
ethics: [trust-calibration, equity-in-ai-education]
institutions: [educational-policy-ai, governance]
foundations: [ai-literacy]
level: [higher ed, secondary, k 12]
audience: [instructors, administrators, assessment professionals, researchers, learners]
sources: ["raw/papers/investigation-pangram-ai-detector.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Conway (2026) reports a three-month independent investigation of [[ai-detection|AI-text detection]] as embodied in Pangram, combining repeated scans of his own published writing with classifiers he built from Pangram's public documentation. The report is technical journalism, not a published or peer-reviewed research study, and much of its mechanistic evidence comes from the author's own replicas rather than access to Pangram's production model. It documents repeated instability: a changed year, straight versus curly apostrophes, non-breaking spaces, a different PDF export, a headline, or figure labels can change scores or flip individual sentences between human and AI-labeled. It also shows why such errors are hard to appeal, because the accused writer has no confirmatory test for authorship and the detector's output varies with formatting, model version, and time. The educational stakes are highest where scores enter [[academic-integrity|integrity]] proceedings or grading. The investigation supports treating detector output as a prompt for review, never as a finding, and redesigning [[assessment|assessment]] around what students can demonstrate and defend.

## Key Findings


1. Pangram's headline false-positive figure is a thresholded claim tied to a cleaned pre-2022 benchmark. Its own academic estimate comes from 12 errors in 62,971 documents, and its model cards describe an evaluation that treats a mostly human document as Human even when some segments are flagged as AI.
2. Small, non-authorship changes flip verdicts. Changing one year in a published passage moved its score from roughly three quarters AI-generated to about one in seven, and replacing apostrophes took another excerpt from about a fifth AI-generated to zero.
3. Different extraction paths produce different evidence. Four PDF exports of the same article produced two scores after two non-breaking spaces became ordinary spaces. In another scan, Pangram extracted text from a related-article thumbnail and counted it as part of the submission.
4. The detector's behavior is entangled with time and register. In the author's replicas, classifiers trained only to separate human from AI text learned to distinguish older from newer writing. A ChatGPT article requested in a 2001 register scored entirely human on Pangram, while the same content requested in a 2026 register scored entirely AI-generated.
5. Human writing can carry the features detectors associate with AI. The author found phrases he wrote years before ChatGPT existed being flagged as AI-generated, and found that nearly all the words Pangram said do not appear in human text appeared in its own EditLens data labeled human.
6. Educational use raises the burden-of-proof problem. Pangram advises a conversation with the student and says a detector score should not stand alone, but it offers no confirmatory test that can establish authorship when a student says they wrote every word. A conversation cannot adjudicate a score that changes with the submission's year, punctuation, or export software.

## What the investigation tested

Conway, XDA's Lead Technical Editor, began with a scan of his own AT&T and Berkeley article, which Pangram 4.0 scored at 73.11% AI-generated and Pangram 4.1 later scored at 55.80%. He then drew a random sample of 19 articles he published between April and October 2025. Six contained passages Pangram identified as AI-generated, and three carried the "AI Detected" headline. He excluded one article where a quoted Gemini output was correctly flagged.

The investigation went beyond his own articles. He asked ChatGPT for a 600 to 800-word Napster newspaper article with identical facts and style instructions, but with the register set to 2001 or 2026. He dictated an article opening with Apple Voice Memos, producing a 330-word raw transcript full of pauses and transcription errors, and scanned both the raw and cleaned transcript. He exported the same article through Chrome, LibreOffice, Quartz, and ReportLab; inserted a blank graph and then a labeled graph; and changed apostrophes, non-breaking spaces, headings, and single years across many scans. He also built two classifiers, using Nemotron 3 Nano and Qwen3 30B as candidate and control base models, from Pangram's published descriptions of its windowing, decoder, Repeat2 duplicate-pass method, and hard-negative mining. Those replicas are independent reconstructions, not evidence of Pangram's production model.

## Why the output changes

Pangram's documented training data for human writing predates ChatGPT. That choice avoids contaminated ground truth, but it leaves the detector measuring contemporary writing against a baseline that stops before contemporary writing developed. Conway's scans show the problem directly: changing one year changes the score of a long article; changing five apostrophes can flip an entire excerpt; and a PDF's invisible spaces can alter which passages count as human. The article traces these effects through 512-token windows with 256-token strides, a conditional random field decoder that lets neighboring labels influence one another, and Repeat2, which presents each window to the model twice. A sentence can therefore change classification because a headline 10,213 characters away shifted its window, not because the sentence changed.

The own-model experiments give a mechanism, though not proof that Pangram uses it. The replicas learn an "era axis" that separates older from newer writing, even after dates and identifying terms are removed. Changing 1994 to 2024 in a fixed passage raised the estimated AI likelihood in both replicas, and the surrounding unchanged text moved with it. An 11,000-word unpublished 2021 thesis was dated to approximately 2020.8 by one replica. The classifiers could also separate newer from older human writing without any AI examples. The most consequential result cuts both ways: when a replica was trained on pre-ChatGPT human writing, it caught most generated mirrors of the author's contemporary articles without flagging any of 561 of his own 2023-2024 articles, but it missed most unrelated AI documents. A benchmark can look excellent on its own maker's writing and poor on the wider population.

Formatting effects are separate from the temporal mechanism and do not depend on the replica at all. Non-breaking spaces survived in 73 of 696 documents labeled human in the EditLens validation set and appeared in none of the AI-labeled documents. Pangram's own scripts remove them, but the results show they were not removed reliably in practice. A formatting feature that appears on only one side of a training set becomes a shortcut, and a shortcut that looks like authorship is especially dangerous in an educational appeal.

## What the investigation means for education

The first educational consequence is procedural. In [[higher-ed|higher education]] and [[secondary-education|secondary education]], a detector result is not a finding that a student used AI. The investigation shows that the same human text can receive different labels after a punctuation substitution, a different PDF exporter, a changed year, or a headline insertion. Those are formatting and register differences, not authorship. A process that treats a score as evidence therefore asks a student to disprove the machine, while the machine cannot establish what it claims. The report cites students who wrote by hand, got 71% AI, then tried to "dumb it down" and got 35% and 50%; another student received 100% human on pasted text but 40% AI on an uploaded file. One educator told students she would subtract the percentage Pangram assigned from their grade, so a 30% AI score capped the work at 70%. That rule rewards students who make their prose less natural and can punish accurate writing.

The second consequence is assessment design. If a score changes with a graph's labels, an exported PDF's spaces, or a headline far from the sentence it flags, then the score is measuring something other than the learning the assessment is supposed to sample. That is a threat to [[assessment-validity|assessment validity]]. It argues for [[process-oriented-assessment|process-oriented assessment]]: drafts, revision histories, reflective notes, short oral explanations, in-class writing, or a documented audit trail that lets a student show their work. Assessment should ask what a student knows and can defend, not whether a proprietary classifier has assigned the right probability to their style. The investigation does not prove that every use of a detector is invalid, but it shows why a single score cannot carry the weight of a misconduct finding or a grade penalty.

The third consequence is equity. A detector trained on cleaned pre-2022 text treats dialect, technical register, citation style, and translation history as possible signals. Conway connects his own Hiberno-English constructions and the wider evidence about African and English-as-a-second-language writers to the same mechanism: a writer whose English differs from the training baseline can be closer to the flagged region without doing anything dishonest. Invisible formatting is also an accessibility issue. Speech-to-text users, students who submit through a learning management system, and students with neurodivergent writing patterns do not control all the features a detector may read. Detection policy should not put those students in a position where they must prove their authorship by producing a different kind of text. [[equity-in-ai-education|Equity in AI education]] requires that the burden of a probabilistic tool not fall hardest on the people least able to challenge it.

The fourth consequence is institutional [[governance|governance]] and [[educational-policy-ai|educational policy]]. Pangram's technical reports deserve credit for publishing enough for an outsider to test its claims. The investigation also found that marketing claims moved over time, that older benchmark results were featured while newer versions were not re-run on the same datasets, and that the company declined to answer some questions about human-written text after ChatGPT. Institutions should ask vendors for local validation, versioned results, false-positive rates on the population they serve, a named appeal route, and evidence about how formatting and file conversion affect scores. A procurement agreement that promises "no more false accusations" is not a substitute for those questions. Staff need [[ai-literacy|AI literacy]] about detectors, and students need a clear policy that says what evidence will be used and what counts as proof.

## What this means for practice

- **Instructors.** Do not use a Pangram score as proof of misconduct or as an automatic grade deduction. If you use a detector at all, treat a flag as a reason to look at drafts and talk with the student, not as a finding. Ask for version history or another independent form of evidence, and record how the file was exported.

- **Course and assessment designers.** Reduce reliance on a single opaque judgment by designing tasks that leave evidence of process and understanding. Drafts, revision notes, brief oral checks, in-class writing, and reflections on permitted AI use give you evidence that a detector cannot provide, while preserving room for students to use AI responsibly.

- **Administrators and assessment leaders.** Require local validation and clear limits before deploying a detector for integrity cases. Ask vendors about false positives by writing type, language background, file format, version, and time period, and publish an appeal process that does not require students to prove a negative. Do not let a score become the accusation by default.

- **Faculty developers and AI-literacy leads.** Teach the difference between a statistical estimate and proof of authorship. Show staff how digitization, PDF export, punctuation, and model version changes can move scores, and give them a workflow for reviewing flagged work that starts with context and ends with a documented human judgment.

- **Researchers and software developers.** Treat commercial detector accuracy claims as claims about a specific dataset and threshold, not stable properties of writing. Report subgroup false positives, version changes, and formatting sensitivity, and build tools so that a score can be audited, challenged, and compared with the evidence behind it.

## Limitations

- This is an investigative report by one journalist, not a published or peer-reviewed research study. It has no external ethics review, no preregistered protocol, and no independent replication.

- Its cases and most of its scans come from the author's own articles, which limits generalization. Its tests are varied and reproducible in part, but they do not establish the false-positive rate for the full population of students or for all types of academic writing.

- The mechanism involving an "era axis" is demonstrated in the author's own classifiers, not confirmed in Pangram's production model. The observable instability in Pangram's scans stands independently of whether that particular mechanism explains it.

- Pangram declined to answer several follow-up questions and did not provide its production model or the full benchmark data. Some claims about its evaluation therefore rest on model cards, public reports, and the company's statements rather than an independent audit.

- The examples of student experiences are reports from public posts and cannot be independently verified as occurring exactly as described. They illustrate the kinds of failure the technical tests make plausible, not a controlled prevalence estimate.

- The article discusses educational policy and assessment implications but does not measure whether detector use changes grading, misconduct findings, or learning outcomes in a particular institution.

## Citation

Conway, A. (2026). [*I spent three months investigating Pangram's false positives, built my own AI detector, and found more than I bargained for*](https://www.xda-developers.com/spent-three-months-investigating-pangram-building-own-ai-detector/). *XDA Developers*. (Investigative report, not a published or peer-reviewed research study.)
