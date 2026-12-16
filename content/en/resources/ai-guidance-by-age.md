---
title: "Compass Collaborative"
created: "2026-11-12T13:48:40-05:00"
updated: "2026-12-16T14:34:11-05:00"
type: resource
summary: "A Harvard Graduate School of Education initiative that connects research on AI and human development to practice, offering AI Guidance by Age (nine age bands from 0–2 to 26–40) and Explore the Evidence, a map of 1,965 papers on how people learn and develop with AI."
url: https://compass.gse.harvard.edu/
author: "Compass Collaborative, Harvard Graduate School of Education"
author_url: https://compass.gse.harvard.edu/
resource_type: [research collection, ebook or guide, collection of tools]
access: [free]
last_verified: "2026-12-15"
foundations: [ai-literacy]
pedagogy: [metacognition, cognitive-psychology]
technology: [generative-ai]
audience: [parents and families, instructors, administrators, learners, policymakers, researchers]
level: [preschool, primary education, secondary, higher ed, adult learning]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-12"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation]
connected_concepts: [ai-literacy, cognitive-psychology, early-childhood-elementary-ai-education, parents-and-families, metacognition, limitations-in-aied-research, k-12, adult-learning]
---

Compass Collaborative is a Harvard Graduate School of Education initiative that turns research on learning and human development into guidance for the AI era. Two resources on the site answer different questions: [AI Guidance by Age](https://compass.gse.harvard.edu/explore/) asks what AI might mean for a particular capacity at a particular age, while [Explore the Evidence](https://compass.gse.harvard.edu/explore-the-evidence/) maps what the research has actually studied.

## What you can do with it

**AI Guidance by Age.** Most AI guidance for education is written for one age or one role and quietly assumes a generic learner. This guide fixes an age band and a developmental capacity, then asks what is developing, what AI research exists, and how AI might help or hinder. A reader picks a role (caregiver, [[k-12]] or higher-education educator, [[administrator]], workforce educator, student, researcher or policymaker), then a developmental domain and an age band. The ten domains run from cognitive foundations, knowledge and understanding, and reasoning and [[metacognition]] through language and literacy, numeracy, [[creativity]], agency and motivation, emotion, social understanding and interaction, to relationships. The bands run from 0–2 to 26–40.

Each entry has the same shape: a quick take, numbered recommendations, the developmental processes and milestones research establishes for that age, and the speculative sections on how AI might hinder or help, followed by further reading. A worked example at 15 to 17 for reasoning and metacognition asks the teen for a first attempt and a stated confidence level before allowing AI, then has them use [[ai-feedback-quality|AI feedback]] on their own draft to find missing evidence or weak warrants. Entries can be downloaded as a PDF.

**Explore the Evidence.** This map covers 1,965 open-access English-language papers from top-10%-CiteScore journals, published from 2022 to December 2026, that study how people of different ages learn or develop in interaction with AI. Each paper is assigned one of 13 developmental domains and one or more age bands, so the map can be viewed by topic, age or year; it is updated quarterly, with a white paper documenting the method.

Its findings are as telling for what is absent as for what is there:

- **University-age learners dominate.** 80% of the papers include 18- to 25-year-olds, while only 8.5% include children under 12. Fewer than 50 papers include children aged 3 to 5, and just four include children under 3, all on social robots or tablets.
- **Workplace learners are largely absent.** Only 6% of papers are limited to adults over 25, about a quarter of those concern educators, and about 2% study people learning AI on the job in other professions.
- **Topics cluster.** Almost two-thirds of papers focus mainly on reasoning and metacognition, language and literacy, or agency and motivation. Relationships, morality and identity account for 4% of papers; just 13 of those include anyone under 18, and only two of the 322 papers that include 12- to 17-year-olds focus mainly on relationships.
- **Growth follows existing strengths.** Annual output grew about ninefold from 2022 to 2026, with more than 850 papers in 2026. Papers including 18- to 25-year-olds rose about elevenfold, while papers including anyone under 18 roughly quadrupled. Fifty-three of 269 venues publish 73% of those papers.

## Who it is for

Early childhood and [[k-12]] educators deciding what to allow at which age; [[parents-and-families|parents and caregivers]] looking for a defensible line rather than a rule of thumb; administrators and policymakers who need the developmental argument in one place. Researchers, funders and evaluators can use the evidence map to see where the field is thin and where a claim about "students" rests only on university samples. Faculty developers and higher-education leaders can also use it to check how far findings from their settings generalize.

## Notes and caveats

The guidance is explicit about its own status. Its authors call the entries hypotheses built by abductive reasoning from established [[developmental-psychology|developmental science]] plus early, often small, AI research. It is not conclusive guidance, because systematic evidence on how AI shapes a developing mind may take a decade. The recommendations are design prompts, not tested interventions, and the age-band structure imposes a coarse grid on development that varies within bands, across cultures and across contexts.

The evidence map has its own bounds. Its corpus is open-access English-language papers in journals ranked in the top 10% of their Scopus subject area by CiteScore, plus 25 papers from the Stanford SCALE review, so paywalled and non-English research does not enter in the same proportions. The journal ranking is a blunt quality proxy. Most papers touch several domains, each is assigned to a primary one, and papers are counted in every applicable age band (1,965 papers produce 3,177 placements). About 40 of the studies are systematic reviews or meta-analyses, each counted as one paper.

The framing worth carrying into practice is the site's own: keep the loop human, then work out where AI fits inside it, rather than putting a human checkpoint inside a loop that belongs to the machine. That is the same concern the research records as [[cognitive-offloading|offloading]] risk when a tool takes over the part of the task that was doing the developmental work. The site also hosts a 12-week online certificate, Developmental by Design, and a Visible & Invisible AI series.
