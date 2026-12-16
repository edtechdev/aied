---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Konštruktor kurzov s otvoreným zdrojovým kódom na vlastnom hostingu, ktorý z témy alebo nahratých dokumentov vytvorí lekcie, cvičenia, tútora opretého o zdroje a rozhrania generované za behu pomocou OpenUI."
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
source_updated: "2026-12-04T10:43:15-05:00"
translation_note: "Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom.*

**SkillNet** je adaptívny systém kurzov s [[open-source|otvoreným zdrojovým kódom]] z projektu ANFAIA, vydaný pod licenciou Apache 2.0 a prevádzkovaný na vlastnej infraštruktúre cez Docker. Zadáte mu tému alebo nahráte materiál vo formáte PDF, DOCX, Markdown či TXT; zostaví kurz s lekciami a cvičeniami, obsadí ho tútorom, ktorý vyhľadáva zapísané zdroje a vracia ich pôvod, a zaznamenáva zápisy, pokusy a zvládnutie. Stránka označuje toto vydanie ako vo vývoji.

## Čo s ním môžete robiť

Rozlišujúcou časťou je rozhranie. SkillNet skladá každý učebný zážitok pomocou [OpenUI](https://github.com/thesysdev/openui), generatívneho UI rámca, ktorého OpenUI Lang je kompaktný, na streamovanie orientovaný formát pre značkovanie rozhrania emitované modelom; knižnica komponentov sa premení na pokyny pre prompt a renderer kreslí výsledok, ako prichádzajú tokeny. SkillNet pripína skutočné balíky `@openuidev/react-lang@0.2.9` a `@openuidev/lang-core@0.2.10` na presné verzie, generuje prompt z vlastného katalógu frontendových komponentov v kroku zostavenia a vykresľuje vrátený dialekt nad komponentmi, ktoré sám registruje. Jeho dokument o adaptácii drží reaktívnu vrstvu vypnutú: žiadny poskytovateľ nástrojov, žiadne akcie, žiadne aktualizácie stavu prúdiace späť do modelu, takže rozhrania sa líšia podľa študenta, ale navzájom nekonverzujú. Učebné komponenty pochádzajú z pripnutého výberu Didact, knižnice React komponentov postavenej na výučbu. Keď sú poskytovatelia nakonfigurovaní, generuje aj podcasty, infografiky, sady snímok a komentované videá a REST API plus voliteľné adaptéry A2A a MCP umožňujú iným nástrojom ho riadiť.

## Pre koho je

Tímy [[adaptive-learning|adaptívneho učenia]], ktoré chcú celý zásobník preskúmať a hostiť sami namiesto volania API; inštruktori a návrhári kurzov, ktorí radšej nahrajú vlastné materiály, než by začínali od prázdneho modelu; a vývojári, ktorých zaujíma [[generative-ai|generatívne rozhranie]] ako fungujúci vzor, keďže ide o vydaný učebný produkt, ktorý vykresľuje modelom generované rozhrania, nie modelom generovaný text. Hodí sa aj na organizačný onboarding, ktorý stránka uvádza popri triedach a individuálnom štúdiu.

## Poznámky a výhrady

Samohostovanie je model prístupu: softvér je zadarmo, ale inferenciu modelu platíte vy, cez poskytovateľa kompatibilného s OpenAI alebo lokálny model. OpenUI je na API 0.2.x, o ktorom jeho vlastní integrátori očakávajú, že sa bude lámať, preto SkillNet pripína presné verzie a drží si test posunu. Vypnutá reaktívna vrstva je skutočným limitom [[personalized-learning|personalizácie]]: systém môže meniť, ktoré rozhranie študent vidí, ale nemôže mu dovoliť konať cez neho a vrátiť to späť. Vlastné rámcovanie stránky je, že dobre generovať interaktívne zážitky je stále drahé a pomalé a že najskoršie príklady sú demonštrácie, nie všeobecná schopnosť.

## Prepojené koncepty

- [[generative-ai|Generatívna AI]]
- [[adaptive-learning|Adaptívne učenie]]
- [[personalized-learning|Personalizované učenie]]
- [[open-source|Open source]]
