---
title: "Knowledge Spaces"
type: resource
summary: "Un set gratuit, licențiat MIT, de zece Claude Code Agent Skills care transformă materialele unui curs într-un graf de cunoștințe din Teoria spațiilor de cunoaștere, evaluări adaptive și planuri de instruire personalizate."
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
updated: "2026-11-28T18:30:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

**Knowledge Spaces** este un set de zece Claude Code Agent Skills de la Vanderbilt Data Science Institute, care implementează o conductă completă a Teoriei spațiilor de cunoaștere pe materialele proprii ale unui curs. Dă-i o fișă a cursului, un manual sau un document de standarde, iar abilitățile extrag elemente atomice de cunoștințe, propun relații de prerechizit, construiesc stările de cunoștințe fezabile și apoi folosesc această structură pentru evaluare adaptativă și planificarea instruirii. Rezultatul este un [[knowledge-graph|graf de cunoștințe]] în JSON.

## Ce poți face cu el

Patru faze organizează abilitățile. Analiza domeniului extrage elemente și descompune obiectivele de învățare; construcția structurii construiește relația de prerechizit și enumeră stările fezabile, marginile și traseele de învățare; aplicarea acoperă evaluarea adaptativă cu BLIM sau PoLIM, generarea personalizată de materiale și planificarea cursurilor just-in-time; întreținerea actualizează structura când [[curriculum-design|curriculumul]] se schimbă. O abilitate de validare verifică proprietățile matematice și educaționale înainte ca structura să fie folosită. Proiectul ancorează conducta în Teoria spațiilor de cunoaștere, KST bazată pe competențe, Analiza formală a conceptelor și Designul centrat pe dovezi, cu o bibliografie de peste 60 de referințe.

## Pentru cine este

Cadre didactice care vor să vadă structura de prerechizite din spatele unui curs, [[learning-design|designeri instrucționali]] care construiesc trasee [[adaptive-learning|adaptive]] și dezvoltatori care au nevoie de un model principial, nu de etichetare ad hoc. Cercetătorii pot folosi conducta pentru a genera structuri de studiu, dar ar trebui să trateze grafurile rezultate ca ipoteze, nu ca modele de domeniu validate.

## Note și precauții

Depozitul este licențiat MIT și poate fi clonat liber, dar nu este un instrument autonom: necesită Claude Code CLI și Python 3.9 sau mai nou, iar folosirea abilităților consumă din utilizarea modelelor Anthropic, așa că software-ul este gratuit, dar inferența nu. Claude acționează ca expert de domeniu când propune prerechizite, iar abilitatea de validare verifică proprietăți matematice și educaționale interne, nu dacă acele relații sunt corecte pentru un anumit curriculum; un cadru didactic tot trebuie să revizuiască graful. Proiectul este tânăr — trei commituri, nicio versiune lansată și 35 de stele și 5 forkuri la verificarea din 27 noiembrie 2026 —, iar propriile note de contribuție listează validarea empirică pe date reale de studenți și integrarea cu LMS ca lucrări încă de făcut.

## Concepte conexe

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|designul curriculumului]], [[intelligent-tutoring]]
