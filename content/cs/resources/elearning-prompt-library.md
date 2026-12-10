---
title: "Knihovna promptů pro eLearning a ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Dvě repozitáře Sunila Iyera pro instruktážní design: knihovna 22 kopírovatelných AI promptů, každý označený teorií učení, kterou uplatňuje, a ActionMap Prompt Studio, nástroj běžící jen v prohlížeči, který z výkonového cíle a SOP vytvoří JSON prompt a vykreslí odpověď modelu v pevném přístupném obalu."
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
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

**Knihovna promptů pro eLearning** je repozitář na GitHubu od Sunila Iyera, který shromažďuje [[prompt-engineering|AI prompty]] napsané pro instruktážní designéry, vývojáře eLearningu a manažery projektů L&D. Dvacet dva souborů s prompty leží v sedmi složkách kategorií — [[learning-design|instruktážní design]], tvorba obsahu, Articulate Storyline a Rise, hodnocení, řízení projektů, kontrola kvality a revize a média s AI. Každý soubor je blok ke zkopírování a vložení se zástupnými místy v hranatých závorkách a každý uvádí [[learning-theories|teorii učení]], kterou uplatňuje; průvodní referenční dokument uvádí šedesát teorií v šesti rodinách. Autorovým východiskem je, že obecné prompty vytvářejí obsah, který vypadá instruktážně, aniž by byl zakotven v tom, jak se lidé učí, a že právě označení každého promptu konkrétní teorií dělá sadu použitelnou.

**ActionMap Prompt Studio** je autorův doprovodný nástroj běžící pouze v prohlížeči na adrese [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Přijímá výkonový cíl a zdrojovou proceduru, vybírá primární a sekundární teorii ze stejné sady šedesáti teorií a sestavuje hlavní prompt, jehož výstup je omezen na JSON. Prompt se ručně zkopíruje do Gemini, Claude nebo [[generative-ai|ChatGPT]]; odpověď se vloží zpět; a pevný obal kurzu ji vykreslí do jediného samostatného souboru `.html`. Nic neběží na serveru a nevyžaduje se žádný API klíč.

## Co s ním můžete dělat

Knihovna je uspořádaná podle výrobního úkolu, nikoli podle nástroje. Její prompty pro instruktážní design pokrývají analýzu mezer vůči [[bloom-taxonomy|Bloomově taxonomii]], audit kognitivní zátěže, převod poznámek odborníka na plán hodiny, výběr teorie, plánování modulu s Gagného devíti událostmi, mapování činností a audit přístupnosti podle UDL. Prompty pro obsah stavějí kostry storyboardů, scénáře k namluvení a revizi motivace podle ARCS. Prompty pro Storyline a Rise řeší logiku spouštěčů, pořadí bloků Rise a specifikace interakcí HTML5; prompty pro hodnocení pokrývají větvící se scénáře, banky otázek a plánování hodnocení podle Kirkpatricka; a dva prompty pro řízení projektů a dva pro kontrolu kvality sadu doplňují.

Prompty jsou nezávislé na nástroji — README uvádí, že běží v Claude, ChatGPT nebo Gemini — a příručka pro přispěvatele žádá od každého autora tři až pět krátkých „poznámek“ s tipy pro iteraci.

Studio mění stejnou sadu teorií v produkční cestu o třech krocích. Zadáte cíl a SOP; rozhodovací engine vybere teorie a do promptu vloží pravidla pro slovesa revidované Bloomovy taxonomie a strop čitelnosti na úrovni osmé třídy; prompt zkopírujete do modelu a JSON vložíte zpět. Obal pak dodá rozvržení, takže model, který píše špatný markup, nemůže stránku rozbít.

Jeho repozitář obsahuje dva exporty vytvořené z jednoho zdrojového dokumentu, SOP pro reakci na phishing: pasivní studijní stránku s obracecími kartami a hodnocením Správně/Špatně a simulaci s mapováním činností, která začíná podvrženým e-mailem od vedoucího pracovníka a hlásí důsledky na časové ose. Tato dvojice je nejjasnější ukázkou autorova tvrzení a jde o autorovo vlastní srovnání, nikoli nezávislý test.

Výstupem je jediný soubor HTML, který se podle README hodí pro webhosting, vložení do Rise 360 nebo zabalení do SCORM.

## Pro koho je určen

Pro instruktážní designéry a vývojáře vzdělávacích technologií, kteří chtějí výchozí bod označený teorií, a ne prázdné pole pro prompt, a pro týmy L&D, které stavějí kurzy v Articulate Rise nebo Storyline. Hodí se pro toho, kdo už ví, která teorie se k projektu hodí, a chce kostru promptu. Je to sada pro profesní produkci zaměřená na učení dospělých a [[professional-training|učení na pracovišti]], ne nástroj do třídy pro studenty.

Studio se hodí stejné osobě v pozdější fázi, kdy je výstupem scénář, a ne dokument. Vyžaduje zdrojovou proceduru, takže je nástrojem pro pracoviště nebo compliance dříve než nástrojem výukovým.

## Poznámky a výhrady

- **Počty se neshodují.** Odznak v README knihovny i její tabulka kategorií uvádějí oba 23 promptů; repozitář obsahuje 22 markdownových souborů s prompty a jeho vlastní rejstříková tabulka končí na 22.
- **Označení teorií je autorovo vlastní mapování.** Nic neověřuje, že prompt uplatňuje teorii, kterou uvádí. „Založené na důkazech“ a „připravené do produkce“ jsou autorova tvrzení a každý výstup stále potřebuje odbornou kontrolu obsahu, než se dostane do kurzu. Knihovna šedesáti teorií ve studiu je stejné neověřené mapování.
- **Přístupnost je tvrzení, ne audit.** Obal studia je popsaný jako uzamčený a v souladu s WCAG 2.1 AA a není hlášena žádná kontrola třetí stranou. Berte ho jako lepší výchozí bod než stránku napsanou modelem, ne jako záznam o shodě.
- **Srovnání v demu je autorovo.** Dva exporty z jednoho SOP ukazují pasivní stránku vedle simulace s mapováním činností; zda druhá učí více, není měřeno.
- **Licence se mezi oběma liší.** Knihovna promptů má licenci MIT, lze ji volně kopírovat a upravovat s uvedením autora. Repozitář studia licenci neuvádí, takže jeho kód je čitelný, ale není licencován k opětovnému použití.
- **Velmi mladé a neprověřené.** Knihovna má jednoho přispěvatele a dvě hvězdičky a byla vytvořena 15. listopadu 2026; studio bylo vytvořeno 26. listopadu 2026 s osmi commity a dvěma hvězdičkami. Pro ani jedno nejsou publikována žádná vydání. Počty adopcí jsou platné ke dni 28. listopadu 2026.
- **Závislé na modelu.** Kvalita výstupu studia stojí na JSON, který model vrátí; poškozená odpověď i nevhodná volba teorie se do obalu dostanou beze změny.
