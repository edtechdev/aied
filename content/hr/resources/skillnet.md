---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Alat za izradu kolegija otvorenog koda koji se samostalno hosta i od teme ili učitanih dokumenata gradi lekcije, vježbe, tutora utemeljenog na izvorima i sučelja koja se u hodu generiraju s OpenUI."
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
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

**SkillNet** je [[open-source|otvoreni kod]] adaptivni sustav kolegija iz projekta ANFAIA, objavljen pod Apache 2.0 i pokrenut na vlastitoj infrastrukturi s Dockerom. Date mu temu ili učitate PDF, DOCX, Markdown ili TXT materijal; on gradi kolegij s lekcijama i vježbama, popunjava ga tutorom koji dohvaća upisane izvore i vraća podrijetlo, te bilježi upise, pokušaje i ovladanost. Stranica izdanje označava kao u razvoju.

## Što možete raditi s tim

Razlikovni je dio sučelje. SkillNet svako iskustvo učenja sastavlja s [OpenUI](https://github.com/thesysdev/openui), generativnim UI okvirom čiji je OpenUI Lang sažet, streaming-prvenstven format za označavanje sučelja koje emitira model; biblioteka komponenti pretvara se u upute za upit, a renderer crta rezultat kako tokeni pristižu. SkillNet prikvačuje stvarne pakete, `@openuidev/react-lang@0.2.9` i `@openuidev/lang-core@0.2.10`, na točne inačice, generira upit iz vlastitog kataloga frontend komponenti u koraku izgradnje i renderira vraćeni dijalekt preko komponenti koje sam registrira. Njegov dokument o prilagodbi drži reaktivni sloj isključenim: nema pružatelja alata, nema radnji, nema ažuriranja stanja koja se vraćaju modelu, pa se sučelja razlikuju po učeniku, ali ne razgovaraju jedna s drugima. Komponente učenja dolaze iz prikvačenog podskupa Didacta, React biblioteke komponenti građene za poučavanje. Kad su pružatelji konfigurirani, generira i podkaste, infografike, slajdove i narativne videozapise, a REST API te neobavezni A2A i MCP adapteri dopuštaju drugim alatima da ga pokreću.

## Za koga je

[[adaptive-learning|Prilagodljivo učenje]] timovi koji žele pregledati i hostati cijeli stog umjesto pozivati API; nastavnici i dizajneri kolegija koji radije učitavaju vlastite materijale nego počinju od praznog modela; i developeri koje [[generative-ai|generativno sučelje]] zanima kao radni obrazac, jer je ovo objavljen proizvod za učenje koji renderira sučelja koja generira model, a ne tekst koji generira model. Prikladan je i za organizacijsko uvođenje, koje stranica navodi uz učionice i samostalno učenje.

## Napomene i upozorenja

Samostalno hostanje model je pristupa: softver je besplatan, ali inferenciju modela plaćate sami, preko pružatelja kompatibilnog s OpenAI-jem ili lokalnog modela. OpenUI je na API-ju 0.2.x za koji njegovi vlastiti integratori očekuju da će se slomiti, zato SkillNet prikvačuje točne inačice i drži test odstupanja. Isključen reaktivni sloj stvarno je ograničenje [[personalized-learning|personalizacije]]: sustav može promijeniti koje sučelje učenik vidi, ali mu ne dopušta da kroz njega djeluje i to vrati natrag. Stranica sama kaže da je dobro generiranje interaktivnih iskustava još skupo i sporo te da su najraniji primjeri demonstracije, a ne opća sposobnost.

## Povezani pojmovi

- [[generative-ai|generativna umjetna inteligencija]]
- [[adaptive-learning|prilagodljivo učenje]]
- [[personalized-learning|personalizirano učenje]]
- [[open-source|otvoreni kod]]
