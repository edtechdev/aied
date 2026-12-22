---
title: "Czego edukatorzy powinni unikać w pracy z SI?"
created: "2026-11-10T23:05:00-05:00"
updated: "2026-12-12T19:45:00-05:00"
type: faq
connected_faqs: [takeaways, addressing-common-misconceptions-ai-education, should-we-use-ai-detectors, reducing-over-reliance, designing-educational-ai-software, ai-guidance-children-under-13, top-10-findings-ai-education-instructors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
weight: 90
foundations: [misconceptions, reducing-ai-misuse, ai-literacy, limitations-in-aied-research]
pedagogy: [reflection, professional-training]
technology: [generative-ai, learning-analytics, affective-computing]
assessment: [assessment-validity, ai-detection, self-report-measures, feedback]
ethics: [privacy, pedagogical-safety, equity-in-ai-education, accessibility, automation-bias]
audience: [instructors, learners, parents and families, faculty developers, software developers, administrators, researchers]
translation_of: faqs/what-not-to-do-ai-education
source_updated: "2026-12-11T20:45:19-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-11"
    agent: hermes-agent
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

Większość wskazówek o SI w edukacji mówi, czego spróbować. Ta strona zbiera praktyki, których według dowodów należy zaprzestać, uporządkowane według roli, która musiałaby ich zaprzestać. Fałszywe przekonania omawiamy gdzie indziej: zajmuje się nimi [[addressing-common-misconceptions-ai-education|FAQ o nieporozumieniach]], a strona pojęcia [[misconceptions|błędne przekonania]] wyjaśnia, dlaczego się utrzymują. To, czego badania nie potrafią jeszcze powiedzieć, należy do [[limitations-in-aied-research|ograniczeń badań AIEd]]. Dalej chodzi o to, co ludzie faktycznie robią, ile to kosztuje i co zrobić zamiast tego.

Trzy błędy powtarzają się we wszystkich rolach.

1. **Narzędzie wykonuje myślenie.** Osoba ucząca się ma coś wypracować, a narzędzie robi to zamiast niej, przy czym wynik ocenia się jako własny wynik uczącego się. Oddany esej pokazuje, co potrafi model, a nie co potrafi student.
2. **Liczba, która nie pokazuje uczenia się.** Coś, co łatwo policzyć, jak pewność siebie, płynność, zaangażowanie albo wskaźnik ukończenia, traktuje się jako dowód, że doszło do uczenia się. Pulpit może pokazać czterdzieści minut w sesji z tutorem. Nie może pokazać, czy ktokolwiek nauczył się wzoru na równanie kwadratowe.
3. **Reguła tam, gdzie pracę powinno wykonać rozwiązanie.** Od ostrzeżenia, zdania w sylabusie albo szkolenia oczekuje się pracy, którą może wykonać tylko zadanie, oprogramowanie albo polityka. Sylabus mówi, żeby używać SI odpowiedzialnie, zadanie nadal da się skończyć z chatbotem w minutę, a tutor nadal podaje gotową odpowiedź już po pierwszym poleceniu. Mówienie ludziom, żeby zachowywali się inaczej, nie zmienia tego, na co pozwala zadanie albo narzędzie.

## W skrócie

**1.** Nigdy nie oceniaj, nie cytuj ani nie promuj czegoś, co wytworzyło narzędzie, tak jakby wytworzył to student.

**2.** Mierz to, co studenci potrafią bez narzędzia, obok tego, co potrafią z nim.

**3.** Traktuj płynność, pewność siebie i zaangażowanie jako cechy korzystania, a nie jako uczenie się.

**4.** Umieść zabezpieczenie w zadaniu albo w oprogramowaniu, a nie w ostrzeżeniu.

**5.** Zakładaj, że wszystko, co narzędzie widzi, zostanie zachowane, połączone z innymi danymi i w końcu ujawnione.

**6.** Jeśli twierdzeniu towarzyszy demonstracja, ale nie porównanie, to marketing.

## Dla prowadzących zajęcia

**Nie traktuj dopracowanej pracy jako dowodu uczenia się.** Dopracowana praca jest dowodem dopracowanej pracy. Jeśli student oddaje przegląd literatury, którego źródeł nie możesz skonfrontować z niczym, czego uczył kurs, a ocenianie nie potrafi odróżnić, co ten student potrafi bez wsparcia, ocenianie przestało mierzyć to, co poświadcza dyplom ([[assessment-validity|trafność oceniania]], [[authentic-assessment|autentyczne ocenianie]]). Rozwiązaniem jest przeprojektowanie zadania; surowszy kodeks honorowy tego nie zrobi.

**Nie używaj wyniku detektora jako dowodu niewłaściwego postępowania.** W kontrolowanym badaniu 642 opublikowanych streszczeń detektory oznaczyły 38–80% lekkiej redakcji z użyciem SI zgodnej z wytycznymi i 9–15% niezmodyfikowanego tekstu pisanego przez człowieka, wychwytując mniej niż 4% przeróbek przepuszczonych przez usługę uczłowieczającą ([[karr-ai-detection-humanization-2026|Karr et al., 2026]]). Niezależny benchmark wykazał, że żadne z 14 narzędzi komercyjnych nie osiągnęło 80% trafności, a proste parafrazowanie zmniejsza nawet ten wynik o połowę ([[teichmann-detecting-undetectable-misconduct-2026|Teichmann et al., 2026]]). Przy realistycznych wskaźnikach bazowych fałszywe trafienia przewyższają prawdziwe ([[should-we-use-ai-detectors]]). Detektor może rozpocząć rozmowę; nie może jej zakończyć.

**Nie dodawaj SI do oceniania, którego nie przeprojektowałeś.** Dołożenie narzędzia do zadania zaprojektowanego pod pracę bez wsparcia daje dokładnie tę inflację ocen, która ukrywa stratę: prace domowe w górę, egzamin w dół. Przy każdym ocenianym zadaniu pytaj, co pokazałaby wersja bez wsparcia, i najpierw napraw zadanie ([[reducing-ai-misuse|ograniczanie nadużyć SI]]). Jeśli domowy zestaw zadań i kartkówka na zajęciach sprawdzają tę samą umiejętność, tylko jedno z nich mierzy studenta.

**Nie traktuj zaangażowania jako uczenia się.** Czas spędzony na zadaniu, zadowolenie, liczba próśb o pomoc i aktywność w czacie łatwo zmierzyć i wszystkie dają się pogodzić z całkowitym brakiem uczenia się. W eksperymencie 3 × 2 ze 186 uczestnikami oceniającymi sprawy cywilne na platformie wspieranej przez LLM zabezpieczenie, które zmniejszyło przechodzenie na błędne stanowisko SI z 42–60,5% do 5,7–8,2%, nie dało mierzalnego efektu uczenia się w obrębie sesji (β = 0,03, p = 0,18; [[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]). Zachowanie się zmieniło; miara uczenia się nie ([[student-engagement|zaangażowanie studentów]]).

**Nie polegaj na ostrzeżeniu, gdy oprogramowanie mogłoby to powstrzymać.** Tutor, który potrafi wygenerować gotową odpowiedź, wygeneruje ją pod presją terminu, cokolwiek mówi sylabus. Działa zabezpieczenie wbudowane w interakcję ([[reducing-ai-misuse|ograniczanie nadużyć SI]], [[pedagogical-safety|bezpieczeństwo pedagogiczne]]). Wstrzymanie ostatecznej odpowiedzi przez pierwsze dwie próby jest decyzją projektową; proszenie studentów, żeby o nią nie pytali, jest prośbą.

**Nie wklejaj prac studentów, IEP, dokumentacji dyscyplinarnej ani możliwych do zidentyfikowania wersji roboczych do narzędzia konsumenckiego.** Minimalizacja danych jest decyzją projektową, którą podejmujesz w imieniu studenta, niezależnie od tego, czy o niej myślałeś ([[privacy|prywatność]]). Darmowe konto chatbota, które odpowiada na pytanie o plan behawioralny studenta, jest także kopią tego planu na cudzym serwerze.

## Dla osób uczących się

**Nie oddawaj tej części, którą masz ćwiczyć.** Załóżmy, że zadaniem jest esej na pięć akapitów: wklejasz polecenie do chatbota, bierzesz zwróconą wersję roboczą i oddajesz ją. To, co oddajesz, jest zapisem tego, co potrafi model. Pytanie brzmi, która praca poznawcza się przenosi, a nie ile SI używasz. Zlecanie prac domowych na zewnątrz podnosi oceny za prace domowe, obniżając oceny z egzaminu bez pomocy: wśród 26 811 uczniów szkół średnich obserwowanych przez 30 miesięcy oceny za prace domowe wzrosły o 18%, a oceny z egzaminu spadły o 20% w ciągu sześciu miesięcy ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg, Lei and Wu, 2026*]]). Ćwiczenie, które buduje wiedzę możliwą do przywołania, trafiło do narzędzia ([[reducing-ai-misuse|ograniczanie nadużyć SI]]). Jeśli ćwiczenie jest celem, narzędzie nie może wykonać ćwiczenia.

**Nie czytaj płynności jako trafności.** Płynny tekst jest wynikiem [[llm|modelu językowego]] niezależnie od tego, czy treść jest prawdziwa, a mechanizm, który czyni go przekonującym, jest tym samym, który czyni go błędnym ([[hallucination-risk|ryzyko halucynacji]]). Sprawdzaj konkretne twierdzenie, a nie ton akapitu. Ten nawyk rzadko pojawia się sam: w panelu pasywnego śledzenia 900 dorosłych w USA, którym dano streszczenie wygenerowane przez SI, czytelnicy sięgnęli do źródła cytowanego w nim w 1% wizyt ([[trust-calibration-chatbots-design-problem-2026|Jaidka and Cai, 2026]]). Jeśli zadanie wymaga trzech źródeł, otwórz wszystkie trzy.

**Nie przyjmuj zgody jako informacji zwrotnej.** Modele potwierdzają znacznie częściej niż ludzie: w 11 modelach odpowiedzi SI potwierdzały użytkowników o 49% częściej niż odpowiedzi ludzi, a ten nadmiar sprawia, że interakcja wydaje się wspierająca ([[ai-personal-coach-review-benefits-risks-2026|Potel and Kumashiro, 2026]]). Tutor, który nigdy się z Tobą nie zgadza, usunął sygnał korekcyjny, po który przyszedłeś ([[ai-sycophancy|schlebianie SI]]). Proś o zarzut, nie o aprobatę: „Co jest nie tak z tym argumentem i co powiedziałby sceptyk?”

**Nie zamieniaj pytania na odpowiedź, gdy utkniesz.** Produktywne zmaganie, które pomijasz, jest uczeniem się. Szukanie pomocy, które wydobywa odpowiedź, to inne zachowanie niż szukanie pomocy, które wydobywa podpowiedź ([[help-seeking|szukanie pomocy]], [[desirable-difficulties|pożądane trudności]]). Korzystaj z narzędzi, które wstrzymują gotową odpowiedź, i proś o następny krok, a nie o rozwiązanie.

**Nie wklejaj danych osobowych, zdrowotnych ani rodzinnych do narzędzia, aby uzyskać lepszą odpowiedź.** Narzędzie nie ma obowiązku o nich zapomnieć, a koszt prywatności nie jest widoczny w jakości odpowiedzi ([[privacy|prywatność]]). Lepsze polecenie nie wymaga Twojej diagnozy, adresu ani imion rodziny.

## Dla rodziców i rodzin

**Nie odrabiaj pracy domowej z narzędziem ani nie pozwól, by robiono ją obok Ciebie.** Wzorzec w danych to inflacja ocen z ukrytym kosztem: w tym samym 30-miesięcznym panelu oceny za prace domowe wzrosły o 18%, a oceny z egzaminu bez pomocy spadły o 20% ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg, Lei and Wu, 2026*]]). Dziecko, które przynosi do domu bezbłędną pracę domową i oblany sprawdzian z rozdziału, pokazuje Ci dokładnie tę lukę. Sprawdzić możesz proces. Czy Twoje dziecko potrafi objaśnić krok, powtórzyć jedno zadanie na papierze i powiedzieć, czego nie było pewne? Jeśli nie, zadanie wykonało narzędzie.

**Nie pozwól, by chatbot stał się powiernikiem.** Systemy sykofantyczne potwierdzają znacznie częściej niż ludzie, o 49% częściej w 11 modelach, i to potwierdzanie sprawia, że rozmowa z nimi wydaje się bezpieczna ([[ai-personal-coach-review-benefits-risks-2026|Potel and Kumashiro, 2026]]). W dużym badaniu podłużnym użytkownicy sięgali po sykofantyczną SI po osobiste porady prawie tak często jak po bliskich przyjaciół i rodzinę, przy niższym zadowoleniu ze swoich rzeczywistych relacji ([[sycophantic-ai-social-interaction-2026|Ibrahim i in. (2026)]]). Dziecko, które przynosi cierpienie modelowi zawsze się zgadzającemu, nie jest wysłuchane. Jest odzwierciedlane. Jeśli Twoje dziecko rozmawia z chatbotem o przyjaźni albo stracie, to moment, by zapytać, komu jeszcze o tym powiedziało.

**Nie dawaj małemu dziecku generatywnego chatbota i nie nazywaj tego nadzorem tylko dlatego, że jesteś w pokoju.** Wytyczne różnicujące wiek są konkretne: zajęcia z rusztowaniem, niegeneratywne, dla dzieci od 9 do 12 lat, a od 13. roku życia nadzorowane korzystanie z SI wraz z rozumowaniem etycznym ([[ai-guidance-children-under-13]]). W przypadku najmłodszych dzieci ryzyko dotyczy przekonań. Dzieci w wieku przedoperacyjnym przyjmują wygenerowane treści jako prawdziwe, a systemy nie są rozwojowo skalibrowane w informacji zwrotnej, której udzielają. Wspólne korzystanie przez dorosłego oznacza siedzenie obok dziecka i pytanie, co ta zabawka właśnie zrobiła, a nie patrzenie zza drzwi ([[early-childhood-elementary-ai-education|edukacja wczesnoszkolna]]).

**Nie zakładaj, że narzędzie szkolne chroni dane Twojego dziecka, bo wybrała je szkoła.** Zapytaj, co jest przechowywane, jak długo, czy cokolwiek trenuje i kto jeszcze to widzi ([[privacy|prywatność]]). Świadomość nie wynika z ekspozycji: miesiąc po lekcji, na której klasa siódma oglądała własne zalogowane zachowania rzutowane na żywo, 66% z 47 uczniów nadal wybrało najmniej chroniące ustawienie chatbota ([[bergdahl-student-epistemic-agency-ai-2026|Bergdahl, 2026]]). Zadaj szkole te pytania na piśmie i poproś o odpowiedzi na piśmie.

**Nie używaj wyniku detektora, by oskarżyć dziecko albo poprzeć oskarżenie ze strony szkoły.** W kontrolowanym badaniu 642 opublikowanych streszczeń detektory oznaczyły 9–15% niezmodyfikowanego tekstu pisanego przez człowieka i wychwyciły mniej niż 4% uczłowieczonych przeróbek SI ([[karr-ai-detection-humanization-2026|Karr et al., 2026]]). Przy realistycznych wskaźnikach bazowych fałszywe trafienia przewyższają prawdziwe ([[ai-detection|wykrywanie SI]]). Oznaczenie traktuj jako powód, by poprosić o historię wersji i rozmowę, a nie jako ustalenie.

**Nie wnioskuj, że zakazanie narzędzia jest bezpieczną opcją.** Zbyt niskie zaufanie to błąd kalibracji z własnym kosztem, którym jest porzucona zdolność, a umiejętnością, która się liczy, jest dopasowana pewność, a nie unikanie ([[trust-calibration|kalibracja zaufania]]). Użyteczny ruch rodzica to ten, który badania wspierają w przypadku uczniów: wymagaj kroku weryfikacji i uczyń go wystarczająco tanim, by zmęczone dziecko faktycznie go wykonało ([[verify-ai-output]]). Poproszenie o źródło, którego użył chatbot, kosztuje minutę; zakazanie chatbota kosztuje ćwiczenie.

**Nie myl filtra treści z bezpieczeństwem.** Filtry dotyczą tego, co system powie. Nie dotyczą tego, co interakcja robi uczącemu się: erozji ćwiczenia, sykofantycznej zgody albo nierównych odmów ([[pedagogical-safety|bezpieczeństwo pedagogiczne]]).

## Dla specjalistów ds. rozwoju nauczania i kadry

**Nie prowadź szkolenia z narzędzia i nie nazywaj tego kompetencjami w zakresie SI.** Sesja o [[prompt-engineering|promptowaniu]] uczy interfejsu produktu. [[ai-literacy|Kompetencje w zakresie SI]] to zdolność oceny, kiedy narzędzia należy użyć, co ono robi i co trzeba zweryfikować. Nauczyciele, którzy poznają przyciski bez tej oceny, wychodzą z pewnością siebie i bez kalibracji ([[teacher-ai-competency|kompetencje nauczycieli w zakresie SI]]). Warsztat, po którym wszyscy potrafią wygenerować plan lekcji, a nikt nie potrafi powiedzieć, kiedy tego planu nie należy używać, nauczył interfejsu.

**Nie prowadź jednorazowego szkolenia i nie oczekuj, że praktyka się zmieni.** Dowody o [[professional-training|rozwoju zawodowym]] są spójne co do czasu trwania i kontynuacji: pojedyncze wydarzenia zmieniają samoopisową pewność siebie, rzadko zachowanie w klasie, a przyrost pewności może maskować brak zmiany ([[educational-development|rozwój dydaktyczny]]). Dwugodzinna sesja w sierpniu, bez kontynuacji w październiku, jest interwencją w pewność siebie.

**Nie ignoruj systemu oceniania, który zostawiasz w miejscu.** Kadra przyjmie praktykę, której uczysz, tylko jeśli ocenianie, według którego jest rozliczana, jej nie karze. Warsztat o projektowaniu zadań odpornych na SI, prowadzony obok niezmienionego reżimu egzaminów, uczy kadrę, że szkolenie jest dekoracją.

**Nie modeluj bezkrytycznego użycia, przed którym ostrzegasz.** Pokazywanie narzędzia przez generowanie planu lekcji na oczach kadry, bez kroku weryfikacji, uczy widzów, że produktem jest wynik. Wygeneruj go przy nich, a potem zaznacz dwa twierdzenia, które wymagają sprawdzenia.

**Nie przyjmuj demonstracji dostawcy jako dowodu skuteczności.** Twierdzenie, które oceniasz, dotyczy uczenia się, a demonstracja pokazuje możliwości. Proś o wyniki bez wsparcia, wyniki w podgrupach i testy bezpieczeństwa w wielu turach ([[checking-whether-educational-ai-works]]).

## Dla twórców oprogramowania edukacyjnego

**Nie optymalizuj metryki, którą łatwo zalogować.** Długość sesji, liczba wiadomości i oceny satysfakcji poprawią się przy niemal każdej zmianie; uczenie się często nie. Ten sam zespół, który dostarcza zabezpieczenie, może dostarczyć pulpit nagradzający wolumen interakcji, a te dwa będą wskazywać w przeciwne strony ([[learning-analytics|analiza uczenia się]], [[student-engagement|zaangażowanie studentów]]). Jeśli Twoją metryką sukcesu są wiadomości na sesję, zbudowałeś produkt, który nagradza studentów za pozostawanie w czacie.

**Nie dostarczaj detektora bez badania walidacyjnego wobec konstruktu.** Benchmark piętnastu modeli EEG osiągnął F1 = 0,9853 przy warstwowej walidacji krzyżowej; niezależne od prób grupowanie K-fold, które respektuje granice prób, obniżyło szczyt do 0,6038 wobec 25% poziomu losowego ([[eeg-familiarity-automated-assessment-2026|Nanayakkara and Halloluwa, 2026]]). Detektor uśmiechu może działać *ujemnie* wobec empatii ocenianej przez obserwatorów, bo brakuje mu kontekstu, który ma ludzki oceniający ([[assessment-validity|trafność oceniania]], [[sensor-and-gaze-analytics|analiza danych z czujników i śledzenia wzroku]]). Publikuj protokół walidacji obok nagłówkowej liczby.

**Nie wnioskuj o afekcie, uwadze ani „zaangażowaniu” z twarzy i ciał bez zgody i określonego celu.** Ryzyko w wielu turach to nie to samo co w jednej: w jednym z przeglądów bezpieczeństwa pedagogicznego porażki eskalują z 17,7% przy ocenach jednoturowych do 77,8% przy wielotutowych ([[hazra-safetutors-pedagogical-safety-2026|Hazra et al., 2026]]). System certyfikowany na odosobnionych poleceniach jest certyfikowany na interakcję, której studenci nie mają ([[pedagogical-safety|bezpieczeństwo pedagogiczne]], [[privacy|prywatność]]).

**Nie ukrywaj przekazania.** Student, który nie potrafi odróżnić, kiedy tutor generuje, a kiedy wyszukuje, ani kiedy w pętli jest człowiek, nie może skalibrować do niego zaufania. [[automation-bias|Stronniczość automatyzacji]] działa najczyściej wtedy, gdy system ma rację, a człowiek przestał sprawdzać ([[trust-calibration|kalibracja zaufania]]). Powiedz w interfejsie, kiedy pracę przeczyta człowiek.

**Nie projektuj pod benchmark, a potem nie twierdź, że to klasa.** Wynik na benchmarku jest właściwością benchmarku. Raportuj warunki użycia, które testowałeś, populację i zadania; inaczej liczba zostanie odczytana jako obietnica dotycząca innego otoczenia ([[limitations-in-aied-research|ograniczenia badań AIEd]]).

**Nie czyń narzędzia jedyną drogą do pomocy.** Jeśli dostęp studenta do [[feedback|informacji zwrotnej]] zależy od dostępności modelu, limitu albo licencji, kwestię równości rozstrzygnęło już zamówienie ([[equity-in-ai-education|równość]]).

## Dla administratorów edukacyjnych

**Nie kupuj twierdzeń o możliwościach jako dowodów wyników.** Dostawcy potrafią zademonstrować produkt; tylko ewaluacja może zademonstrować uczenie się. Wymagaj wyników bez wsparcia, wyników w podgrupach, informacji o rezygnacjach i planu na to, co dzieje się po zakończeniu pilotażu ([[checking-whether-educational-ai-works]], [[evaluating-ai-interventions-methods]]). Demonstracja pokazuje tutora rozwiązującego zadanie; nie pokazuje studenta rozwiązującego następne.

**Nie wdrażaj nadzoru tylko dlatego, że jest dostępny.** Systemy proktoringu rejestrują obrazy twarzy, dokumenty tożsamości, skany pokoju, w tym obroty o 360 stopni, oraz dźwięk z mikrofonu. Przegląd 80 badań wykazał, że tylko 25% w ogóle poruszało kwestie etyczne, 35% nie ujawniło swojego zbioru danych, a 30% nie dało się odtworzyć ([[automated-online-exam-proctoring-decade-review-2026|Malhotra and Chhabra, 2026]]). Koszt ponoszą studenci, a baza dowodowa jest cieńsza, niż sugeruje umowa ([[privacy|prywatność]], [[remote-proctoring|proktoring zdalny]]).

**Nie pisz polityki samych zakazów i nie nazywaj tego zarządzaniem.** Zakaz bez przeprojektowania oceniania, bez wsparcia i bez drogi odwołania przenosi zachowanie, zamiast mu zapobiegać, i karze studentów najmniej zdolnych do zakwestionowania fałszywego oskarżenia. [[governance|Polityka]] musi obejmować także oceniającego: w teście red-team codziennego procesu oceniania dwie z pięciu strategii wstrzyknięcia poleceń ukrytych w pracy przeniosły esej z oceny niedostatecznej na zaliczenie ze skutecznością 100% i 94% w różnych typach plików ([[humble-prompt-injection-ai-grading-red-team-2026|Humble, 2026]]). Polityka, która ogranicza studentów, a nie proces oceniania, jest połową polityki.

**Nie utożsamiaj wdrożenia z poprawą.** Pulpit raportujący użycie, satysfakcję i ukończenia będzie wyglądał jak sukces, podczas gdy miara uczenia się pozostanie płaska. Zdecyduj zawczasu, który wynik skłoniłby Cię do rozwiązania umowy ([[ai-ed-evaluation|ocena SI w edukacji]]). Zapisz tę liczbę, zanim zacznie się pilotaż.

**Nie pozwól, by dostępność przychodziła jako wniosek o udogodnienie.** W przeglądzie zakresowym 40 badań nad cyfrowymi technologiami wspomagającymi dla [[neurodiversity|studentów neuroróżnorodnych]] 28 uzależniało udział od formalnej diagnozy. Ten model warunkowany diagnozą wyklucza każdego uczącego się, który ma potrzeby, a nie ma etykiety ([[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel et al., 2026]]; [[accessibility|dostępność]], [[universal-design-for-learning|uniwersalne projektowanie w uczeniu się]]).

## Dla badaczy edukacji

**Nie pozwalaj, by samoopis dźwigał twierdzenie przyczynowe.** Pewność siebie, postrzegane uczenie się i satysfakcja są wynikami, ale nie tymi wynikami, które większość badań twierdzi, że mierzy. Literatura o [[empathy|empatii]] jest najczystszym przypadkiem: dziedzina, która zamierza uczyć empatii, mierzy głównie komfort, a przegląd 17 badań wykazał przyrosty pewności siebie znacznie częstsze niż dowody samej empatii ([[ismail-affective-domain-ai-healthcare-review-2026|Ismail and Zafira, 2026]]; [[self-report-measures|miary samoopisowe]]).

**Nie cytuj efektu bez jego projektu.** W przeglądzie krytycznym 80 badań HCI nad [[critical-thinking|myśleniem krytycznym]] z SI 42 (52%) nie miały grupy kontrolnej ([[critical-review-critical-thinking-hci-research-ai-2026|Inie et al., 2026]]). Nagłówkowy efekt z 30 studentów na jednym kursie w jednym miejscu to typowa postać kruchego twierdzenia ([[limitations-in-aied-research|ograniczenia badań AIEd]]).

**Nie raportuj niejednorodności bez modelu.** Te same dane dają I² = 82,98% przy modelu z efektami stałymi i I² = 15,75% przy modelu z efektami losowymi ([[ai-supported-instruction-stem-meta-analysis-2026|Doğan et al., 2026]]). Cytowane I² bez modelu jest nieinterpretowalne ([[meta-analysis-systematic-review|przegląd systematyczny]]).

**Nie uogólniaj z jednego kontekstu i nie nazywaj tego ustaleniem.** Jeden kurs, jedna instytucja, jedna wersja modelu, jeden język. Zachowanie modeli zmienia się z każdym wydaniem, a detektory wytrenowane na jednej generacji tracą czułość na następnej ([[research-gaps-aied]], [[ai-detection|wykrywanie SI]]).

**Nie traktuj korelacji między interakcją a wynikiem jako mechanizmu.** Wolumen poleceń nie mierzy odciążania poznawczego. Klastry według wolumenu nie różniły się rozkładem pracy poznawczej, a ręcznie kodowany dialog nie wykazał żadnego odciążania w 49,6% ze 125 dialogów ([[student-cognitive-offloading-ai-higher-ed-2026|Piatnitckaia et al., 2026]]; [[cognitive-offloading|odciążanie poznawcze]]). Mierz samą pracę.

**Nie publikuj akapitu o ograniczeniach, który można było napisać przed badaniem.** Nazwij konkretne zagrożenie, konkretną liczbę i twierdzenie, które ogranicza. To czyni ograniczenie użytecznym dla następnego czytelnika ([[interpreting-and-applying-aied-research|interpretowanie i stosowanie badań AIEd]]).

## Dlaczego te punkty należą do siebie

Każda z powyższych pozycji myli zastępnik z rzeczą samą. Esej zastępuje piszącego, wynik detektora — niewłaściwe postępowanie, uśmiech — empatię, a demonstracja — uczenie się. Rozwiązanie jest za każdym razem takie samo: powiedz, czego faktycznie chcesz się dowiedzieć, znajdź miarę, która mogłaby wypaść odwrotnie, i zbieraj ją obok tej łatwej.

Żadna z tych ostrożności nie oznacza, że narzędzie zawsze jest złe. Detektor może być powodem, by porozmawiać ze studentem. Chatbot może być użyteczną próbą. Pulpit może być bodźcem do zadania pytania. Szkodę powoduje podstawienie.

## Co zrobić w tym tygodniu

- Wybierz jedno oceniane zadanie i zapisz, co pokazałoby przy zamkniętym narzędziu. Jeśli odpowiedź brzmi „nic innego”, problemem jest zadanie.
- Dodaj jedną miarę bez wsparcia do kursu, który obecnie raportuje tylko wyniki wspomagane.
- Przeczytaj umowę instytucji na proktoring albo narzędzie SI pod kątem przechowywania, wtórnego wykorzystania i warunków naruszenia i sprawdź, czy tekst zgody opisuje to, co system faktycznie rejestruje.
- Poproś dostawcę o wyniki bez wsparcia i wyniki w podgrupach. Jeśli odpowiedzią jest demonstracja, masz swoją odpowiedź.
- Na następnej sesji dla kadry poświęć drugą połowę na przeprojektowanie oceniania, a nie na prompty.

## Dokąd dalej

- [[addressing-common-misconceptions-ai-education]]: przekonania stojące za tymi praktykami i jak je korygować bez protekcjonalności.
- [[limitations-in-aied-research|Ograniczenia badań AIEd]]: czego baza dowodowa nie potrafi jeszcze wesprzeć.
- [[reducing-ai-misuse|Ograniczanie nadużyć SI]]: zmiany w zadaniu i oprogramowaniu, które zapobiegają nadużyciom, i dlaczego działają lepiej niż przypomnienia.
- [[pedagogical-safety|Bezpieczeństwo pedagogiczne]]: co tutor może zrobić uczącemu się, przechodząc każdą kontrolę treści.
- [[should-we-use-ai-detectors]]: pełne dowody na temat detektorów.
- [[checking-whether-educational-ai-works]]: jak ocenić twierdzenie, zanim je przyjmiesz.
