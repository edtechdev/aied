---
title: "Galerie Luddy pro výuku s AI"
type: resource
summary: "Kurátorovaný index Akeshy Hortonové s nástroji pro výuku s AI, vytvořenými pro učitele a studenty Luddy School na Indiana University: konzultant pro audit kurzu, strukturovaná aktivita s odpovědí AI, jedenáct pluginů pro Canvas, šestiměsíční program pro učitele a příručky, každý s živou stránkou a většina se zdrojovým kódem."
url: https://akesha.github.io/gallery/
source_code: https://github.com/akesha
author: "Akesha Horton"
author_url: https://akesha.github.io/drkesha/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-28"
foundations: [ai-literacy, curriculum-design]
pedagogy: [reflection]
assessment: [process-oriented-assessment]
technology: [generative-ai, conversational-ai]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_concepts: [educational-development, ai-literacy, teacher-ai-competency, curriculum-design, process-oriented-assessment, academic-integrity, feedback, reflection, generative-ai]
connected_faqs: [faculty-development-ai, faculty-ai-competencies, redesign-assessment-ai-era]
connected_resources: [ai-infused-assignment-playbook, master-instructional-design]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/luddy-ai-teaching-gallery
source_updated: "2026-11-28T17:08:50-05:00"
translation_note: "*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent

---


*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

**Galerie Luddy pro výuku s AI** je kurátorovaný index práce s AI, kterou Akesha Horton vytvořila pro učitele a studenty Luddy School of Informatics, Computing, and Engineering na Indiana University. Mísí běžící programy, funkční nástroje, prototypy a osobní projekty a výuková podmnožina je ta část, kterou může čtenář uvést do praxe. Každá položka otevírá živou stránku a většina nástrojů je publikována jako samostatná úložiště pod [github.com/akesha](https://github.com/akesha), místo aby na ně galerie odkazovala.

## Co s ní můžete dělat

Nejsilnější položkou pro [[learning-design|návrh kurzu]] je **Luddy Course Coach** ([course-coach-2ms.pages.dev](https://course-coach-2ms.pages.dev/)), konzultant AI, který provede audit jednoho kurzu za zhruba 45 minut. Rozřazuje každý hodnocený prvek na *Bedrock*, práci, kterou musí student zvládnout bez pomoci, a *Signature*, práci, kde je AI spolupracovníkem, a každý pak hodnotí z hlediska rizika nahrazení AI. Zátěžově testuje velké projekty proti líné AI a proti důvtipnému studentovi a končí Strategic Audit Report s formulacemi o statusu AI připravenými ke vložení pro každé zadání. Stránka uvádí, že každou známku schvaluje člověk, že se nepoužívá žádný detektor AI a že nástroj funguje v rámci datových pravidel IU.

**DAIL** ([akesha.github.io/dail](https://akesha.github.io/dail/)) je protějšek pro studenty: strukturovaný audit jedné odpovědi AI, v němž student nejprve vysloví vlastní odpověď, postaví promyšlený [[prompt-engineering|prompt]], označí, co výstup vystihl správně a co špatně, ohodnotí ho a přepracuje. Exportuje „AI Use Note“, který zaznamenává, co student přijal a co odmítl, takže jde o záznam [[process-oriented-assessment|procesu]], nikoli o skóre, a o konkrétní cestu k [[ai-literacy|gramotnosti v oblasti AI]].

Galerie **pluginů pro Canvas** ([akesha.github.io/canvasplugins](https://akesha.github.io/canvasplugins/), zdroj: [akesha/canvasplugins](https://github.com/akesha/canvasplugins)) obsahuje jedenáct jednostránkových HTML nástrojů — týdenní rozvrh, graf pracovního postupu, sprint board, kalibraci odhadů, retrospektivu. Každý z nich něco spočítá z toho, co student zadal, a vrátí mu to, dokud se práce ještě dá změnit, a žádný nic neukládá mimo studentův prohlížeč.

Na straně učitelů stojí **100 Days of #AIinED** ([akesha.github.io/100daysofAIinED](https://akesha.github.io/100daysofAIinED/), zdroj: [akesha/100daysofAIinED](https://github.com/akesha/100daysofAIinED)), šestiměsíční [[educational-development|program učení pro učitele]] od října do března s dubnovou přehlídkou, který obhajitelné rozhodnutí AI *nepoužít* počítá za správné dokončení. Vedle něj stojí tři příručky: terénní příručka s vestavěným asistentem otázek a odpovědí, centrum důkazů pro učitele informatiky a retrospektiva nad 176 učitelskými blogovými příspěvky.

Studentské nástroje pokrývají nácvik AI hraní rolí pro profesní rozhovory ([akesha/scenario](https://github.com/akesha/scenario)), tutora postaveného tak, aby odpověď odmítl, a výukové lekce v prohlížeči pro terminál a Git.

## Pro koho je určena

Pro učitele a návrháře výuky, kteří rozhodují, čeho se má AI v jednom kurzu dotknout, a pro specialisty na rozvoj akademických pracovníků, kteří vedou kohortový program, nikoli jednohodinový workshop. Studentské nástroje se hodí ke kurzu, jehož cílem je [[evaluative-judgment|úsudek]] o výstupu AI, nikoli plynulost s modelem.

## Poznámky a upozornění

- **Přehlídka, ne produktová řada.** Galerie to říká sama: některé položky jsou běžící programy, některé funkční nástroje, některé prototypy s atrapovými daty. Tarotová aplikace, vision board a hudební videa na stejné stránce jsou osobní práce.
- **Žádná licence, téměř žádné přijetí.** Podle stavu k 28. listopadu 2026 výuková úložiště neuvádějí licenci a nevykazují žádné hvězdy; licenci MIT má v účtu jen jedno úložiště. Veřejný kód je čitelný, ale není licencován k opětovnému použití.
- **Dílo jednoho návrháře.** Není to udržovaný ekosystém s kanálem podpory a položky kolísají mezi vydanými nástroji a prototypy.
- **Tvrzení o shodě jsou autorčina.** Na stránkách se objevuje „WCAG 2.2 AA“, „v souladu s datovou politikou IU“ a „žádné detektory AI, nikdy“; žádné z nich není nezávisle auditováno.
- **Course Coach radí, nedokládá.** Nemůže ukázat, že redesign zlepšuje učení, a jeho doporučení dědí to, co říkají přiložené materiály pro [[assessment|hodnocení]].
- **Některé položky jsou za přihlášením.** Syllabus Studio vyžaduje přihlášení IU, takže čtenáři mimo univerzitu vidí jen popis.
