---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Constructor de cursuri cu sursă deschisă, găzduit propriu, care transformă un subiect sau documente încărcate în lecții, exerciții, un tutore fundamentat și interfețe generate pe loc cu OpenUI."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Traducere automată acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

**SkillNet** este un sistem de cursuri adaptiv cu [[open-source|sursă deschisă]] din proiectul ANFAIA, publicat sub Apache 2.0 și rulat pe propria ta infrastructură cu Docker. Îi dai un subiect sau încarci material PDF, DOCX, Markdown sau TXT; el construiește un curs cu lecții și exerciții, îl dotează cu un tutore care recuperează sursele înscrise și returnează proveniența, și înregistrează înscrieri, încercări și stăpânire. Site-ul etichetează versiunea ca fiind în dezvoltare.

## Ce poți face cu el

Partea distinctivă este interfața. SkillNet compune fiecare experiență de învățare cu [OpenUI](https://github.com/thesysdev/openui), un framework de UI generativ al cărui OpenUI Lang este un format compact, orientat spre streaming, pentru marcaj de interfață emis de model; o bibliotecă de componente este transformată în instrucțiuni de prompt, iar un renderer desenează rezultatul pe măsură ce sosesc tokenii. SkillNet fixează pachetele reale, `@openuidev/react-lang@0.2.9` și `@openuidev/lang-core@0.2.10`, la versiuni exacte, generează promptul din propriul catalog de componente frontend într-o etapă de build și randează dialectul returnat peste componente pe care le înregistrează singur. Documentul de adaptare ține stratul reactiv oprit: fără furnizor de instrumente, fără acțiuni, fără actualizări de stare care se întorc la model, așa că interfețele variază de la un cursant la altul dar nu conversează între ele. Componentele de învățare vin dintr-un subset fixat din Didact, o bibliotecă de componente React construită pentru instruire. Când furnizorii sunt configurați, generează și podcasturi, infografice, prezentări de diapozitive și videoclipuri narate, iar un API REST plus adaptoare opționale A2A și MCP permit altor instrumente să îl controleze.

## Pentru cine este

Echipe de [[adaptive-learning|învățare adaptivă]] care vor să inspecteze și să găzduiască întregul stack în loc să apeleze un API; instructori și designeri de cursuri care preferă să încarce propriile materiale decât să pornească de la un model gol; și dezvoltatori interesați de [[generative-ai|UI generativă]] ca model de lucru, deoarece acesta este un produs de învățare publicat care randează interfețe generate de model și nu text generat de model. Se potrivește și pentru onboardingul organizațional, pe care site-ul îl listează alături de săli de clasă și studiu individual.

## Note și precauții

Găzduirea proprie este modelul de acces: software-ul este gratuit, dar inferența modelului o plătești tu, printr-un furnizor compatibil OpenAI sau un model local. OpenUI este la un API 0.2.x despre care propriii integratori se așteaptă să se strice, motiv pentru care SkillNet fixează versiuni exacte și ține un test de derivă. Stratul reactiv oprit este o limită reală pentru [[personalized-learning|personalizare]]: sistemul poate schimba ce interfață vede un cursant, nu îl poate lăsa să acționeze prin ea și să trimită asta înapoi. Formularea site-ului este că generarea bună de experiențe interactive este încă scumpă și lentă, iar cele mai timpurii exemple sunt demonstrații și nu o capacitate generală.

## Concepte conexe

- [[generative-ai|IA generativă]]
- [[adaptive-learning|Învățare adaptivă]]
- [[personalized-learning|Personalizare]]
- [[open-source|Sursă deschisă]]
