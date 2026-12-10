---
title: "Knižnica promptov pre eLearning a ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Dve úložiská Sunila Iyera pre inštrukčný dizajn: knižnica 22 kopírovateľných promptov AI, každý označený teóriou učenia, ktorú aplikuje, a ActionMap Prompt Studio, prehliadačový nástroj, ktorý premieňa cieľ výkonu a SOP na JSON prompt a vykreslí odpoveď modelu v pevnej prístupnej škrupine."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom.*

**Knižnica promptov pre eLearning** je úložisko na GitHub od Sunila Iyera, ktoré zbiera [[prompt-engineering|prompty AI]] napísané pre inštrukčných dizajnérov, vývojárov eLearningu a manažérov projektov L&D. 22 súborov promptov leží v 7 priečinkoch kategórií — [[learning-design|inštrukčný dizajn]], tvorba obsahu, Articulate Storyline a Rise, hodnotenie, riadenie projektov, QA a revízia a médiá tvorené AI. Každý súbor je blok na skopírovanie a vloženie s náhradníkmi v hranatých zátvorkách a každý uvádza [[learning-theories|teóriu učenia]], ktorú aplikuje; sprievodný referenčný dokument uvádza 60 teórií v 6 rodinách. Autorovo stanovisko je, že všeobecné prompty dávajú obsah, ktorý vyzerá ako výučbový, no nie je zakorenený v tom, ako sa ľudia učia, a že označenie každého promptu pomenovanou teóriou je to, čo robí súbor použiteľným.

**ActionMap Prompt Studio** je prehliadačový spoločník toho istého autora na adrese [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Preberá cieľ výkonu a zdrojovú procedúru, vyberá primárnu a sekundárnu teóriu z toho istého súboru 60 teórií a zostavuje hlavný prompt, ktorého výstup je obmedzený na JSON. Prompt sa ručne skopíruje do Gemini, Claude alebo [[generative-ai|ChatGPT]]; odpoveď sa vloží späť; a pevná škrupina kurzu ju vykreslí do jediného samostatného súboru `.html`. Nič nebeží na serveri a nie je zapojený žiadny API kľúč.

## Čo s tým môžete robiť

Knižnica je usporiadaná podľa výrobných úloh, nie podľa nástroja. Jej prompty pre inštrukčný dizajn pokrývajú analýzu medzier voči [[bloom-taxonomy|Bloomovej taxonómii]], audit kognitívnej záťaže, premenu poznámok experta na plán hodiny, výber teórie, plánovanie modulu s deviatimi udalosťami Gagného, mapovanie činností a audit prístupnosti podľa UDL. Prompty pre obsah budujú kostry storyboardov, scenáre narácie a revíziu motivácie ARCS. Prompty pre Storyline a Rise sa zaoberajú logikou spúšťačov, postupnosťou blokov Rise a špecifikáciami interakcie HTML5; prompty pre hodnotenie pokrývajú vetvené scenáre, banky otázok a plánovanie hodnotenia podľa Kirkpatricka; a dva prompty pre riadenie projektov a dva prompty pre QA dopĺňajú súbor.

Prompty sú nezávislé od nástroja — README hovorí, že fungujú v Claude, ChatGPT alebo Gemini — a sprievodca prispievaním žiada od každého autora 3 až 5 krátkych „Poznámok“ s radami pre iterácie.

Štúdio premieňa ten istý súbor teórií na výrobnú cestu s 3 krokmi. Zadáte cieľ a SOP; rozhodovací engine vyberie teórie a do promptu vloží pravidlá slovies revidovanej Bloomovej taxonómie a strop čitateľnosti na úrovni 8. ročníka; tento prompt skopírujete do modelu a JSON vložíte späť. Škrupina potom dodá rozloženie, takže model, ktorý píše slabý markup, nemôže stránku pokaziť.

Jeho úložisko obsahuje dva exporty vytvorené z jedného zdrojového dokumentu, SOP pre reakciu na phishing: pasívnu študijnú stránku s obracacími kartami a hodnotením Správne/Nesprávne a simuláciu s mapovaním činností, ktorá sa otvára na podvrhnutom e-maile od vedenia a hlási dôsledky na časovej osi. Táto dvojica je najjasnejšou ukážkou autorovho tvrdenia a je to autorovo vlastné porovnanie, nie nezávislý test.

Výstupom je jediný súbor HTML, ktorý sa podľa README hodí na webhosting, vloženie do Rise 360 alebo zabalenie do SCORM.

## Pre koho je to určené

Pre inštrukčných dizajnérov a vývojárov vzdelávacej technológie, ktorí chcú východiskový bod označený teóriou namiesto prázdneho poľa promptu, a pre tímy L&D, ktoré budujú kurzy v Articulate Rise alebo Storyline. Hodí sa tomu, kto už vie, ktorá teória sa hodí na projekt, a chce kostru promptu. Je to súbor pre profesionálnu výrobu zameraný na učenie dospelých a v [[professional-training|pracovnom prostredí]], nie triedny nástroj pre študentov.

Štúdio sa hodí tomu istému človeku v neskoršej fáze, keď je výstupom scenár, a nie dokument. Vyžaduje zdrojovú procedúru, takže je to nástroj pre pracovisko alebo compliance skôr, než je nástrojom na vyučovanie.

## Poznámky a výhrady

- **Počty sa nezhodujú.** Odznak v README knižnice aj jej tabuľka kategórií hovoria o 23 promptoch; úložisko obsahuje 22 súborov promptov vo formáte Markdown a jeho vlastná indexová tabuľka sa končí na 22.
- **Označenie teórie je vlastné priradenie autora.** Nič nepotvrdzuje, že prompt aplikuje teóriu, ktorú uvádza. „Založené na dôkazoch“ a „pripravené do výroby“ sú tvrdenia autora a každý výstup ešte potrebuje odbornú kontrolu, kým sa dostane do kurzu. Knižnica 60 teórií v štúdiu je to isté neoverené priradenie.
- **Prístupnosť je tvrdenie, nie audit.** Škrupina štúdia je opísaná ako uzamknutá a v súlade s WCAG 2.1 AA a neuvádza sa žiadna kontrola treťou stranou. Berte ju ako lepší východiskový bod než stránka napísaná modelom, nie ako záznam o zhode.
- **Porovnanie v ukážke je autorovo.** Dva exporty z jedného SOP ukazujú pasívnu stránku vedľa simulácie s mapovaním činností; či druhá naučí viac, nie je merané.
- **Licencovanie sa medzi nimi líši.** Knižnica promptov má licenciu MIT, je voľne kopírovateľná a prispôsobiteľná s uvedením autorstva. Úložisko štúdia neuvádza žiadnu licenciu, takže jeho kód je čitateľný, ale nie je licencovaný na opakované použitie.
- **Veľmi mladé a neoverené.** Knižnica má jedného prispievateľa a dve hviezdičky a bola vytvorená 15. novembra 2026; štúdio bolo vytvorené 26. novembra 2026 s 8 commitmi a dvomi hviezdičkami. Pre ani jedno nie sú zverejnené žiadne vydania. Počty adopcií sú podľa stavu z 28. novembra 2026.
- **Závislé od modelu.** Kvalita výstupu štúdia stojí na JSON, ktorý vráti model; nesprávne naformátovaná odpoveď aj nevhodná voľba teórie sa dostanú do škrupiny nezmenené.
