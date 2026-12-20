---
title: "EmbedMy Lesson"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-13T14:50:00-05:00"
type: resource
summary: "O aplicație open-source și un conector pentru ChatGPT, Claude și Grok care transformă o lecție descrisă într-o activitate H5P jucabilă — oricare dintre cele 55 de tipuri de conținut — chiar în răspunsul din chat și returnează un fișier .h5p pentru Moodle sau WordPress."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

**EmbedMy Lesson** aduce autorarea H5P în interiorul unei conversații cu IA. Descrii un quiz, un video interactiv sau un scenariu ramificat, iar răspunsul conține o activitate funcțională care se joacă pe loc, plus un fișier `.h5p` pe care îl pui în Moodle, WordPress sau în orice alt site H5P. Rulează ca connector pentru ChatGPT, Claude și Grok; adresa pentru o conversație care acceptă conectori personalizați este `https://mcp.embed-my.org/mcp`.

## Ce poți face cu el

**Construiește o [[formative-assessment|verificare]] fără să instalezi H5P.** O activitate H5P are de obicei nevoie de un site H5P pe care să fie autorată. Aici activitatea este scrisă de conversație și construită în browser, așa că un quiz cu cinci întrebări, o sarcină de tip drag-the-words, un set de cartonașe de dialog sau o carte interactivă ajunge în răspuns fără nimic de găzduit. Aplicația cunoaște 55 H5P content types, le cere pe nume sau alege unul dintr-o descriere.

**Transformă-ți propriul material într-o activitate.** Punctul de plecare poate fi un subiect, un text lipit, un PDF sau un video de pe YouTube ori Vimeo. În cazul video, conversația nu se uită la clip: îi spui durata și ce spune, iar ea plasează întrebări la anumite momente, pe care le verifici apoi rulând activitatea.

**Du rezultatul în altă parte.** Fiecare card descarcă un pachet `.h5p` standard, așa că un artefact creat într-o conversație poate fi livrat prin [[learning-design|designul de curs]] propriu al instituției și prin LMS-ul ei.

**Iterează cerând.** „Fă a doua întrebare mai ușoară” produce un card nou cu activitatea modificată, nu o sesiune în editor.

## Pentru cine este

Profesori și designeri instrucționali care vor interactivitate în stil H5P, dar nu un server, o instalare de plugin sau un editor H5P de învățat. Se potrivește și oricui folosește deja [[generative-ai|IA generativă]] pentru materiale de lecție și vrea rezultatul într-un format portabil, nu într-un perete de text. O aplicație de chat care acceptă conectori este singura condiție prealabilă, iar acel abonament este costul real.

## Note și precauții

Este gratuit, cu licență MIT, și nu cere cont; site-ul spune că fișierele rămân pe dispozitiv și că serverul nu păstrează nimic, cu detalii pe pagina de confidențialitate. Afirmația despre eficiență — că aproximativ 70% dintr-o activitate este scrisă de construcția din browser, 1,730 de tokenuri față de 5,680 pentru aceeași lecție cerută direct — este măsurătoarea proprie a proiectului asupra ieșirii [[llm|modelului]], utilă ca orientare, nu ca benchmark. Întrebările generate sunt ale conversației, așa că fiecare activitate trebuie verificată înainte ca elevii să o întâlnească. Pachetele sunt construite cu bibliotecile H5P actuale și necesită Moodle 4.5.11, 5.0.7, 5.1.4 sau o versiune ulterioară, ori pluginul H5P pentru WordPress 1.17 sau ulterior. Site-ul nu este afiliat cu H5P Group.

## Concepte conexe

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
