---
title: "Knowledge Spaces"
type: resource
summary: "En gratis suite med MIT-licens bestående af ti Claude Code Agent Skills, der forvandler kursusmaterialer til en vidensgraf efter Knowledge Space Theory, adaptive evalueringer og personlige undervisningsplaner."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Automatisk maskinoversættelse af denne engelske side, der endnu ikke er blevet gennemgået af en modersmålstalere.*

**Knowledge Spaces** er en suite af ti Claude Code Agent Skills fra Vanderbilt Data Science Institute, der implementerer en komplet Knowledge Space Theory-pipeline over et kursus' egne materialer. Giv den en pensumplan, en lærebog eller et standarddokument, og færdighederne udtrækker atomare videnselementer, foreslår forudsætningsrelationer, konstruerer de mulige vidensstater og bruger derefter den struktur til adaptiv evaluering og undervisningsplanlægning. Outputtet er en [[knowledge-graph|vidensgraf]] i JSON.

## Hvad du kan gøre med det

Fire faser organiserer færdighederne. Domæneanalyse udtrækker elementer og nedbryder læringsmål; strukturopbygning bygger forudsætningsrelationen og opregner realiserbare stater, fringes og læringsveje; anvendelse dækker adaptiv evaluering med BLIM eller PoLIM, personlig materialegenerering og just-in-time-planlægning af forelæsninger; vedligeholdelse opdaterer strukturen, når et [[curriculum-design|pensum]] ændres. En valideringsfærdighed kontrollerer matematiske og pædagogiske egenskaber, før strukturen bruges. Projektet forankrer pipelinen i Knowledge Space Theory, kompetencebaseret KST, Formal Concept Analysis og Evidence-Centered Design med en bibliografi på mere end 60 referencer.

## Hvem det er til

Undervisere, der vil se den forudsætningsstruktur, der ligger bag et kursus, [[learning-design|læringsdesignere]], der bygger [[adaptive-learning|adaptive]] forløb, og udviklere, der har brug for en principfast model i stedet for ad hoc-tagging. Forskere kan bruge pipelinen til at generere strukturer til undersøgelse, men bør behandle de resulterende grafer som hypoteser snarere end validerede domænemodeller.

## Noter og forbehold

Repositoriet har MIT-licens og er gratis at klone, men det er ikke et selvstændigt værktøj: det kræver Claude Code CLI og Python 3.9 eller nyere, og brugen af færdighederne forbruger modelkapacitet hos Anthropic, så softwaren er gratis, mens inferensen ikke er. Claude fungerer som domæneekspert, når den foreslår forudsætninger, og valideringsfærdigheden kontrollerer interne matematiske og pædagogiske egenskaber, ikke om relationerne er korrekte for et bestemt pensum; en underviser skal stadig gennemgå grafen. Projektet er ungt — tre commits, ingen udgivelser og 35 stjerner og 5 forks ved kontrol den 27. november 2026 — og dets egne bidragsnoter opregner empirisk validering mod reelle studerendedata og LMS-integration som arbejde, der stadig mangler.

## Relaterede begreper

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|læseplansdesign]], [[intelligent-tutoring]]
