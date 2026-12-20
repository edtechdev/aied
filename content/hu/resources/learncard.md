---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Nyílt forráskódú tárca, SDK és hálózat W3C Verifiable Credentials hitelesítő adatokhoz, CLI-vel és ügynökkészséggel jelvények kiadásához, valamint MCP-csatlakozóval, amellyel a Claude vagy a ChatGPT beolvashatja egy tanuló hitelesítő adatait, és a munkamenet-összefoglalókat ellenőrizhető rekordként mentheti vissza."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

**LearnCard** a Learning Economy Foundation nyílt forráskódú kísérlete egy [[learner-identity|hordozható tanulói rekordra]], amely az [[lifelong-learning|élethosszig tartó tanulást]] támogatja, és amelyet a tanuló tart, nem az intézmény: tárcaalkalmazás weben, iOS-en és Androidon, valamint SDK és hálózat W3C Verifiable Credentials, általában Open Badges 3.0 kiadásához, hogy az egyik rendszerben átvett jelvény egy másikban is ellenőrizhető legyen a kiadó megkeresése nélkül.

## Mire használható

**Adjon ki hitelesítő adatot bárkinek, akinek van e-mail-címe.** A folyamat: kiadó → hitelesítő adat → birtokos → ellenőrző. A `send()` egy profilba, egy DID-be vagy e-mailbe, illetve telefonba kézbesít egy Universal Inboxon keresztül, amely átvételi linket ad a címzettnek; átvételkor a hitelesítő adat titkosítva tárolódik egy DID alatt, amelyet a birtokos irányít. A kiadó megjelölheti a hitelesítő adat állapotát, de nem fér hozzá a birtokos adatmásolatához.

**Adja oda az MI-asszisztensnek a tanuló tényleges rekordját.** A `https://mcp.learncard.ai/` címen futó MCP-csatlakozó lehetővé teszi a Claude (Pro vagy magasabb) vagy a ChatGPT (Plus vagy magasabb) számára, hogy hozzájárulással beolvassa egy tanuló hitelesítő adatait, így a tutorálás arra épülhet, amit a személy bizonyíthatóan elvégzett — és a munkamenet-összefoglalót ellenőrizhető hitelesítő adatként mentheti vissza. A tanuló a csatlakozáskor jóváhagyja a hozzáférést, és bármikor leválaszthatja.

**Építsen vele ügynökből.** Az `npx @learncard/cli skill install` LearnCard-készséget ír egy Claude Code-, Cursor- vagy Codex-projektbe, a dokumentáció pedig `llms.txt`, `llms-full.txt` és bármely oldal `.md` változatát közzéteszi. A CLI parancsonként egy JSON-sort ad vissza, `--write` nélkül megtagadja az írást, az ügynökútmutatás pedig egyértelmű: maradjon a `--network staging` beállításnál, soha ne kérjen bemenetet, soha ne írja ki a seedet.

**Használja az [[open-source|nyílt forráskódú]] részeket a hosztoltak nélkül.** A tárca, az SDK és a hálózati komponensek egy MIT-repóban vannak; a testvérplatform, a LearnCloud hosztolt LER-szolgáltatás.

## Kinek szól

Iktatárosok, programtervezők és [[edtech-platform|platform]]csapatok, akik hordozható mikrohitelesítéseket szeretnének; fejlesztők, akik tanulói rekordokra építenek tutorokat vagy irányítópultokat; tanulók, akik egy tárcát szeretnének iskolák, klubok és munkaadók között.

## Megjegyzések és fenntartások

Az MI felé néző funkciók fizetős csevegési szinteken nyugszanak, a csatlakozó pedig csak akkor olvas tárcát, ha a tanuló engedélyezi. A produkciós kiadás valós világbeli művelet: az ügynökdokumentáció szerint egy küldés nem visszahívható, és a mappa `.env` fájljában lévő seed a kiadó teljes felhatalmazása, így a CLI staging-first szabálya nem ceremónia. A digitális jelvényeknek hosszú története van a gyenge átvételről, és egy szabványos formátum az ellenőrzést oldja meg, nem azt, hogy ellenőrzi-e valaki.

Ugyanaz az alapítvány viszi a LearnCloudot, a ScoutPass-t (a World Scouting tárcáját, amelyről azt mondja, hogy az első héten több mint 70,000 jelvényt adott ki), a SuperSkills!-t a LEGO Foundationnel, a Metaversityt, a Skills Bridge-et és az Internet of Educationt.

## Kapcsolódó fogalmak

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
