---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
translation_of: "resources/skillnet"
source_updated: "2026-12-04T10:43:15-05:00"
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
type: resource
summary: "Samostatně hostovaný tvůrce kurzů s otevřeným zdrojem, který z tématu nebo nahraných dokumentů sestaví lekce, cvičení, tutora opřeného o zdroje a rozhraní generovaná za běhu pomocí OpenUI."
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
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

**SkillNet** je adaptivní kurzový systém s [[open-source|open source]] z projektu ANFAIA, vydaný pod Apache 2.0 a provozovaný na vlastní infrastruktuře s Dockerem. Zadáte mu téma nebo nahrajete materiály ve formátu PDF, DOCX, Markdown či TXT; sestaví kurz s lekcemi a cvičeními, obsadí ho tutorem, který vyhledává zapsané zdroje a vrací jejich původ, a zaznamenává zápisy, pokusy a úrovně zvládnutí. Web označuje vydání jako ve vývoji.

## Co s ním můžete dělat

Odlišující částí je rozhraní. SkillNet skládá každou učební zkušenost s [OpenUI](https://github.com/thesysdev/openui), rámcem pro generativní UI, jehož OpenUI Lang je kompaktní formát orientovaný na streamování pro modelem generované značkování rozhraní; knihovna komponent se převede na instrukce pro prompt a renderer kreslí výsledek, jak přicházejí tokeny. SkillNet připíná skutečné balíčky `@openuidev/react-lang@0.2.9` a `@openuidev/lang-core@0.2.10` na přesné verze, generuje prompt ve fázi buildu z vlastního katalogu frontendových komponent a vykresluje vrácený dialekt nad komponentami, které sám registruje. Dokumentace adaptace nechává reaktivní vrstvu vypnutou: žádný poskytovatel nástrojů, žádné akce, žádné aktualizace stavu putující zpět k modelu, takže rozhraní se liší podle studujícího, ale nekomunikují spolu. Učební komponenty pocházejí z připnuté podmnožiny Didact, knihovny React komponent postavené pro výuku. Když jsou nakonfigurováni poskytovatelé, generuje také podcasty, infografiky, prezentace a namluvená videa a REST API plus volitelné adaptéry A2A a MCP umožňují jiným nástrojům ho řídit.

## Pro koho je určen

Pro týmy [[adaptive-learning|adaptivního učení]], které chtějí celý stack prozkoumat a hostovat, místo aby volaly API; pro vyučující a designéry kurzů, kteří raději nahrají vlastní materiály, než aby začínali od prázdného modelu; a pro vývojáře zajímající se o [[generative-ai|generativní UI]] jako funkční vzorec, protože jde o vydaný učební produkt, který vykresluje modelem generovaná rozhraní, ne modelem generovaný text. Hodí se i pro organizační onboarding, který web uvádí vedle učeben a individuálního studia.

## Poznámky a upozornění

Samostatné hostování je model přístupu: software je zdarma, ale inference modelu je na vašich nákladech, přes poskytovatele kompatibilního s OpenAI nebo lokální model. OpenUI je na API 0.2.x, u něhož jeho vlastní integrátoři očekávají, že se rozbije, a proto SkillNet připíná přesné verze a drží test driftu. Vypnutá reaktivní vrstva je skutečný limit [[personalized-learning|personalizace]]: systém může změnit, které rozhraní studující vidí, ale nemůže ho nechat skrze ně jednat a to vracet zpět. Vlastní rámování webu je, že dobré generování interaktivních zkušeností je stále drahé a pomalé a že nejranější příklady jsou demonstrace, ne obecná schopnost.

## Související pojmy

- [[generative-ai|generativní AI]]
- [[adaptive-learning|adaptivní učení]]
- [[personalized-learning|personalizované učení]]
- [[open-source|open source]]
