---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Terenski vodič za nastavnike o izradi statične obrazovne stranice uz AI pomoćnika za programiranje: četiri Markdown datoteke s uputama za dizajn, sigurnost, privatnost studenata i popravak, uz knjižnicu vještina pripremljenih za agente i paket za preuzimanje."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-12-09T22:45:00-05:00"

---


*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

**Vibe-Coding Center** besplatan je terenski vodič Miguela Guhlina za [[teacher-role|nastavnika]] koji želi [[vibe-coding|vibe kodirati]] malu statičnu obrazovnu stranicu s AI pomoćnikom za programiranje — izlaznu karticu, kviz, razredni portfolio — a da pritom ne objavi izloženi API ključ ili podatke studenata.

## Što možete raditi s njim

Četiri datoteke s uputama nose smjernice: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` i noviji četvrti vodič, Vibe-Code Rescue, za stabilizaciju projekta koji se stalno kvari. Preuzmite ih u korijen projekta uz ispunjen `PROJECT_BRIEF.md` koji bilježi što gradite i kome služi, zatim zamolite pomoćnika da pročita i primijeni sve četiri; vodič izričito kaže da prisutnost nije aktivacija, pa se datoteke moraju imenovati u zahtjevu. Čitljivi vodiči objašnjavaju svaku od njih, uključujući šetnju „četiri provjere prije dijeljenja“: prikupite manje podataka o studentima, pregledajte izloženi API ključ, prilagodite dizajn alata njegovu zadatku učenja te reproducirajte i popravite programsku grešku prije nego povjerujete popravku.

Uz vodiče stoji knjižnica od 25 vještina za višekratnu upotrebu koje pokrivaju radne postupke učenja, pisanja, dokazivanja i razvoja aplikacija, a svaka je dostavljena kao Markdown s uputom za postavljanje i uputom za upotrebu, uz konceptualne skice i hero ilustracije koje predlažu, a ne isporučuju gotove aplikacije. Svaka se vještina može izraditi i unutar projekta kao vještina agenta. Cijeli paket sadrži četiri istaknuta vodiča, 29 datoteka vještina pripremljenih za agente računajući i same vodiče, SecureVCC referentne datoteke i datoteke podrijetla, primjere pokazivača za AGENTS.md i CLAUDE.md, hero grafiku i oba vizualna objašnjenja te izvorni kod stranice sa skriptama za pregled izvora i ponovnu izgradnju. Uz preuzimanje ide SHA-256 manifest, a za čitanje nije potreban račun.

Popratna stranica [primjera EduSynth Huba](https://mguhlin.github.io/funquiz/examples.html) prikazuje rezultate kao radne statične alate, a ne snimke zaslona: generator izlaznih kartica koji piše pitanje na odabranoj razini SOLO taksonomije, studentski portfolio koji je jedna HTML datoteka na GitHub Pages i pretraživa knjižnica izvora za stručno usavršavanje — sve radi na strani klijenta bez prijave u LMS.

## Za koga je

Nastavnici i [[learning-design|dizajneri nastave]] u [[k-12|K-12]] i [[higher-ed|visokom obrazovanju]] koji mogu opisati alat koji žele i voljni su provjeriti što je pomoćnik proizveo. Odgovara i odjelu koji želi jedan zajednički kontrolni popis prije nego bilo tko objavi alat namijenjen studentima, te nastavnicima koji podučavaju [[ai-literacy|pismenost o umjetnoj inteligenciji]] kroz izradu, a ne kroz kritiku.

## Napomene i upozorenja

Centar je smjernica, a ne proizvod za sukladnost: vodič za obrazovnu sukladnost razdvaja inženjerske mjere zaštite od pravnog pregleda i odobrenja škole, pa inženjerski pregled ne zamjenjuje ni jedno ni drugo. Sigurnosni vodič traži dokaze iz izvora i sigurne sintetičke testove, umjesto da skriveni gumb, funkcionalnu prijavu ili čisto izvješće skenera smatra dokazom da su privatni podaci zaštićeni. Ponovna izgradnja objavljenih HTML stranica traži Python i ovisnost navedenu u `requirements.txt`, što je ovisnost izgradnje, a ne ovisnost posjetitelja. Repozitorij je pod MIT licencijom, dok umjetnička djela trećih strana i povezani projekti zadržavaju vlastite uvjete, dokumentirane u `CREDITS.md`; stranica profinjenost dizajna pripisuje projektu unslop Damira Sokolovskog pod licencijom CC BY 4.0.
