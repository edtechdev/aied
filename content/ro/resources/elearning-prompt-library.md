---

title: "Biblioteca de prompturi pentru eLearning și ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-11-28T17:46:00-05:00"
type: resource
summary: "Cele două depozite de proiectare instrucțională ale lui Sunil Iyer: o bibliotecă de prompturi cu 22 de prompturi IA de copiat și lipit, fiecare etichetat cu teoria de învățare pe care o aplică, și ActionMap Prompt Studio, un constructor numai pentru browser care transformă un obiectiv de performanță și un SOP într-un prompt JSON și redă răspunsul modelului într-o carcasă fixă și accesibilă."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT (the prompt library; the studio states none)"
last_verified: "2026-11-28"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

**Biblioteca de prompturi pentru eLearning** este un depozit GitHub al lui Sunil Iyer care adună [[prompt-engineering|prompturi IA]] scrise pentru designeri instrucționali, dezvoltatori eLearning și manageri de proiecte L&D. 22 de fișiere de prompturi stau în 7 foldere de categorii — [[learning-design|proiectare instrucțională]], dezvoltare de conținut, Articulate Storyline și Rise, evaluare, management de proiect, QA și revizuire, și media generată de IA. Fiecare fișier este un bloc de copiat și lipit cu substituenți între paranteze drepte, iar fiecare indică [[learning-theories|teoria de învățare]] pe care o aplică; un document de referință însoțitor listează 60 de teorii în 6 familii. Poziția autorului este că prompturile generice produc conținut care arată ca instrucțional fără a fi întemeiat pe modul în care oamenii învață și că etichetarea fiecărui prompt cu o teorie numită este ceea ce face setul utilizabil.

**ActionMap Prompt Studio** este companionul pentru browser al aceluiași autor, la [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Preia un obiectiv de performanță și o procedură sursă, selectează o teorie primară și una secundară din același set de 60 de teorii și asamblează un prompt principal a cărui ieșire este restricționată la JSON. Promptul este copiat manual în Gemini, Claude sau [[generative-ai|ChatGPT]]; răspunsul este lipit înapoi; iar o carcasă fixă de curs îl transformă într-un singur fișier `.html` autonom. Nimic nu rulează pe un server și nu este implicată nicio cheie API.

## Ce poți face cu el

Biblioteca este organizată după sarcina de producție, nu după instrument. Prompturile sale de proiectare instrucțională acoperă analiza decalajelor față de [[bloom-taxonomy|taxonomia lui Bloom]], un audit al încărcării cognitive, transformarea notelor de la experți (SME) în plan de lecție, selectarea unei teorii, planificarea unui modul cu cele nouă evenimente ale lui Gagné, cartografierea acțiunilor și un audit de accesibilitate UDL. Prompturile de conținut construiesc schelete de storyboard, scenarii de narațiune și o revizuire a motivației ARCS. Prompturile pentru Storyline și Rise tratează logica declanșatorilor, secvențierea blocurilor Rise și specificațiile de interacțiune HTML5; prompturile de evaluare acoperă scenarii ramificate, bănci de întrebări și planificarea evaluării după Kirkpatrick; iar două prompturi de management de proiect și două de QA completează setul.

Prompturile sunt independente de instrument — README-ul spune că rulează în Claude, ChatGPT sau Gemini — iar ghidul de contribuție cere fiecărui autor 3 până la 5 scurte „Note” care conțin sfaturi de iterație.

Studio transformă același set de teorii într-o cale de producție în 3 pași. Introduci obiectivul și SOP-ul; motorul de decizie alege teoriile și încorporează în prompt reguli de verbe din taxonomia Bloom revizuită și un plafon de lizibilitate de clasa a 8-a; copiezi acel prompt într-un model și lipești JSON-ul înapoi. Carcasa furnizează apoi aspectul, astfel încât un model care scrie markup slab nu poate strica pagina.

Depozitul său include două exporturi făcute dintr-un singur document sursă, un SOP de răspuns la phishing: o pagină de studiu pasivă cu cartonașe de întoarcere și notare Corect/Incorect, și o simulare cu acțiuni cartografiate care se deschide pe un e-mail de la un executiv falsificat și raportează consecințele pe o cronologie. Acea pereche este cea mai clară demonstrație a afirmației autorului și este comparația autorului însuși, nu un test independent.

Ieșirea este un singur fișier HTML, despre care README-ul spune că se potrivește pentru găzduire web, încorporare în Rise 360 sau împachetare SCORM.

## Pentru cine este

Designerii instrukcionali și dezvoltatorii de tehnologie educațională care vor un punct de plecare etichetat cu o teorie în loc de o casetă de prompt goală, și echipele L&D care construiesc cursuri Articulate Rise sau Storyline. Se potrivește cuiva care știe deja ce teorie se potrivește unui proiect și vrea schela promptului. Este un set de producție profesională adresat învățării adulților și [[professional-training|la locul de muncă]], nu un instrument de clasă pentru elevi.

Studio se potrivește aceleiași persoane într-o etapă ulterioară, când livrabilul este un scenariu și nu un document. Cere o procedură sursă, așa că este un instrument pentru locul de muncă sau conformitate înainte de a fi unul de predare.

## Note și rezerve

- **Numerele nu coincid.** Ecusonul din README-ul bibliotecii și tabelul său de categorii spun amândouă 23 de prompturi; depozitul conține 22 de fișiere Markdown de prompturi, iar propriul său tabel de index se oprește la 22.
- **Etichetarea teoriei este cartografierea autorului însuși.** Nimic nu validează că un prompt aplică teoria pe care o numește. „Bazat pe dovezi” și „gata de producție” sunt afirmații ale autorului, iar fiecare rezultat are încă nevoie de verificare de către un expert în domeniu înainte de a intra într-un curs. Biblioteca de 60 de teorii a studioului este aceeași cartografiere nevalidată.
- **Accesibilitatea este o afirmație, nu un audit.** Carcasa studioului este descrisă ca blocată și conformă cu WCAG 2.1 AA, iar nu se raportează nicio verificare independentă. Trateaz-o ca pe un punct de plecare mai bun decât o pagină scrisă de un model, nu ca pe o dovadă de conformitate.
- **Comparația demonstrativă este a autorului.** Două exporturi din același SOP arată o pagină pasivă alături de o simulare cu acțiuni cartografiate; dacă a doua predă mai mult nu este măsurat.
- **Licențierea diferă între cele două.** Biblioteca de prompturi este sub licență MIT, liberă de copiat și adaptat cu atribuire. Depozitul studioului nu declară nicio licență, așa că codul său este lizibil, dar nu este licențiat pentru reutilizare.
- **Foarte tânăr și neverificat.** Biblioteca are un colaborator și două stele și a fost creată pe 15 noiembrie 2026; studioul a fost creat pe 26 noiembrie 2026, cu 8 commit-uri și două stele. Nu este publicată nicio versiune pentru niciunul. Numerele de adoptare sunt cele citite pe 28 noiembrie 2026.
- **Dependent de model.** Calitatea ieșirii studioului se bazează pe JSON-ul pe care îl returnează un model; un răspuns malformat și o alegere nepotrivită a teoriei ajung amândouă neschimbate în carcasă.
