---
title: "Learnoids"
created: "2026-12-22T11:10:00-05:00"
updated: "2026-12-22T11:10:00-05:00"
type: resource
summary: "A free browser demo from the Center for Curriculum Redesign that generates synthetic student profiles on the Big Five traits and exports them as CSV for simulation and prototyping."
url: https://learnoids.ccred.tech/
author: "Center for Curriculum Redesign"
author_url: https://curriculumredesign.org/
resource_type: [application]
access: [free]
last_verified: "2026-12-22"
foundations: [ai-education]
technology: [simulating-students, student-modeling]
methods: [research-methods-aied, ai-ed-evaluation]
ethics: [privacy, bias-mitigation]
audience: [researchers, educational technology developers, learning analytics designers]
level: [k 12, higher ed]
connected_articles: [fadel-learnoids-one-million-synthetic-students-2022]
connected_concepts: [simulating-students, student-modeling, research-methods-aied, ai-ed-evaluation, privacy]
connected_faqs: [making-simulated-students-behave-like-learners]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
---

The [Learnoids site](https://learnoids.ccred.tech/) is a public research demo from the Center for Curriculum Redesign. It generates synthetic student profiles from the Big Five personality traits and lets a visitor download the result as a CSV for [[simulating-students|synthetic student]] prototyping.

## What you can do with it

The Profile Foundation section turns five traits and three levels (Low, Medium, High) into 243 archetypes. A visitor can move the band cutpoints and population split, set a random seed, and generate a table of synthetic profiles; optional controls add an age distribution and gender split. The interface labels presets for Lab Scale (roughly 243 to 2,430 records), Pilot Scale (about one million), and Full Scale (about sixteen million). During verification the Lab preset rendered a 243-row preview and exposed a Download CSV button; the work happens in the browser with no account. The Big Five Distributions section presents research prompts and planned visualizations rather than a finished data tool.

## Who it is for

Education researchers, learning analytics designers, and educational technology developers can use the profile generator to make synthetic cohorts for early prototyping, demonstrate how distribution choices change a sample, or teach about [[student-modeling|learner models]] and [[research-methods-aied|research methods in AI education]]. It is not a tutoring system or an assessment instrument.

## Notes and caveats

The demo is free to use, but no source repository or license is published on the site, so it is not open source as far as can be verified. The related 2022 report says its data, simulation code, and demo were available by contacting CCR. The profiles are fictional and encode trait assumptions; they are not evidence of learning, and the site's description of "scientifically validated" profiles is the project's own framing. Use the generated data for prototyping and [[privacy|privacy]]-preserving exploration, not for predicting real students or labeling people.

## Connected Concepts

[[simulating-students]], [[student-modeling]], [[research-methods-aied]], [[ai-ed-evaluation]], [[privacy]]
