---
title: Otwarta edukacja (Open Education)
translation_of: concepts/open-education
source_updated: "2026-11-22T12:10:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
type: concept
technology: [open-source, generative-ai]
pedagogy: [active-learning, collaborative-learning]
foundations: [curriculum-design]
institutions: [educational-policy-ai, governance]
ethics: [equity-in-ai-education]
audience: [instructors, administrators, policymakers, curriculum designers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [okstate-ai-oer-case-studies-doers-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [open-source, legal-issues-and-risks, regulation, generative-ai, educational-policy-ai, governance, equity-in-ai-education, curriculum-design, active-learning, collaborative-learning, authentic-assessment, sustainability, global-south, ai-literacy, digital-divide, accessibility, change-management]
connected_articles: [beznosko-local-ai-rag-physics-oer-2026, powell-chatbot-enhanced-oer-composition-2026, jordan-faculty-ai-oer-creation-2025, tlili-double-edged-sword-oer-generative-ai-2026, atenas-oer-digital-public-goods-2026, deimann-rethinking-openness-ai-2026, clinton-lisell-open-pedagogy-ai-tools-2026, duan-open-educational-practices-evolution-2026, guo-teachers-ai-literacy-open-education-practices-2026, rodes-paragarino-oer-generative-ai-framework-2026, gonzalez-miy-active-learning-mentoring-ai-oer-2026, ryu-developing-ai-literacy-oer-2026, ahmadfard-interactive-oer-review-2026, patino-ai-international-cooperation-open-education-2026, peng-personalized-recommendation-oer-2026, panda-editorial-digital-transformation-open-education-2026, salhab-integrating-generative-open-educational-practices-2026, bachtiar-personalized-learning-distance-education-impact-2026]
created: "2026-12-01T23:12:11-05:00"
updated: "2026-12-01T23:12:11-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Otwarta edukacja** — ruch i praktyka nauczania z treściami na otwartych licencjach oraz pedagogika, która traktuje studentów jako twórców tych treści, a nie ich konsumentów. Jej dwoma artefaktami są otwarty zasób edukacyjny i otwarte zadanie dydaktyczne; jej licencja jest tym, co czyni ponowne użycie legalnym, a jej teza głosi, że obniża koszty i poszerza autorstwo. [[generative-ai|Generatywna SI]] napiera teraz na wszystkie trzy: kruszy koszt tworzenia treści, zaciera to, kto jest autorem zmiksowanego zasobu, i daje instytucjom tanią alternatywę dla dobra wspólnego, którego finansowania od nich oczekiwano.

## Kwestie do rozważenia

- Jeśli model potrafi naszkicować jednostkę kursu w kilka minut, co nadal uzasadnia licencję, ślad atrybucji i proces przeglądu, które niesie ze sobą otwarta treść?
- Zasób może być otwarty z mocy licencji i zamknięty w praktyce: plik da się pobrać, ale kurs wokół niego zakłada laboratorium, język lub łącze, których studenci nie mają. Którą otwartość mierzysz, gdy raportujesz przyjęcie?
- Otwarta pedagogika prosi studentów o publikowanie pracy. Kto jest właścicielem tego, co student tworzy narzędziem generatywnym, kto wyraża zgodę na publikację i kto ponosi koszt, gdy jest to błędne?
- [[teacher-role|Kompetencje]] [[ai-literacy|nauczycieli w zakresie SI]] przewidują otwartą [[pedagogy|praktykę dydaktyczną]], ale związek słabnie wraz ze wzrostem wsparcia instytucjonalnego. Co ta inwersja mówi o programach szkoleniowych zbudowanych na założeniu, że wsparcie tylko pomaga?
- Jeśli tekstu wygenerowanego przez SI nie da się objąć prawem autorskim, czy maszynowo napisany podręcznik jest automatycznie otwarty, i co to robi z argumentem za publicznym finansowaniem OER?

## Wprowadzenie

Otwarta edukacja to nie [[open-source|otwarte oprogramowanie]], a pomieszanie tych pojęć kosztuje obie strony. Otwarte oprogramowanie dotyczy **artefaktów, które deweloper dostarcza i licencjonuje** — głównie kodu, wag modeli i zbiorów danych — tak by system można było licencjonować, audytować, modyfikować i wdrażać ponownie. Otwarta edukacja dotyczy **tego, co zadaje nauczyciel i co tworzy student**, a jej licencjonowanie istnieje po to, by druga instytucja mogła zastąpić, przetłumaczyć, zmiksować lub poprawić zasób bez pytania o zgodę. Oba dzielą maszynerię prawną (Creative Commons w edukacji; liberalne licencje oprogramowania w kodzie), model produkcji (wspólnoty wolontariackie i finansowane z grantów) i — teraz — wspólnego antagonistę w generatywnej SI, której zdolność wytwarzania artefaktu niemal za darmo podważa ekonomiczne uzasadnienie obu.

Różnią się tam, gdzie to ważne. Wydanie otwartoźródłowe ocenia się po tym, czy system da się odtworzyć i zbadać. Otwarty zasób ocenia się po tym, czy nauczyciel z innymi studentami, innym językiem i innym budżetem może go faktycznie użyć — co jest twierdzeniem dydaktycznym, a nie technicznym, i dlatego otwarta edukacja zawsze niosła argument o praktyce obok argumentu o licencjonowaniu. [[deimann-rethinking-openness-ai-2026|Deimann i Lukács (2026)]] formułują tę myśl najostrzej: po dwudziestu pięciu latach rzecznictwa otwartości reżim instytucjonalny w środku edukacji pozostał nietknięty, ponieważ ruch skoncentrował się na deklaracjach i niszowych projektach.

Literatura ery SI dotyczy więc trzech rzeczy naraz: zasobu, praktyki i tego, czy którekolwiek z nich przetrwa, gdy generowanie jest niemal darmowe. W kwestii zasobu pytania brzmią: kto go tworzy, kto go licencjonuje i czy zasób napisany przez SI się liczy. W kwestii praktyki: czego otwarta pedagogika wymaga od studentów i czy uczy ich czegoś mierzalnego.

## Co faktycznie obejmuje otwartość

Otwarty zasób edukacyjny to treść opublikowana na licencji zezwalającej na ponowne użycie, rewizję, miksowanie i redystrybucję. Wszystko inne w tej dziedzinie jest pochodną tego zezwolenia i obowiązku atrybucji. [[gonzalez-miy-active-learning-mentoring-ai-oer-2026|González Miy (2026)]] pokazuje, jak ten obowiązek wygląda w małym projekcie: jedenaścioro uczestników pracujących online przez dwa tygodnie wytworzyło sześciostronicową stronę, [[conversational-ai|czatbota]], podręcznik i pięć samouczków wideo, opublikowanych na CC BY-NC-SA, a powstały pakiet uzyskał wysoką ocenę za przejrzystość, ale tylko średnią za licencjonowanie, powtarzalność, adaptowalność i dostępność. Otwarty z nazwy, częściowo otwarty w użyciu.

Literatura o licencjonowaniu jest granularna, bo granularne są porażki. [[ryu-developing-ai-literacy-oer-2026|Ryu (2026)]] buduje siedmiopunktowe [[rubrics|kryterium]] do przeglądu otwarcie licencjonowanych materiałów o kompetencjach w zakresie SI na podstawie celowej próby szesnastu kluczowych artykułów, rozszerzenia o siedemnaście tekstów i trzydziestu sześciu wybranych odniesień. [[atenas-oer-digital-public-goods-2026|Atenas, Farrow, Caldwell, Costello i Havemann (2026)]] argumentują, że jednostką zarządzania powinna stać się infrastruktura hostingowa, a nie zasób, ponieważ dobro wspólne złożone z pojedynczych plików bez utrzymywanej platformy jest problemem fragmentacji, a nie dobrem wspólnym.

## Załamanie generowania i zwrot ku cyfrowym dobrom publicznym

Produkcja kursów to miejsce, gdzie zmiana jest już mierzalna: [[mooc-to-maic|MAIC]] raportuje załamanie produkcji [[online-teaching-and-learning|MOOC]] z około \$25 000 i 60 godzin na kurs do poniżej \$2 i 30 minut dzięki generowaniu opartemu na [[llm|LLM]] przez [[agentic-ai|multiagentowe]] systemy.

[[tlili-double-edged-sword-oer-generative-ai-2026|Tlili, Farrow, Bozkurt, Amiel, Wiley i Downes (2026)]] porządkują tę zmianę wokół pięciu pytań ramowych i dochodzą do niepokojącej wykładni prawnej. Ponieważ Urząd Praw Autorskich Stanów Zjednoczonych uznaje same polecenia za niewystarczające do autorstwa, zasób czysto wygenerowany przez SI może trafić do domeny publicznej i w ścisłej wykładni kwalifikować się jako domyślnie otwarty. Ich termin na przeciwną porażkę to openwashing: artefakt przedstawia się jako otwarty, choć jego dane treningowe, potok przetwarzania lub licencja nie są. Pytanie o autorstwo jest też pytaniem prawnym, zanim staje się pytaniem o licencję, a [[legal-issues-and-risks|strona prawna i praw autorskich]] przenika zarówno nadużycia, jak i własność.

Odpowiedź polityczna w tej literaturze polega na przeklasyfikowaniu. Atenas i współpracownicy proponują traktowanie OER jako cyfrowych dóbr publicznych, co przenosi środek zaradczy z produkowania większej ilości treści na budowanie publicznie zarządzanej, niekomercyjnej infrastruktury. Mierzą tę infrastrukturę zasadami ROAM-X i standardami danych FAIR i opisują krajobraz, który obejmuje już ponad dwa miliardy utworów na otwartych licencjach i 303 wskaźniki powszechności internetu. To dająca się obronić zmiana kierunku ruchu, który spędził dwie dekady na produkcji treści.

Uzasadnienie instytucjonalne dla otwartości buduje się też na autonomii. [[panda-editorial-digital-transformation-open-education-2026|Panda (2026)]] argumentuje w artykule redakcyjnym, że transformacja cyfrowa w otwartym i elastycznym uczeniu się jest transformacją pedagogiczną, a nie przyjęciem technologii, i że technologia zyskuje wiarygodność tylko wtedy, gdy współgra z odpowiednią pedagogiką w lokalnym kontekście. [[rodes-paragarino-oer-generative-ai-framework-2026|Rodés-Paragarino i Atenas (2026)]] zamieniają to w siedmiopilarowe ramy odpowiedzialnej integracji OER i generatywnej SI, zbudowane z analizy dokumentacyjnej, walidacji eksperckiej i warsztatu partycypacyjnego z 81 uczestnikami w Bilbao w grudniu 2025 roku.

## Otwarta pedagogika i zwrot ku praktyce

Otwarta pedagogika przesuwa studenta od konsumenta do współtwórcy: zadanie wytwarza coś, co jest publikowane, licencjonowane i nadaje się do ponownego użycia. [[clinton-lisell-open-pedagogy-ai-tools-2026|Clinton-Lisell (2026)]] dostarcza najczystszego testu tej idei w dziedzinie. Dwie grupy kursu wprowadzającego do [[early-childhood-elementary-ai-education|rozwoju dziecka]] aktualizowały ten sam podręcznik, jedna z nich przy użyciu narzędzi generatywnej SI. W 113 zadaniach studenci obu grup raportowali wzrost umiejętności [[information-and-media-literacy|kompetencji informacyjnych i medialnych]], a przyrost był statystycznie nieodróżnialny między grupami: efekt czasu F(1, 84) = 47,30, p < 0.001, częściowe η2 = 0,36, wobec interakcji czasu i grupy F(1, 84) = 0,04, p = 0,85. Grupa z SI wykonała więcej pracy i uzyskała nieco niższe wyniki: 174,73 wobec 173,86 na 180.

Praktyka ma własną literaturę o dojrzałości. [[duan-open-educational-practices-evolution-2026|Duan (2026)]] przesiała 540 rekordów do czternastu modeli otwartej praktyki edukacyjnej według [[meta-analysis-systematic-review|PRISMA]] 2020, porównała je w trzech wymiarach i doszła do wniosku, że generatywna SI leży u podstaw ustalonych modeli, zamiast je wypierać — argument, który artykuł umieszcza wobec [[tpack|TPACK]]. [[ahmadfard-interactive-oer-review-2026|Ahmadfard (2026)]] dochodzi do podobnego wniosku co do interaktywności w przeglądzie uporządkowanym sięgającym 1970 roku: funkcje interaktywne są bardziej argumentem projektowym niż wykazanym efektem, a najsilniejsze rozmiary efektów, które raportuje, są zapożyczone z wcześniejszych prac z [[physics-education|dydaktyki fizyki]], a nie zmierzone w OER.

Dwa dalsze badania pokazują, jak szybko warstwa praktyki staje się warstwą zarządzania. [[patino-ai-international-cooperation-open-education-2026|Patiño, Martínez-Pérez, Ramírez-Montoya i Miranda (2026)]] dokumentują rezydencję UNESCO i ICDE ze 110 uczestnikami z 13 krajów w 10 zespołach, ale ich podstawa ankietowa to 72 odpowiedzi z 54 instytucji bez wskaźnika odpowiedzi, co jest słabym wsparciem dla planu działań nakierowanego na Agendę ONZ 2030. A [[guo-teachers-ai-literacy-open-education-practices-2026|Guo, Lu i Gao (2026)]] ankietowali 512 nauczycieli z 30 chińskich prowincji, czy kompetencje w zakresie SI przekładają się na otwartą praktykę nauczania, znajdując pośrednią ścieżkę przez zachowania innowacyjne o wartości 0.218 przy niskim wsparciu instytucjonalnym, która spada do nieistotnych 0.042 przy wysokim wsparciu.

Problem licencjonowania to miejsce, gdzie otwarta praktyka i [[generative-ai|generatywna SI]] zderzają się w praktyce terenowej. [[jordan-faculty-ai-oer-creation-2025|Jordan i in. (2025)]] zapłacili siedmiorgu pracownikom naukowym za budowanie otwartych materiałów z ChatGPT w ośmiotygodniowej kohorcie i odkryli, że własny dorobek programu nie mógł udźwignąć licencji Creative Commons: tekst wygenerowany przez model trafia do domeny publicznej bez autorstwa, do którego licencja mogłaby się przyczepić. Argumentują za rozdzieleniem warstwy licencjonowanej od generowanej przez model. Drugie podejście trzyma model wewnątrz kursu: [[powell-chatbot-enhanced-oer-composition-2026|Powell i in. (2026)]] wytrenowali asystenta pisania na jednym otwartym podręczniku i jego dokumentach kursowych, tak że asystent rozszerza zasób, zamiast go zastępować, a [[beznosko-local-ai-rag-physics-oer-2026|Beznosko i in. (2026)]] pokazują ten sam ruch na lokalnym sprzęcie, generując quizy z materiałów prowadzącego, bez wysyłania czegokolwiek do dostawcy.

## Równość, zrównoważoność i Globalne Południe

Argument o [[equity-in-ai-education|równości]] za otwartą treścią jest najstarszy: zasobu bez ceny nie da się wycenić poza zasięgiem. Jest też tym, który najłatwiej założyć, a najrzadziej testować. Wersje z ery SI są ostrożniejsze. Atenas i współpracownicy ujmują OER jako dźwignię dla społeczności marginalizowanych i dla sensownego udziału w gromadzeniu danych, ostrzegając zarazem, że nadmierne poleganie na generowanych zasobach grozi dewaluacją ludzkiej [[creativity|kreatywności]] i osądu. Tlili i współpracownicy nazywają mechanizmy, przez które generowanie degraduje tę dźwignię: błąd tłumaczenia, uprzedzenie w danych treningowych i pętlę [[hallucination-risk|halucynacji]], w której wygenerowana treść jest wtórnie wtapiana w dane treningowe kolejnego modelu.

Zrównoważoność wchodzi dwukrotnie: jako finansowanie i jako energia. Argument o cyfrowych dobrach publicznych jest w istocie argumentem o zrównoważoności: rozdrobnione dobro wspólne plików finansowanych z grantów nie przeżywa swoich grantów, podczas gdy publicznie zarządzana infrastruktura może. Wątek środowiskowy pojawia się w szerszej literaturze o otwartości i w koncepcji [[sustainability|zrównoważoności]], gdzie raportowanie kosztu wnioskowania modelu traktuje się jako obowiązek otwartej praktyki, a nie dodatek.

Wymiar [[global-south|Globalnego Południa]] to miejsce, gdzie dowody są najcieńsze. Niezachodnie przypadki z tej partii są realne, ale nieliczne: latynoamerykańska rezydencja kooperacyjna, chińscy nauczyciele otwartych uniwersytetów i ujęcie infrastruktury jako warunku wstępnego uczestnictwa. Twierdzenia, że otwartość automatycznie redystrybuuje zasoby, nie są poparte tymi badaniami, a kilka z nich mówi to wprost.

## Gdzie systemy pisania i rekomendacji spotykają się z argumentem

Dwa teksty z tej partii dotyczą systemów produkcji, a nie polityki. [[peng-personalized-recommendation-oer-2026|Peng (2026)]] opracowuje hybrydowy rekomender głęboki dla OER i raportuje 93,6 proc. dokładności, 92,5 proc. precyzji, 91,0 proc. czułości i wynik 90,2 w mierze F1 na 2400 rekordach interakcji. Jego własna tabela porównawcza pokazuje punkt odniesienia BERT4Rec przy F1 = 90,8 i równej czułości, a sekcja o zbiorze danych pozostawia liczbę użytkowników, liczbę elementów i rzadkość jako placeholdery. Twierdzenie o modelowaniu jest skromne; wzorzec jest znajomy: przewaga nad silnym punktem odniesienia jest mniejsza niż nagłówek.

Drugi przypomina, że system generatywny może być otwarty, a jego treść zamknięta. OATutor łączy bazę kodu MIT z tekstami algebry OpenStax na licencji CC BY, co oznacza, że licencje kodu i treści muszą być utrzymywane w zgodności poprzez projekt. Ten jeden obowiązek techniczny jest najczystszą praktyczną formą relacji między otwartym oprogramowaniem a otwartą edukacją: różne obiekty, ta sama maszyneria prawna i ograniczenie zgodności, które spada na tego, kto składa oba.

## Częste błędne przekonania

**„Otwarta edukacja i otwarte oprogramowanie to ta sama otwartość.”** Dzielą maszynerię licencyjną i model produkcji i nie są wymienne. Otwarte oprogramowanie to twierdzenie o systemie, który da się zbudować i zbadać; otwarta edukacja to twierdzenie o zasobie dydaktycznym, który da się użyć i dostosować. Szkoła może działać w całości na otwartym oprogramowaniu i zamkniętym podręczniku — i wiele tak robi.

**„Otwarte znaczy darmowe dla studenta i to cała korzyść.”** Koszt jest mierzalną połową. Drugą połową jest zezwolenie: zasób, który można zrewidować, to zasób, który druga instytucja może poprawić, przetłumaczyć i zlokalizować. Badania z tej partii raportują ukończenie i satysfakcję znacznie częściej niż adaptację, dlatego twierdzenie o adaptacji pozostaje w dużej mierze nieprzetestowane.

**„SI czyni treść tak tanią, że OER staje się przestarzałe.”** Dostępna jest interpretacja przeciwna i lepiej poparta. Jeśli generowanie jest niemal darmowe, dobrami rzadkimi stają się licencja, ślad atrybucji, proces przeglądu i utrzymywana platforma. Dlatego ta literatura zbiega się ku zarządzaniu i infrastrukturze, a nie produkcji.

**„Dodanie narzędzi SI do otwartego zadania poprawia uczenie się.”** Jedyny quasi-eksperymentalny test tutaj wykazał postrzegany wzrost umiejętności w obu grupach, bez wykrywalnej różnicy między nimi, obok wyższego ukończenia i nieco niższych wyników w grupie z SI. SI zmieniła to, co studenci wytworzyli, a nie zmieniła tego, czego — jak deklarowali — się nauczyli.
