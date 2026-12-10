---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Terénna príručka pre vzdelávateľov o stavaní statickej vzdelávacej webovej stránky s asistentom na kódovanie: štyri inštrukčné súbory Markdown pre dizajn, bezpečnosť, súkromie študentov a opravu, plus knižnica zručností pripravených pre agentov a stiahnuteľný balík."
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
translation_note: "Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom."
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


*Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom.*

**Vibe-Coding Center** je bezplatná terénna príručka Miguela Guhlina pre [[teacher-role|učiteľa]], ktorý chce pomocou [[vibe-coding|vibe codingu]] vytvoriť malú statickú vzdelávaciu stránku s asistentom na kódovanie — výstupný lístok, kvíz, triedne portfólio — bez toho, aby s ňou odoslal odhalený kľúč API alebo údaje študentov.

## Čo s tým môžete robiť

Štyri inštrukčné súbory nesú usmernenie: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` a novší štvrtý sprievodca Vibe-Code Rescue na stabilizáciu projektu, ktorý sa stále láme. Stiahnite ich do koreňa projektu vedľa vyplneného `PROJECT_BRIEF.md`, ktorý zaznamenáva, čo staviate a komu to slúži, a potom požiadajte asistenta, aby prečítal a použil všetky štyri; príručka je výslovná v tom, že prítomnosť nie je aktivácia, takže súbory treba v požiadavke pomenovať. Čitateľné príručky vysvetľujú každý z nich vrátane prehliadky „štyri kontroly pred zdieľaním“: zbierajte menej údajov o študentoch, skontrolujte odhalený kľúč API, prispôsobte dizajn nástroja jeho učebnej úlohe a reprodukujte a opravte chybu skôr, než uveríte oprave.

Vedľa príručiek stojí knižnica 25 opakovane použiteľných zručností pokrývajúcich pracovné postupy učenia, písania, dôkazov a vývoja aplikácií, každá dodaná ako Markdown s promptom na nastavenie a promptom na použitie, plus koncepčné náčrty a hero ilustrácie, ktoré hotové aplikácie naznačujú, a nie dodávajú. Každú zručnosť možno v projekte vytvoriť aj ako zručnosť agenta. Kompletný balík obsahuje štyri predstavené príručky, 29 súborov zručností pripravených pre agentov vrátane samotných príručiek, referenčné a provenienčné súbory SecureVCC, príklady ukazovateľov pre AGENTS.md aj CLAUDE.md, hero grafiku a oba vizuálne vysvetľovače a zdrojový kód stránky so skriptami na kontrolu zdrojov a prestavbu. Vedľa stiahnutia je manifest SHA-256 a čítanie nevyžaduje účet.

Sprievodná stránka [príkladov EduSynth Hub](https://mguhlin.github.io/funquiz/examples.html) ukazuje výsledky ako funkčné statické nástroje, nie ako snímky obrazovky: generátor výstupných lístkov, ktorý píše otázku na zvolenej úrovni taxonómie SOLO, študentské portfólio, ktoré je jediným HTML súborom na GitHub Pages, a prehľadateľná knižnica zdrojov profesijného rozvoja, všetko bežiace na strane klienta bez prihlásenia do LMS.

## Pre koho je určený

Učitelia a [[learning-design|inštrukční dizajnéri]] v [[k-12|K-12]] a vo [[higher-ed|vysokom školstve]], ktorí dokážu opísať nástroj, aký chcú, a sú ochotní skontrolovať, čo asistent vytvoril. Hodí sa aj pre katedru, ktorá chce jeden zdieľaný kontrolný zoznam predtým, než niekto zverejní nástroj pre študentov, a pre učiteľov, ktorí učia [[ai-literacy|AI gramotnosť]] budovaním, nie kritikou.

## Poznámky a upozornenia

Centrum je usmernenie, nie produkt súladu: vzdelávacia príručka oddeľuje inženýrske záruky od právnej kontroly a školského povolenia, takže inženýrska kontrola nenahrádza ani jedno. Bezpečnostná príručka žiada dôkazy zo zdrojového kódu a bezpečné syntetické testy namiesto toho, aby skryté tlačidlo, fungujúce prihlásenie alebo čistý výstup skenera považovala za dôkaz, že súkromné informácie sú chránené. Prestavba publikovaných HTML stránok vyžaduje Python a závislosť uvedenú v `requirements.txt`, čo je závislosť zostavenia, nie závislosť návštevníka. Repozitár má licenciu MIT, kým diela tretích strán a prepojené projekty majú vlastné podmienky zdokumentované v `CREDITS.md`; stránka pripisuje zušľachtenie dizajnu projektu unslop od Damir Sokolovsky pod CC BY 4.0.
