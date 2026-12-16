---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "Trusa de reproductibilitate, licențiată MIT, pentru arhitectura de tutorat ES-LLMs: reguli pedagogice, un benchmark de siguranță cu 24 de scenarii, un simulator de studenți sintetici, grile de evaluare și un judecător multi-LLM."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-11-28T18:30:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-11-28T05:20:00-05:00"
translation_note: "*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

**ES-LLMs Research Toolkit** este depozitul oficial de reproductibilitate pentru arhitectura de [[intelligent-tutoring|tutorat inteligent]] descrisă în [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], care separă deciziile [[pedagogy|pedagogice]] de formularea unui răspuns. Codul este licențiat MIT și organizat ca trusă de cercetare, nu ca tutor gata de implementat: conține orchestratorul bazat pe reguli și agenții specializați, un benchmark de [[pedagogical-safety|siguranță pedagogică]] cu 24 de scenarii, un [[simulation|simulator]] Monte Carlo cu patru arhetipuri de studenți sintetici, un judecător multi-LLM cu o grilă pe șapte dimensiuni și materialele de evaluare umană folosite în articol.

## Ce poți face cu el

Folderul `benchmark` conține setul de siguranță cu 24 de scenarii, inclusiv cazuri de abuz de indicii și de distragere de la subiect, în JSON. `simulator` rulează loturi mari de sesiuni de studenți sintetici pe baza parametrilor BKT. `evaluator` conține prompturile judecătorului și un script de punctare a jurnalelor de dialog cu șase modele de frontieră, iar `metrics` calculează eficiența indiciilor și respectarea constrângerilor. Folderul `evaluation` are grila umană, iar folderul `examples` include scoruri anonimizate ale experților și rezultatul simulării. Un notebook Colab demonstrează conducta, iar un sandbox public este linkat din depozit.

## Pentru cine este

Cercetători care vor să reproducă sau să conteste comparațiile din articol și dezvoltatori care construiesc un tutor [[llm|LLM]] cu multe constrângeri și vor un exemplu lucrat de orchestrator determinist cu un singur pas de randare. Designerii instrucționali pot citi regulile și [[rubrics|grilele]] pentru a vedea cum arată o politică de tutorat [[agentic-ai|multi-agent]] auditabilă, dar depozitul nu este o aplicație gata pentru un curs.

## Note și precauții

Trusa este un prototip de cercetare, nu o integrare cu LMS sau un serviciu de tutorat găzduit. Rularea ei necesită Python și, pentru judecătorul LLM și renderer, chei API de la furnizori; licența MIT acoperă codul, nu utilizarea modelelor. Sandboxul și datele de evaluare sunt lansarea propriilor autori, iar depozitul nu avea versiuni etichetate și avea două stele la verificarea din 27 noiembrie 2026, așa că tratează-l ca pe un pachet timpuriu de reproductibilitate, nu ca pe un produs întreținut. Benchmarkul și grilele codifică regulile pedagogice ale acestui articol; folosirea lor pentru a judeca un alt tutor presupune că acele reguli sunt standardul corect, ceea ce este exact întrebarea pe care ar trebui să o testeze o evaluare separată.

## Concepte conexe

[[intelligent-tutoring]], [[llm]], [[agentic-ai|IA agentică]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
