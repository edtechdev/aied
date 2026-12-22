---
title: "Jak napisać politykę dotyczącą SI na kursie i zakomunikować ją studentom?"
created: "2026-09-16T15:58:20-04:00"
connected_faqs: [should-we-use-ai-detectors, redesign-assessment-ai-era, institutional-ai-policy, asynchronous-online-courses-ai, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_resources: [teaching-ai, georgia-tech-academic-ai-playbook]
connected_podcasts: [design-dont-detect]
weight: 70
type: faq
foundations: [framing-ai-use-for-students, reducing-ai-misuse]
assessment: [assessment, academic-integrity]
ethics: [ai-use-disclosure]
research_method: [literature review, survey]
audience: [instructors, curriculum designers]
level: [higher ed, secondary]
methods: [qualitative-research]
institutions: [educational-policy-ai]
updated: "2026-12-03T01:45:00-05:00"
translation_of: faqs/course-ai-policy
source_updated: "2026-12-16T11:29:00-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

Trzy tygodnie przed semestrem szablon sylabusa ma rubrykę „polityka dotycząca SI”, a w niej widnieje: patrz uniwersyteckie zasady uczciwości akademickiej. Albo kurs kolegi wrócił z serią prac, o których nikt nie sądzi, żeby powstały w sali, a czwartkowe zebranie programowe kończy się prośbą, by każdy kurs zapisał swoje stanowisko na piśmie. Albo polityka jest już napisana, a okres oceniania pokazuje, które jej zdania da się faktycznie zastosować.

Konkluzja: nazwać zadania, które się ocenia, powiedzieć, co SI może robić przy każdym z nich, umieścić deklarację w jednym miejscu i egzekwować na podstawie dowodów, które można zobaczyć. Pięć konkretnych zezwoleń trzyma się lepiej niż strona zakazów. Polityka, która sama się wyjaśnia, wykonuje pracę [[assessment|projektowania oceniania]] i komunikacji jednocześnie, dlatego kosztuje jedno popołudnie, a oszczędza semestr sporów.

Wszystko poniżej dotyczy dokumentu na poziomie kursu, dla jednego modułu, kursu lub ścieżki programowej. Założenie jest takie, że rozstrzygnięto już, co się ocenia; praca polega tu na tym, by to powiedzieć i sprawić, żeby się utrzymało.

## W skrócie

**1.** Zinwentaryzować zadania podlegające ocenie i przy każdym zapytać, co konkretnie się ocenia. Granica wynika z tej odpowiedzi.

**2.** Pisać zasadę na poziomie kroku: burza mózgów dozwolona, formułowanie celów nie. Dobór obrazów dozwolony, projektowanie przekazu na poziomie slajdu nie.

**3.** Umieścić streszczenie w sylabusie, obowiązujące brzmienie w karcie zadania i powiedzieć zasadę na głos raz, w momencie gdy po raz pierwszy zaczyna obowiązywać.

**4.** Wskazać jedno standardowe miejsce i formę ujawnienia i utrzymywać koszt deklarowania niższy niż koszt ukrywania.

**5.** Egzekwować na podstawie pracy, którą można zaobserwować: dziennika promptów, ćwiczenia w sali, ustnej relacji. Wyniki detektorów zostają poza ścieżką egzekwowania.

## Zacząć od zadań, które się ocenia

Najjaśniejszą wypracowaną metodą jest [[mccorkle-aligned-genai-course-policy-2025|McCorkle (2025)]], która zastępowała ogólny zakaz, w który studenci nie wierzyli, że ich dotyczy. Tę porażkę trzeba odczytać trafnie: chodziło o niedopasowanie, a nie o bunt, i studenci nie postrzegali swojego zachowania jako nieuczciwego. Z zasadą, o której już zdecydowali, że nie dotyczy ich, nie da się dyskutować; można ją tylko ignorować.

Metoda McCorkle przebiega w czterech przejściach. Zinwentaryzować każde zadanie w projekcie semestralnym, przy każdym zapytać „co konkretnie oceniam?”, dobrać do każdego zadania prawdopodobne zawodowe użycie [[generative-ai|generatywnej SI]], a potem rozstrzygać zadanie po zadaniu. Każda decyzja waży potrzebę oceny zdolności wobec wartości zbudowania kompetencji, której student użyje w pracy.

Wynik jest celowo nierówny. Burza mózgów jest dozwolona; formułowanie konkretnych i mierzalnych celów uczenia się nie. Dobór obrazów jest dozwolony; projektowanie przekazu na poziomie slajdu nie. Scenariusze i narracja są dozwolone, z wymaganą oceną wyniku SI. Wypisana, ta lista wygląda arbitralnie, dopóki nie przeczyta się uzasadnienia obok każdej linijki, dlatego uzasadnienia podróżują razem z zasadami.

## Rozstrzygnąć, jak surowa ma być zasada, wiedząc, co robią inni

Dwa punkty danych mówią, jak w tym roku wygląda normalna polityka, i oba warto zabrać na zebranie, na którym ktoś proponuje zakaz.

Analiza treści **116 instytucjonalnych polityk dotyczących generatywnej SI** ze 131 amerykańskich uniwersytetów kategorii R1 oraz **98 sylabusów informatycznych** z 54 z nich pokazała, że instytucje są szeroko przychylne korzystaniu: 63% zachęca do korzystania z generatywnej SI, 41% oferuje szczegółowe wytyczne dla sali, 27% zniechęca. Połowa sylabusów (50%) zakazuje korzystania wprost, 41% dopuszcza częściowe użycie w określonych działaniach, a 7% komunikuje zachętę. [[genai-policies-higher-ed-computing|Ganguly i wsp. (2026)]] nazywają to luką między podejściem odgórnym a oddolnym. 92% sylabusów podaje wyraźne wytyczne, a jednak zasady lokalne odchodzą od wytycznych instytucji i tylko w 47 instytucjach oba poziomy były wykrywalne. Cytowanie to jedyny wymóg, co do którego oba poziomy się zgadzają, w 83% sylabusów.

[[chirikov-regulate-ai-syllabi-2026|Chirikov (2026)]] śledził ponad 31 000 sylabusów na dużym teksańskim publicznym uniwersytecie badawczym od 2021 do 2025 roku. Regulacja wzrosła z niemal zera przed ChatGPT do 55% kursów do jesieni 2025, a polityki w pełni restrykcyjne spadały o około 5 punktów procentowych rocznie. Do jesieni 2025 nauczyciele akademiccy najczęściej ograniczali redagowanie i rewizję (79%) oraz rozumowanie i [[problem-solving|rozwiązywanie problemów]] (65%). Najczęściej dopuszczali edycję i korektę (83%), wsparcie nauki i syntezę (80%) oraz programowanie (75%). Pomysłowość była najbardziej spornym użyciem: 46% dopuszczało, 54% ograniczało.

Brzmienie zmieniało się razem z liczbami. Wzmianki o uczciwości akademickiej spadły z 63% do 49%, odniesienia do wpływu SI na uczenie się wzrosły z 1% do 29%, a wymogi atrybucji wzrosły z 16% do 43%. Dziedzina przesuwa się od „nie oszukuj” ku „oto dlaczego ta granica chroni uczenie się”, a druga wersja jest tą, na której student może działać.

Dwie konsekwencje dla dokumentu. Bycie surowszym niż instytucja jest normalne i jest zobowiązaniem podejmowanym samotnie, bo koszt egzekwowania spada na nauczyciela. Wymóg cytowania jest niemal darmowy, skoro cztery piąte dziedziny już go stawia i żaden student nie musi zgadywać, o co chodzi.

## Umieścić każdą zasadę tam, gdzie student ją napotka

Trzy dokumenty, trzy zadania.

**Sylabus** niesie krótkie streszczenie: zadania, dozwolone użycie przy każdym, sposób ujawniania i konsekwencję przekroczenia granicy. Jeden ekran, żadnej filozofii.

**Karta zadania** niesie wyróżnioną notkę. Jedno streszczenie jest zbyt zgrubne dla złożonego projektu, i tu brzmienie McCorkle zrobiło swoje: w uzasadnieniu skierowanym do studentów w drugiej osobie, które nazywało ocenianie stojące za każdym ograniczeniem.

**Sala** niesie pierwsze ustne oświadczenie. Zasadę trzeba powiedzieć raz, w momencie gdy po raz pierwszy obowiązuje, związana z pracą, która leży przed studentami. Zasada, którą student napotyka sam, jest zasadą, którą interpretuje sam.

Mechanika ujawniania potrzebuje własnego akapitu i powinien to być najbardziej konkretny akapit na stronie. Studenci, którzy współprojektowali politykę kursu przez dociekanie kierowane, wskazali jako priorytety szkolenie studentów i nauczycieli, **standardowe procedury ujawniania**, mocniejsze wsparcie instytucjonalne i większy udział w decyzjach dotyczących SI ([[guided-inquiry-genai-course-policy-2026|Hingle i Johri (2026)]]). Trzeba powiedzieć, jak, gdzie i w jakiej formie student deklaruje użycie, i powiedzieć to raz.

[[teaching-intro-ai-course-redesign-bill-of-rights-2026|Pisan (2026)]] znalazł mocniejszą wersję tego samego ruchu: uczynić dziennik promptów ocenianym artefaktem. Gdy produkcję wykonuje model, prompt i zapis interakcji są tym, co warto wersjonować, więc deklaracja przestaje być papierologią i staje się dowodem, który student buduje.

## Pisać tylko zasady, które da się zastosować w jednym cyklu oceniania

Zasada, która wymaga monitorowania zadanie po zadaniu albo osądu, kiedy ocenianie się „zaczyna”, będzie stosowana niekonsekwentnie w obrębie grupy i przez dwóch oceniających. Niekonsekwencja jest problemem równości, zanim staje się problemem administracyjnym. Reżim zbudowany na detektorach dokłada koszt nadzoru, który spada nierówno, wraz z [[remote-proctoring|nadzorem egzaminacyjnym]] i pytaniami o retencję danych, na które na poziomie kursu może nie być odpowiedzi.

[[nash-preservice-teachers-classroom-ai-policies-2026|Nash i Burriss (2026)]] przeanalizowali 27 polityk dotyczących SI w klasie, napisanych przez przyszłych nauczycieli przedmiotu English language arts. **26 z 27 dopuszczało pewne korzystanie z SI**, niemal zawsze na warunkach, w czasie i w miejscu wskazanych przez [[teacher-role|nauczyciela]]; jedna zakazywała całkowicie. Pomysłowość była najszerzej dopuszczanym użyciem (22 z 27) i najbardziej niejednoznacznym. 22 zabraniały albo pozostawiały niejasne generowanie przez SI zdań, akapitów lub prac. 16 dopuszczało sprawdzanie gramatyki i korektę, podczas gdy 16 zakazywało tworzenia długich tekstów generowanych przez SI. A **22 z 27 w ogóle nie zajmowały się czytaniem**.

Powracającą porażką była operacjonalizacja. Jedna polityka pozwalała SI „rozruszać myślenie” i ogłaszała „tu należy postawić granicę”, nie mówiąc, gdzie ta granica jest. Taka niejednoznaczność zostawia studentów bez możliwości zastosowania się, a nauczyciela bez możliwości zastosowania spójnego standardu. To defekt, a nie kompromis.

Ustalenie Chirikova o znacznej zmienności między dyscyplinami i zadaniami przemawia za ramami, które dają nauczycielom autonomię w ich własnej dziedzinie, a nie jednym nakazem dla wszystkich, co jest też uczciwym opisem tego, czym jest polityka kursu: lokalnym osądem wewnątrz szerszej zasady.

Jest tu wymiar [[equity-in-ai-education|równości]]. Nieprzejrzyste polityki zakładają wspólną wiedzę tła o autorstwie, atrybucji i normach pracy akademickiej, więc najboleśniej dotykają studentów, którzy jej nie przynoszą. Przypadek McCorkle pokazuje, że przejrzystość demontuje część tego [[social-norms-ai-use|ukrytego programu]] i obniża szansę, że naruszenie polityki stanie się sprawą dyscyplinarną.

Najtańsza wersja tego wszystkiego jest krótka i konkretna: zadania, które się ocenia, dozwolone użycia przy każdym z nich, mechanika ujawniania i konsekwencja przekroczenia granicy, każda z dołączonym uzasadnieniem.

## Powiedzieć to na głos i uważać, co się modeluje

Zasady ujawniania nie działają same jako mechanizmy zgodności, a traktowanie ich tak, jakby działały, jest najczęstszym błędem projektowym. W [[mixed-methods-research|badaniu metodami mieszanymi]] na 409 studentach studiów licencjackich [[qu-wang-disclose-or-not-genai-2026|Qu i Wang (2026)]] stwierdzili, że nieujawnianie było **strategiczną adaptacją do postrzeganych norm rówieśniczych i niskiego interpretacyjnego [[trust|zaufania]] do nauczycieli**, a nie zaniedbaniem moralnym. Postrzegane ujawnianie przez rówieśników i komfort z nauczycielem były najsilniejszymi predyktorami własnego ujawniania studentów; wyłączenie moralne miało słabsze efekty.

To zostawia dwa zasoby, które faktycznie się kontroluje: to, w co studenci wierzą, że robią ich rówieśnicy, oraz to, czy ufają, że deklaracja zostanie odczytana sprawiedliwie. Oba reagują na to, jak mówi się o zasadzie w pierwszym tygodniu. Żaden nie reaguje na surowość brzmienia.

[[student-rationalization-ai-writing|Kim i wsp. (2026)]] wskazali **pięć odrębnych miejsc**, w których żyje rzeczywista polityka kursu: intencja nauczyciela, formalna polityka, interpretacja studenta, własna zasada studenta i praktyka studenta. Luki między nimi są systemowe. Skatalogowali też **23 racjonalizacje w sześciu klasach**, którymi studenci uzasadniali korzystanie z SI w [[writing-education|pisaniu akademickim]], od „nie ma ludzkiej ofiary” po „obojętność nauczyciela”. Te racjonalizacje były doraźne i następcze: studenci wyjaśniali zachowanie, które już się zdarzyło, zamiast rozumować wcześniej, dlatego jaśniejsze brzmienie i surowsza detekcja same nie zamykają luki.

Jedna uczestniczka, która chciała przestrzegać surowej zasady „żadnej SI”, nadal z SI korzystała i powiedziała, że zakaz „tworzy we mnie konflikt, bo łamię zasady”. Zakaz wzmógł konflikt moralny, nie zapobiegając użyciu. Zasada, która produkuje poczucie winy bez zgodności, eroduje relację potrzebną do ujawniania.

Trzeba też uważać, co się modeluje. Większość zadań na kursie Pisana ujawniała prompt użyty do ich wygenerowania, a jedna studentka odczytała tę przejrzystość jako **pozwolenie**: „zależność od ai u nauczyciela przy ocenianiu i tworzeniu zadań sprawiała też, że trudno było nie używać ai do zadań w ten sam sposób”. Modelowanie normy jest częścią polityki tak, jak jej doświadczają studenci, niezależnie od tego, co mówi sylabus.

Oświadczenie do adaptacji:

> **Korzystanie z SI na tym kursie.** Celem jest, by po ukończeniu kursu student potrafił X samodzielnie, dlatego X jest oceniane bezpośrednio. SI można wykorzystać do [dozwolone użycia] przy [lista zadań]; nie można jej wykorzystać do [ograniczone użycia], bo to jest oceniane. Jeśli SI zostanie użyta w jakimkolwiek miejscu pracy, należy wskazać w [jedno nazwane miejsce, np. wiersz ujawnienia przy każdej pracy], do czego jej użyto, i wkleić prompty. Ujawnienie nigdy nie obniży oceny. Konsekwencję niesie brak ujawnienia użycia. W razie wątpliwości, czy użycie jest dozwolone, należy zapytać przed oddaniem pracy, a nie po.

To ostatnie zdanie przenosi punkt decyzyjny przed wykonanie pracy, czyli w jedyne miejsce, w którym pytanie jest tanie w odpowiedzi.

Jedno zdanie w tym oświadczeniu robi więcej, niż się wydaje. Dwuzdaniowe przypomnienie, że generatywna SI ma działać jak tutor, a nie jak źródło odpowiedzi, wystarczyło w trwającym semestr randomizowanym badaniu z 1024 studentami pierwszego roku programowania, by natychmiast podnieść promptowanie zorientowane na uczenie się o 8 punktów procentowych, a o 6 na egzaminie końcowym sześć tygodni później, bez ćwiczeń, informacji zwrotnej ani sesji utrwalającej ([[xiao-brief-instruction-prompting-skills-2026|Xiao i in., 2026]]). Zysk trafił do dwóch składników wymienionych w zdaniu, czyli barier ochronnych i protokołu tutorskiego, a nie rozłożył się na sześć, które punktuje badanie. Towarzyszą temu dwie granice: oświadczenie nie podniosło wyników egzaminu, a instrukcja, która uczyła sześciu składników wprost, dała 39 do 51 punktów. Dodaj więc to zdanie jako dolną granicę, a nie jako całą interwencję. Kosztuje jedną linijkę i dociera do każdego studenta w sali, także do tych, którzy nigdy nie zapytaliby, co znaczy „dla uczenia się”.

## Zaplanować cztery rozmowy, zanim się zdarzą

**Student, który użył SI i tego nie powiedział.** To należy potraktować jako pytanie o proces, a nie o charakter. [[mohamed-temimi-assessment-imperfect-information-disclosure-2026|Mohamed i Temimi (2026)]] modelują ocenianie jako problem informacji niedoskonałej: student wie, jak praca powstała, a instytucja widzi artefakt plus częściowe ślady. Ich model regionów odpowiedzi porównuje trzy reakcje, brak korzystania z SI, użycie [[ai-use-disclosure|ujawnione]] i użycie ukryte, i pyta, którą z nich każdy mechanizm czyni najbardziej atrakcyjną. Zakaz wyznacza formalną granicę i zostawia ukryte użycie atrakcyjnym, gdy studenci widzą detekcję jako słabą. Monitorowanie podnosi oczekiwany koszt ukrytego użycia, nie podnosząc ujawniania, więc studenci stają się ostrożni, nie stając się przejrzyści. Zezwolenie z ujawnieniem czyni uczciwe raportowanie opłacalnym tylko dopóty, dopóki koszt uczciwości pozostaje niski.

W sali oznacza to pytanie, co praca miała oceniać, prośbę, by student zdał sprawę ze swojego procesu, i odczytanie spóźnionej deklaracji jako informacji, a nie spowiedzi.

**Student, który cytuje SI do wszystkiego.** To zwykle luka umiejętności w kostiumie zgodności. Wymogi atrybucji wzrosły z 16% do 43% sylabusów, podczas gdy wzmianki o uczciwości akademickiej spadły z 63% do 49%, więc dziedzina prosi o cytowanie, a nie o spowiedź. Format trzeba określić raz, w karcie zadania, a nie w przypisie sylabusa. Warto powiedzieć, jak wygląda wystarczająca atrybucja w danej dyscyplinie, i dać jeden wypracowany przykład. Gdzie rzeczywistym problemem jest to, że student nie potrafi jeszcze wykonać pracy bazowej bez modelu, odpowiedzią jest projekt zadania.

**[[group-work|Praca grupowa]].** Pięciu studentów może mieć pięć interpretacji jednego zdania, a oceniana jest jedna praca. Dla każdego produktu grupowego trzeba rozstrzygnąć i ogłosić, czy korzystanie z SI jest dozwolone, kto je deklaruje i co się dzieje, gdy jeden członek wyjdzie poza zasadę. Zrobić to przed startem projektu, dopóki jest to pytanie planistyczne. Jeśli nie da się wskazać indywidualnego wkładu, za który członek odpowiada, lepiej ocenić zadanie jako pracę wyłącznie grupową, niż rozstrzygać autorstwo po fakcie.

**Ujawnienie, którego nie da się zweryfikować.** Niektóre deklaracje będą niepełne, a niektóre pominięcia nie do obalenia. [[bassett-ai-detectors-education-2026|Bassett i wsp. (2026)]] argumentują, że [[ai-detection|detekcji SI]] nie należy w edukacji używać w ogóle, z trzech powodów istotnych dla brzmienia zasad. Wynik detektora jest oszacowaniem probabilistycznym, którego nie da się niezależnie zweryfikować, bo pochodzenie tekstu z realnego świata jest nieznane, więc walidacja opiera się na rozumowaniu okrężnym. Wyniki detektorów nie spełniają standardu przewagi prawdopodobieństwa, którego wymaga postępowanie w sprawie [[academic-integrity|uczciwości akademickiej]]. A dychotomia człowiek kontra SI jest bez znaczenia dla pracy stworzonej z SI, a nie przez SI. Ich wniosek brzmi, że detekcja „nie chroni uczciwości akademickiej; ona ją podkopuje”.

Wskazują problem redakcyjny wart skopiowania do własnej rewizji. Zasady ograniczające korzystanie z SI „w ocenianiu” nie precyzują, kiedy ocenianie się zaczyna, więc [[ai-assisted-educational-research|badania wspierane przez SI]], planowanie lub edycja mogą być naruszeniem albo nie, w zależności od tego, kto czyta. Zamiast tego trzeba nazwać dowody procesu, które można zaobserwować: oddany prompt i dziennik interakcji, ćwiczenie wykonane w sali, ustne wyjaśnienie. Gdzie instytucja i tak uruchamia detektor, mają zastosowanie ich ostrzeżenia o przechowywaniu danych, retencji i komercyjnym wykorzystaniu pracy studentów, a obiekcja dotycząca [[privacy|prywatności]], którą podnieśli dwaj [[teacher-education|przyszli nauczyciele]], jest obiekcją, którą podniosą studenci.

## Co nauczyciele akademiccy rozumieją tu błędnie

**Surowsza polityka jest polityką bezpieczniejszą.** Bycie surowszym niż instytucja jest częste i obronne, ale koszt egzekwowania jest własny, a zasada, której nie da się stosować konsekwentnie w jednym cyklu oceniania, jest problemem równości. Należy wyciąć zasady, których nie da się prowadzić.

**Zakaz to najkrótszy komunikat, jaki jest dostępny.** W 27 politykach przyszłych nauczycieli niejednoznaczność siedziała głównie w tych permisywnych, a 22 z 27 nigdy nie zajęły się czytaniem, więc studentom zostawiono wnioskowanie. Uczestniczka u Kim i wsp. zastosowała się do zakazu, łamiąc go i czując się z tym źle.

**Ujawnienie to mechanizm zgodności.** To sygnał, a sygnały zależą od zaufania. Qu i Wang stwierdzili, że normy rówieśnicze i komfort z nauczycielem przewidują ujawnianie lepiej niż rozumowanie moralne.

**Wynik detektora rozstrzyga sporną sprawę.** Nie sięga standardu, który musi spełnić postępowanie w sprawie uczciwości akademickiej, i nie odróżnia pracy wykonanej z SI od pracy wykonanej przez SI. Sprawę trzeba budować na pracy, którą się zaobserwowało.

**Napisanie polityki to komunikacja.** Kim i wsp. wskazali pięć miejsc, w których żyje rzeczywista polityka, a dokument jest jednym z nich. Wersja, na której studenci działają, składa się z tego, co mówi się w sali, i z tego, co robi się z własnymi materiałami.

## Co się na Tobie odbije

**„Studenci po prostu to ukryją”.** Część ukryje, a pytanie projektowe brzmi, których studentów dana zasada kusi. Odstraszanie działa przez **rozróżnialność** detektora między użyciem ukrytym i pracą zgodną, a nie przez jego surowy wskaźnik wykrycia. Gdy dodatkowa czułość daje więcej nowych wyników fałszywie dodatnich niż nowych prawdziwie dodatnich, **silniejszy nadzór może uczynić ukrywanie relatywnie bardziej atrakcyjnym**, bo uczciwi studenci są karani szybciej, niż identyfikuje się ukrywających. Zezwolenie i ujawnienie to odrębne zasoby: zezwolenie przesuwa granicę dopuszczalnego użycia, ujawnienie zmienia widoczność. Trzeba zdiagnozować, gdzie zadanie przyciąga studenta najbardziej skłonnego do ukrywania, i projektować dla tego studenta.

**„Nie chcę zakazywać narzędzi, których nie potrafię wykryć”.** Nie trzeba. Zakaz to jedna z czterech reakcji projektowych, obok monitorowania, dozwolonego użycia z ujawnieniem i przeprojektowania. Przeprojektowanie zmienia to, co zadanie nagradza, i pozostaje kosmetyczne, jeśli [[rubrics|rubryka]] nadal ocenia głównie produkt końcowy. [[teaching-intro-ai-course-redesign-bill-of-rights-2026|Pisan (2026)]] pokazuje poziomy wypowiedziane wprost: SI jest wykluczona na [[cs-education|wstępnym kursie programowania]], bo outsourcowanie pierwszych pętli usuwa to, czego się uczy; zachęcana w projektach ze struktur danych (Copilot dozwolony) i wykluczona z egzaminów pisanych ręcznie; pomoc w nauce i powtórce na wyższym kursie systemów; i **wymagana** na samym kursie o SI, gdzie jedna granica niosła większość ciężaru. Model może pisać kod, a refleksje muszą być własnym głosem studenta. Egzaminy usunięto całkowicie, a ocenianie przeniesiono na pracę, której model nie napisze po cichu za studenta.

**„Polityka mojej instytucji już to obejmuje”.** Mniej, niż się wydaje. Luka biegnie w obie strony: 92% sylabusów podaje wyraźne wytyczne, zasady lokalne odchodzą od wytycznych instytucji, a tylko w 47 instytucjach oba poziomy były wykrywalne. Zamówienia, dane i cykle przeglądu należą do [[institutional-ai-policy|Jak napisać]], ale przełożenie na salę należy do nauczyciela. Nash i Burriss konkludują, że instytucje muszą wyposażyć nauczycieli zarówno w zdolność przyjmowania, jak i odmawiania, wraz z wytycznymi i [[educational-development|rozwojem zawodowym]], które pozwalają nauczycielowi odrzucić konkretne użycie SI bez bycia ukazanym jako zacofany. Technodeterminizm ich uczestników przeczył ich własnym zobowiązaniom [[pedagogy|pedagogicznym]]. Polityka instytucjonalna nie jest osłoną dla własnego osądu.

**„Nie ma czasu przepisać sylabusa w tym miesiącu”.** Wystarczy przeprowadzić inwentaryzację raz, na zadaniu, które niepokoi, i zabrać wynik prosto do karty zadania. Zdanie w sylabusie może poczekać do następnego cyklu rewizji. Studenci i tak działają na podstawie karty zadania.

## Co zrobić w tym tygodniu

**1.** Zinwentaryzować zadania podlegające ocenie i zapisać obok każdego „co konkretnie oceniam?”, zanim podejmie się jakąkolwiek decyzję o SI.

**2.** Rozstrzygać zadanie po zadaniu i sprawdzić, którą reakcję każda decyzja czyni najbardziej atrakcyjną dla studenta najbardziej skłonnego do ukrywania.

**3.** Napisać zdanie o ujawnianiu: jedno miejsce, jeden format, jeden wypracowany przykład wystarczającej atrybucji.

**4.** Nazwać dowody, które przyjmie się w sporze (dziennik promptów, praca w sali, ustna relacja), i odrzucić każdą zasadę, której nie da się wobec nich sprawdzić.

**5.** Powiedzieć zasadę na głos na następnych zajęciach, w momencie gdy po raz pierwszy obowiązuje, z uzasadnieniem obok każdego ograniczenia.

## Dokąd dalej

Zarządzanie, polityka danych, zamówienia i cykle przeglądu należą do [[institutional-ai-policy|Jak napisać]]; nakazane zasady instytucjonalne i okręgowe leżą przy [[educational-policy-ai|polityce edukacyjnej dotyczącej SI]] i [[governance|zarządzaniu]]. Przebudowa zadania tak, by ocena nadal wspierała obronny wniosek, leży przy [[redesign-assessment-ai-era|przeprojektowaniu oceniania w erze SI]], argument o egzekwowaniu jest w [[reduce-ai-cheating|ograniczaniu oszukiwania z użyciem SI]], decyzja o detektorze w [[should-we-use-ai-detectors|kwestii używania detektorów SI]], a schemat etykiet w [[ai-assessment-scale-reform|reformie skali oceniania z SI]].
