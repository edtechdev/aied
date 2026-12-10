---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Terénní průvodce pro učitele, jak s AI kódovacím asistentem postavit statický vzdělávací web: čtyři instrukční soubory v Markdownu pro design, bezpečnost, soukromí studentů a opravy, plus knihovna dovedností připravených pro agenty a balík ke stažení."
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
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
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


*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

**The Vibe-Coding Center** je bezplatný terénní průvodce Miguela Guhlina pro [[teacher-role|učitele]], který chce [[vibe-coding|vibe codovat]] malý statický vzdělávací web s AI kódovacím asistentem — výstupní lístek, kvíz, portfolio třídy — aniž by spolu s ním vydal exponovaný API klíč nebo studentská data.

## Co s ním můžete dělat

Pokyny nesou čtyři instrukční soubory: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` a novější čtvrtý průvodce Vibe-Code Rescue pro stabilizaci projektu, který se pořád rozpadá. Stáhněte je do kořene projektu spolu s vyplněným `PROJECT_BRIEF.md`, který zaznamenává, co stavíte a komu to slouží, a potom požádejte asistenta, aby všechny čtyři přečetl a použil; průvodce výslovně uvádí, že přítomnost není aktivace, takže soubory je třeba v požadavku pojmenovat. Čitelné průvodce vysvětlují každý z nich, včetně procházky „Čtyři kontroly před sdílením“: shromažďujte méně studentských dat, prohlédněte exponovaný API klíč, přizpůsobte design nástroje jeho výukovému úkolu a reprodukujte a opravte chybu, než opravě uvěříte.

Vedle průvodců stojí knihovna 25 znovupoužitelných dovedností pokrývajících pracovní postupy pro učení, psaní, práci s důkazy a vývoj aplikací; každá je dodaná jako Markdown s promptem pro nastavení a promptem pro použití, plus konceptuální skici a úvodní ilustrace, které hotové aplikace spíš naznačují, než dodávají. Každou dovednost lze vytvořit i uvnitř projektu jako dovednost agenta. Kompletní balík obsahuje čtyři představené průvodce, 29 souborů dovedností připravených pro agenty včetně samotných průvodců, referenční a provenienční soubory SecureVCC, vzorové ukazatele pro AGENTS.md i CLAUDE.md, úvodní grafiku a oba vizuální výklady a zdrojový kód webu se skripty pro revizi zdrojů a opětovné sestavení. Vedle stažení je manifest SHA-256 a čtení nevyžaduje účet.

Doprovodná stránka [příkladů EduSynth Hub](https://mguhlin.github.io/funquiz/examples.html) ukazuje výsledky jako fungující statické nástroje, nikoli jako snímky obrazovky: generátor výstupních lístků, který napíše otázku na zvolené úrovni taxonomie SOLO, studentské portfolio, které je jediným HTML souborem na GitHub Pages, a prohledávatelnou knihovnu zdrojů pro profesní rozvoj, to vše běžící na straně klienta bez přihlášení do LMS.

## Pro koho je určen

Učitelé a [[learning-design|návrháři výuky]] v [[k-12|K–12]] a [[higher-ed|vysokém školství]], kteří umějí popsat nástroj, který chtějí, a jsou ochotni zkontrolovat, co asistent vytvořil. Sedí také katedře, která chce jeden sdílený kontrolní seznam, než kdokoli publikuje nástroj pro studenty, a vyučujícím, kteří učí [[ai-literacy|gramotnost v oblasti AI]] stavěním, nikoli kritikou.

## Poznámky a upozornění

Centrum je návod, nikoli produkt pro shodu s předpisy: průvodce pro vzdělávání odděluje inženýrské záruky od právního posouzení a schválení školou, takže inženýrská revize nenahrazuje ani jedno. Bezpečnostní průvodce žádá důkazy ze zdrojového kódu a bezpečné syntetické testy, místo aby skryté tlačítko, fungující přihlášení nebo čistý report skeneru považoval za důkaz, že jsou soukromé informace chráněné. Opětovné sestavení publikovaných HTML stránek vyžaduje Python a závislost uvedenou v `requirements.txt`, což je závislost sestavení, nikoli závislost návštěvníka. Repozitář má licenci MIT, zatímco grafika třetích stran a propojené projekty si zachovávají vlastní podmínky zdokumentované v `CREDITS.md`; web připisuje zušlechtění designu projektu unslop od Damira Sokolovského pod licencí CC BY 4.0.
