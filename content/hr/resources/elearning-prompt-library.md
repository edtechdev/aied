---
title: "Knjižnica poticaja za e-learning i ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Dvije zbirke Sunila Iyera za obrazovni dizajn: knjižnica od 22 AI poticaja za kopiranje i lijepljenje, svaki označen teorijom učenja koju primjenjuje, i ActionMap Prompt Studio, alat samo za preglednik koji cilj izvedbe i SOP pretvara u JSON poticaj i prikazuje odgovor modela u fiksnom pristupačnom okviru."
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
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

**Knjižnica poticaja za e-learning** je GitHub repozitorij Sunila Iyera koji okuplja [[prompt-engineering|AI poticaje]] napisane za obrazovne dizajnere, e-learning programere i voditelje L&D projekata. Dvadeset i dvije datoteke poticaja nalaze se u 7 mapa kategorija — [[learning-design|obrazovni dizajn]], razvoj sadržaja, Articulate Storyline i Rise, vrednovanje, upravljanje projektima, kontrola kvalitete i pregled te AI mediji. Svaka datoteka je blok za kopiranje i lijepljenje s držačima mjesta u uglatim zagradama, a svaka navodi [[learning-theories|teoriju učenja]] koju primjenjuje; popratni referentni dokument nabraja 60 teorija u 6 obitelji. Autorov je okvir da generički poticaji proizvode sadržaj koji izgleda obrazovno, a nije utemeljen u tome kako ljudi uče, i da je označavanje svakog poticaja imenovanom teorijom ono što zbirku čini upotrebljivom.

**ActionMap Prompt Studio** je autorov popratni alat koji radi samo u pregledniku, na [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Uzima cilj izvedbe i izvorni postupak, odabire primarnu i sekundarnu teoriju iz istog skupa od 60 teorija i sastavlja glavni poticaj čiji je izlaz ograničen na JSON. Poticaj se ručno kopira u Gemini, Claude ili [[generative-ai|ChatGPT]]; odgovor se zalijepi natrag; a fiksni okvir tečaja prikazuje ga kao jednu samostalnu `.html` datoteku. Ništa ne radi na poslužitelju i nije uključen nikakav API ključ.

## Što možete raditi s tim

Knjižnica je organizirana prema proizvodnom zadatku, a ne prema alatu. Njezini poticaji za obrazovni dizajn obuhvaćaju analizu jaza prema [[bloom-taxonomy|Bloomovoj taksonomiji]], reviziju kognitivnog opterećenja, pretvaranje bilješki stručnjaka za predmetno područje u plan lekcije, odabir teorije, planiranje modula s Gagnéovih devet događaja, mapiranje aktivnosti i reviziju pristupačnosti prema UDL-u. Poticaji za sadržaj grade kosture storyboarda, naracijske skripte i reviziju motivacije prema ARCS-u. Poticaji za Storyline i Rise bave se logikom okidača, redoslijedom blokova u Riseu i specifikacijama HTML5 interakcija; poticaji za vrednovanje obuhvaćaju scenarije s grananjem, banke pitanja i planiranje evaluacije prema Kirkpatricku; a dva poticaja za upravljanje projektima i dva za kontrolu kvalitete zaokružuju zbirku.

Poticaji ne ovise o alatu — README kaže da rade u Claudeu, ChatGPT-u ili Geminiju — a vodič za doprinose traži od svakog autora tri do pet kratkih „Napomena" sa savjetima za iteraciju.

Studio isti skup teorija pretvara u proizvodni put s tri koraka. Unesete cilj i SOP; mehanizam odlučivanja odabire teorije i u poticaj ugrađuje pravila glagola revidiranog Blooma i gornju granicu čitljivosti na razini 8. razreda; taj poticaj kopirate u model i zalijepite JSON natrag. Okvir zatim osigurava izgled, pa model koji piše loš označni jezik ne može pokvariti stranicu.

Njegov repozitorij uključuje dva izvoza napravljena iz jednog izvornog dokumenta, SOP-a za odgovor na phishing: pasivnu stranicu za učenje s karticama za okretanje i ocjenjivanjem Točno/Netočno te simulaciju mapiranu na aktivnosti koja počinje krivotvorenim e-mailom rukovoditelja i prikazuje posljedice na vremenskoj crti. Taj je par najjasnija demonstracija autorove tvrdnje, i to je autorova vlastita usporedba, a ne neovisni test.

Izlaz je jedna HTML datoteka, što prema README-u odgovara web hostingu, ugrađivanju u Rise 360 ili pakiranju u SCORM.

## Za koga je

Za obrazovne dizajnere i programere obrazovnih tehnologija koji žele početnu točku označenu teorijom, a ne prazan okvir za poticaj, te za L&D timove koji grade tečajeve u Articulate Riseu ili Storylineu. Prikladna je nekome tko već zna koja teorija odgovara projektu i želi kostur poticaja. To je zbirka za profesionalnu proizvodnju namijenjena učenju odraslih i [[professional-training|učenju na radnom mjestu]], a ne razredni alat za učenike.

Studio odgovara istoj osobi u kasnijoj fazi, kada je rezultat scenarij, a ne dokument. Traži izvorni postupak, pa je alat za radno mjesto ili usklađenost prije nego što je nastavni alat.

## Napomene i upozorenja

- **Brojke se ne slažu.** Značka u README-u i njegova tablica kategorija obje navode 23 poticaja; repozitorij sadrži 22 Markdown datoteke poticaja, a njegova vlastita tablica kazala zaustavlja se na 22.
- **Označavanje teorija autorovo je vlastito mapiranje.** Ništa ne provjerava da poticaj primjenjuje teoriju koju navodi. „Utemeljeno na dokazima" i „spremno za proizvodnju" autorove su tvrdnje, a svaki izlaz još treba provjeru stručnjaka za predmetno područje prije nego uđe u tečaj. Knjižnica od 60 teorija u studiju isto je neprovjereno mapiranje.
- **Pristupačnost je tvrdnja, a ne revizija.** Okvir studija opisan je kao zaključan i sukladan s WCAG 2.1 AA, a nikakva provjera treće strane nije navedena. Tretirajte ga kao bolju početnu točku od stranice koju je napisao model, a ne kao zapis o sukladnosti.
- **Usporedba u demonstraciji autorova je.** Dva izvoza iz jednog SOP-a prikazuju pasivnu stranicu uz simulaciju mapiranu na aktivnosti; ne mjeri se poučava li druga više.
- **Licenca se razlikuje između njih dvaju.** Knjižnica poticaja ima MIT licencu, slobodna je za kopiranje i prilagodbu uz navođenje autora. Repozitorij studija ne navodi licencu, pa je njegov kôd čitljiv, ali nije licenciran za ponovnu upotrebu.
- **Vrlo mlado i neprovjereno.** Knjižnica ima jednog doprinositelja i dvije zvjezdice te je stvorena 15. studenoga 2026.; studio je stvoren 26. studenoga 2026. s osam commitova i dvije zvjezdice. Za nijedan nisu objavljena izdanja. Brojevi prihvaćanja su onako kako su pročitani 28. studenoga 2026.
- **Ovisi o modelu.** Kvaliteta izlaza studija počiva na JSON-u koji model vrati; neispravan odgovor i neprikladan odabir teorije oba završavaju u okviru nepromijenjeni.
