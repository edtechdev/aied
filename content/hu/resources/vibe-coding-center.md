---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Oktatói terepútmutató statikus oktatási webhely építéséhez MI-kódolóasszisztenssel: négy Markdown-utasításfájl a designhoz, a biztonsághoz, a diákok adatvédelméhez és a helyreállításhoz, valamint egy ügynökkész készségtár és egy letölthető csomag."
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
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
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


*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

A **Vibe-Coding Center** Miguel Guhlin ingyenes terepútmutatója olyan [[teacher-role|tanárnak]], aki [[vibe-coding|vibe-kódolással]] szeretne építeni egy kis statikus oktatási oldalt MI-kódolóasszisztenssel – egy kilépőjegyet, egy kvízt, egy osztályportfóliót –, anélkül hogy közben szabadon hagyott API-kulcsot vagy diákadatokat tenne közzé.

## Mire használható

Négy utasításfájl hordozza az útmutatást: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md`, és egy újabb, negyedik útmutató, a Vibe-Code Rescue, az újra meg újra elromló projekt stabilizálásához. Töltse le őket egy projekt gyökerébe egy kitöltött `PROJECT_BRIEF.md` mellé, amely rögzíti, mit épít és kinek szól, majd kérje meg az asszisztenst, hogy olvassa el és alkalmazza mind a négyet; az útmutató kimondja, hogy a jelenlét nem aktiválás, ezért a fájlokat meg kell nevezni a kérésben. Olvasható útmutatók magyarázzák el mindegyiket, köztük egy „négy ellenőrzés megosztás előtt” végigvezetést: gyűjtsön kevesebb diákadatot, vizsgálja meg a szabadon hagyott API-kulcsot, illessze egy eszköz tervezését a tanulási feladatához, és reprodukálja, majd javítsa a hibát, mielőtt megbízik a javításban.

Az útmutatók mellett egy 25 újrahasznosítható készségből álló könyvtár található, amely a tanulási, írási, bizonyítékkezelési és alkalmazásfejlesztési munkafolyamatokat fedi le, mindegyik Markdown formában, beállítási és használati prompttal, valamint koncepcióvázlatokkal és heroillusztrációkkal, amelyek kész alkalmazásokat sejtetnek fel, nem adnak meg. Mindegyik készség létrehozható egy projekten belül ügynökkészségként is. A teljes csomag tartalmazza a négy kiemelt útmutatót, 29 ügynökkész készségfájlt az útmutatókat is beszámítva, a SecureVCC referencia- és provenienciafájljait, mutatópéldákat mind az `AGENTS.md`-hez, mind a `CLAUDE.md`-hez, a herografikát és mindkét vizuális magyarázót, valamint az oldal forrását a forrás-átvizsgáló és újraépítő szkriptekkel. A letöltés mellett SHA-256 manifest jár, és az olvasáshoz nem kell fiók.

A kísérő [EduSynth Hub példák](https://mguhlin.github.io/funquiz/examples.html) oldal az eredményeket működő statikus eszközként mutatja, nem képernyőképekként: egy kilépőjegy-generátort, amely a választott SOLO-taxonómiai szinten ír kérdést, egy diákportfóliót, amely egyetlen HTML-fájl a GitHub Pagesen, és egy kereshető szakmai fejlesztési forráskönyvtárat, mindegyik kliensoldalon futva, LMS-bejelentkezés nélkül.

## Kinek szól

Tanároknak és [[learning-design|oktatástervezőknek]] a [[k-12|K–12]]-ben és a [[higher-ed|felsőoktatásban]], akik meg tudják fogalmazni, milyen eszközt akarnak, és hajlandók ellenőrizni, mit termelt az asszisztens. Egy tanszéknek is megfelel, amely egy közös ellenőrzőlistát akar, mielőtt bárki diákoknak szóló eszközt tesz közzé, valamint oktatóknak, akik [[ai-literacy|MI-írástudást]] építésen, nem kritikán keresztül tanítanak.

## Megjegyzések és fenntartások

A központ útmutatás, nem megfelelőségi termék: az oktatási útmutató elválasztja a mérnöki biztosítékokat a jogi felülvizsgálattól és az iskolai engedélyezéstől, így egy mérnöki átvizsgálás egyiket sem helyettesíti. A biztonsági útmutató forrásbizonyítékot és biztonságos szintetikus teszteket kér ahelyett, hogy egy rejtett gombot, egy működő bejelentkezést vagy egy tiszta szkennergyorsjelentést bizonyítéknak tekintene arra, hogy a magáninformáció védett. A közzétett HTML-oldalak újraépítéséhez Python és a `requirements.txt`-ben felsorolt függőség kell, ami építési függőség, nem látogatói függőség. A repository MIT licencű, a harmadik féltől származó grafikák és a hivatkozott projektek viszont saját feltételeiket tartják, amelyeket a `CREDITS.md` dokumentál; az oldal a design finomítását Damir Sokolovsky unslop projektjének tulajdonítja, CC BY 4.0 alatt.
