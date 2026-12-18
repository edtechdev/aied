---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: resource
summary: "Nyílt MI-infrastruktúra oktatási termékekhez: tudásgráf a szabványokról és tantervekről, értékelők az LLM-kimenet pontozásához, modellfüggetlen ügynökös készségek a tanári munkafolyamatokhoz, valamint a Curriculum Sync a tantervek tanulásirányítási rendszerbe töltéséhez."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

A **Learning Commons** három nyílt eszközt ad ki, amelyek valódi tantervi tartalomra építenek MI-funkciókat — egy **[[knowledge-graph|tudásgráfot]]** az akadémiai szabványokról, tantervekről és tanulástudományi kutatásról, egy **Evaluators**-könyvtárat a generált szöveg megítéléséhez, valamint modellfüggetlen **[[agentic-ai|ügynökös készségeket]]** a gyakori tanári munkafolyamatokhoz — és működtet egy platformot, amely Curriculum Syncet ad hozzá a tantervek [[edtech-platform|tanulásirányítási rendszerbe]] töltéséhez.

## Mire használható

**Igazítson generált tartalmat szabványhoz.** A tudásgráf akadémiai szabványokat, [[curriculum-design|tanterveket]] és kutatást modellez entitásként és kapcsolatként egyetlen közös séma alatt. Egy termék kikeresheti a szabványt, amelyre egy elemnek irányulnia kell, bejárhatja az előfeltétel-kapcsolatokat, vagy a tutor tartalmát abba a tantervbe ágyazhatja, amelyet állítólag tanítania kell, anélkül hogy saját adatfolyamatot építene és tartana fenn.

**Pontozza a generált kimenetet, mielőtt a diákok látják.** Az **Evaluators** a [[llm|LLM-kimenet]] jellemzőit méri — szövegösszetettség, [[feedback|visszajelzés]], szabványokhoz való illeszkedés és tartós készségek —, és Python és TypeScript SDK-ként érkezik az npm-en és a PyPI-n. A gyakorlatban regressziós ellenőrzésként működnek, amikor egy prompt vagy modell változik, jelöltmodellek összehasonlításaként, vagy szűrőként a generált elemeken és magyarázatokon.

**Csomagoljon egy tanári munkafolyamatot Agent Skills készségekkel.** A Learning Commons kiadja az [Agent Skills](https://github.com/learning-commons-org/agent-skills) készségkészletet: nyílt, modellfüggetlen készségek, amelyek segítenek az MI-asszisztenseknek szabványokhoz igazított K–12-es tananyagokat készíteni azáltal, hogy egy adott tanári munkafolyamathoz utasításokat, hivatkozásokat és [[guardrails|védőkorlátokat]] csomagolnak. A jelenlegi készlet öt feladatot fed le: egy rövid matematikai megértésellenőrzés generálása, egy meglévő óravázlat felülvizsgálata és javítása az általa hivatkozott szabványokhoz, egy óra differenciálása a szint alatti/elvárt/szint feletti kategóriákra, szabványokhoz igazított óravázlat készítése, valamint egy tanár felkészítése arra, hogy előre lássa a diákok nehézségeit egy meglévő órán. A készségek a nyílt Agent Skills formátumot használják — telepíthetők az `npx skills add learning-commons-org/agent-skills` paranccsal, és használhatók Claude Code-ban, Cursorban vagy Codexben —, és opcionális MCP-kiszolgálón keresztül a tudásgráfból is meríthetnek. A repó értékelési rubrikákat tartalmaz az `evals/` mappában, a [dokumentáció](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) pedig elmagyarázza a készségeket és a felhasználási eseteket; a kezdeti készségeket és rubrikákat az Anthropiccal együtt fejlesztették.

**Vigyen át egy tantervet a tanulásirányítási rendszerbe.** A Curriculum Sync a platform azon lépése, amely a szabványtérképet olyanná alakítja, amit egy kurzus ténylegesen használni tud az LMS-ben.

## Kinek szól

Azoknak a fejlesztőknek, akik MI-funkciókat építenek tantervi és [[assessment|értékelési]] termékekbe, valamint azoknak a tantervi vagy szabványügyi csapatoknak, amelyek az adatot szolgáltatják, amelyhez e termékek igazodnak. [[teacher-role|Az oktatók]] maguk is használhatják az Agent Skills készségeket, de a repó saját keretezése szerint ez infrastruktúra azoknak, akik eszközöket szállítanak.

## Megjegyzések és fenntartások

Az, hogy [[open-source|forráskódban]] nyílt, nem teszi nyílttá az adatot. A tudásgráf és az értékelők kódja MIT, az Agent Skills Apache-2.0, míg minden adathalmaz saját hozzáférési címkét visel — Open, Open + Gated vagy Gated —, és a Gated tartalom nem tartozik azokhoz a nyílt licencekhez, amelyekre a repó hivatkozik, ezért az újrafelhasználási jogok feltételezése előtt nézze meg az adathalmaz-katalógust. Az értékelők promptjainak tartalma CC BY 4.0, de az általuk használt annotált CLEAR és PERSUADE 2.0 korpuszok CC BY-NC-SA 4.0 alatt állnak. A platform és a mögötte lévő adathalmazok fiókot igényelnek.
