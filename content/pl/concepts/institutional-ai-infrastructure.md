---
title: Infrastruktura SI instytucji (Institutional AI Infrastructure)
connected_faqs: [future-directions-aied]
type: concept
connected_resources: [mindrouter, amplify-genai, canvas-mcp]
technology: [llm, generative-ai, open-source, edtech-platform]
ethics: [privacy]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed, k 12]
discipline: [information technology]
confidence: high
contributors: [editor]
connected_concepts: [open-source, rag, privacy, governance, edtech-platform, llm, digital-divide, assessment, shadow-ai, critiques-of-ai-in-education]
connected_articles: [huijts-suilen-institutional-ai-sovereignty-gateway-2025, rodenbeck-purdue-on-prem-genai-inference-2025, rahaman-soa-on-prem-ai-gateway-2026, sheneman-mindrouter-institutional-ai-sovereignty-2026, guadalupe-academic-chatbot-local-llm-2026, zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026, pardos-borchers-institutional-workflows-oecd-2026, mcnamara-aim-cai-continuous-assessment-2026, on-premises-rag-tutoring-business-education-2026, lata-ferpa-compliant-local-llm-autograder, making-ai-work-for-students-ofs-2026, watson-generative-ai-meaning-mediating-infrastructure-2026, badarneh-obstacles-faculty-ai-jadara-university-2026, asare-strategic-foresight-ai-readiness-2026, yang-multi-level-barriers-generative-adoption-2026, natarajan-faculty-readiness-driven-digital-transformation-2026, sumra-institutional-support-students-interest-mediating-2026, gabia-ranking-challenges-adoption-elementary-education-2026, gorbunova-barriers-artificial-intelligence-adoption-instructors-2026, hadyaoui-scalable-adaptive-assessment-collaborative-elearning-2026, elger-usc-aihub-design-empirical-characterization-2026, browser-sized-agents-slm-webllm-tutor-2026]
translation_of: concepts/institutional-ai-infrastructure
source_updated: "2026-12-09T18:25:00-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
created: "2026-12-01T21:17:13-05:00"
updated: "2026-12-10T22:00:33-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Infrastruktura SI instytucji** — warstwa obliczeniowa, serwująca, routująca i kontrolna, którą instytucja utrzymuje, aby modele mogły być używane w nauczaniu, badaniach i administracji według jej własnych zasad. Obejmuje GPU i klastry, które przechowują wagi, serwery inferencji odpowiadające na żądania, [[llm|bramę]], która je rozlicza i kieruje, karty modeli i dzienniki audytu czyniące cały układ sprawdzalnym, potoki danych łączące ewidencję uczniów z modelami oraz personel, który to wszystko utrzymuje w ruchu. Nie jest tym samym obiektem co [[edtech-platform|platforma edtech]] (kontener widoczny dla uczącego się) ani [[governance|ład]] (polityka, która ogranicza oba).

## Pytania do rozważenia

- Gdzie model faktycznie działa w twojej instytucji i czy ktokolwiek potrafi wskazać osobę, która odpowiedziałaby na to bez sprawdzania?
- W której z sześciu opisanych niżej form adopcji już jesteś, a w której myślałeś, że jesteś?
- Gdyby dziewięćdziesiąt procent użycia pochodziło od dziesięciu procent użytkowników, czy licencja na stanowisko, czy rozliczana brama lepiej obsłużyłaby twój budżet — i czy wiesz, jaką formę ma twoje użycie?
- Dokument polityki mówi, że żądania nie mogą opuszczać jurysdykcji. Co w twoim stosie to egzekwuje, zamiast prosić ludzi, by o tym pamiętali?
- Kto ponosi odpowiedzialność, gdy rekomendacja dotycząca uznawania kursów jest błędna, i czy twoja infrastruktura zapisuje dość, by odpowiedzieć na to później?
- Co zmienia się w szkole podstawowej, gdy model jest mały i działa w budynku, a nie w skali granicznej i zdalnie?

## Wprowadzenie

Instytucje spędziły pierwsze lata [[generative-ai|generatywnej SI]] na kupowaniu dostępu: tu licencja na [[conversational-ai|czatbota]], tam asystent pisania, każdy z własnymi warunkami i własną ścieżką danych. Efektem jest portfel, którego nikt nie potrafi opisać jednym zdaniem, oraz zestaw pytań (gdzie trafił ten prompt, kto zatwierdził ten model, ile wydaliśmy), na które żaden pojedynczy urząd nie umie odpowiedzieć. Argument, że ta warstwa pośredniczy w znaczeniu, a nie tylko dostarcza narzędzi, jest rozwijany w [[critiques-of-ai-in-education|Krytykach SI w edukacji]].

Traktowanie SI jako infrastruktury jest odpowiedzią. Oznacza wspólną warstwę serwującą, bramę, która stosuje zasady instytucji do każdego żądania, oraz telemetrię wystarczającą, by widzieć koszt, obciążenie i awarie. Twierdzenie w literaturze nie brzmi, że jest to tańsze. Brzmi, że czyni instytucję stroną, która decyduje — co jest twierdzeniem innego rodzaju i trudniejszym do sprawdzenia.

Po stronie nauczania warstwa instytucjonalna rejestruje się głównie jako przeszkoda. W 31 badaniach nauczycieli języka angielskiego na uniwersytetach niedostatki instytucjonalne dały 68 zakodowanych odniesień do frustracji kompetencji wobec 51 w przypadku uczniów. Wsparcie instytucjonalne odpowiada za 23 odniesienia do zaspokojenia kompetencji i 5 do więzi; [[educational-policy-ai|polityka]], która jest niejasna lub której brak, to jedno z czterech ograniczeń wymienionych w przeglądzie, obok szkoleń kończących się na funkcjach narzędzi i wątłego wsparcia rówieśniczego. Instytucja, która nie zdecydowała, jest doświadczana jako zagrożenie dla kompetencji, a nie jako wstrzymane pozwolenie — i to jest strona kosztu twierdzenia, że infrastruktura czyni instytucję stroną, która decyduje. Liczby ważą uwagę w literaturze, a nie nauczycieli ([[lin-contextual-factors-language-teachers-genai-2026|Lin i wsp., 2026]]).

Zebrane tu prace poszerzają też to, co liczy się jako infrastruktura. Dwie dotyczą inferencji dla czatu i nauczania, jedna dotyczy biura rejestracji, a jedna zapisów oceniania. Gdy uznawanie kursów, [[learning-analytics|analityka]] obciążenia pracą i gromadzenie dowodów zależą od embeddingów i wywołań modeli, zaplecze biurowe jest tak samo częścią stosu jak szafa GPU. Argument brzmi, że infrastruktura jest tam, gdzie instytucja po cichu delegowała decyzję modelowi.

## Co właściwie wybierasz

Dziedzina opisuje sześć form, a nie dwie. Różnią się tym, kto trzyma dane, kto może zmienić model i kto ponosi ciężar awarii.

**Darmowe narzędzia zewnętrzne.** Personel lub uczniowie korzystają z usługi dostawcy bezpłatnie. [[intelligent-tutoring|AI Tutor]] Pro od Contact North w Kanadzie jest najczystszym przypadkiem: bezpłatny, anonimowy, bez wymaganego konta, z trybami dyskusji, [[self-assessment|samosprawdzania]] i budowania przewodnika do nauki. Playlab mieści się w tym samym paśmie, pozwalając edukatorom budować aplikacje osadzone w ich własnym [[curriculum-design|programie nauczania]], podczas gdy modele hostuje dostawca. Koszt nie jest zerowy, lecz odroczony: brak instytucjonalnego śladu audytu, brak kontroli kwot i warunki, które mogą się zmienić bez ostrzeżenia. To obronne miejsce na pilotaż i złe miejsce, by się osiedlić.

**Stanowiska na komercyjnym tenancie edukacyjnym.** Dystrykt lub uniwersytet kupuje ChatGPT Edu, Microsoft 365 Copilot, Google Gemini for Education lub porównywalny tenant. Zakup jest szybki, SSO i konsola administracyjna wchodzą w zestawie, a dostawca posiada wybór modelu i retencję. Instytucja zyskuje integrację tożsamości i traci możliwość ominięcia dostawcy.

**Platforma, którą hostujesz.** [Amplify GenAI](/aied/resources/amplify-genai/) wdraża się na własne konto AWS instytucji, więc dokumenty i rozmowy pozostają w infrastrukturze kontrolowanej przez instytucję, podczas gdy dostawca dostarcza aplikację. Pilotaż Vanderbilt raportował około \$3 na użytkownika miesięcznie przy 1 300 użytkownikach, z których połowa zużyła poniżej \$1 na tokeny. Ta forma kupuje kontrolę nad danymi bez kupowania GPU.

**Brama nad mieszanymi dostawcami.** Jedne drzwi frontowe przed backendami lokalnymi i komercyjnymi, z dołączonymi kwotami, SSO, logowaniem i routingiem regionalnym. Fontys zbudował to jako trzy warstwy; [MindRouter](/aied/resources/mindrouter/) i SPIN realizują warianty. To forma, która zamienia dokument polityki w egzekwowane ograniczenie i która wymaga inżyniera platformy, a nie urzędnika zamówień.

**Własna inferencja.** GPU, schedulery, serwery modeli i ludzie, którzy je obsługują. MindRouter na University of Idaho jest przypadkiem referencyjnym; SPIN w Georgia Tech to ten sam zakład postawiony wewnątrz centrum HPC. To jedyna forma, w której instytucja może odpowiedzieć na wezwanie sądowe, regulatora lub zmianę ceny dostawcy bez pytania o pozwolenie.

**SI w narzędziach, które już prowadzisz.** Typ pytania w Moodle, partner SI platformy dyskusyjnej, narzędzie do informacji zwrotnej o esejach. Wysiłek organizacyjny jest mały, a zmiana przychodzi kurs po kursie, co jest też jej granicą: nic w centrum nie uczy się z niej.

Te formy się zagnieżdżają. Brama może stać przed hostowaną platformą; hostowana platforma może wywoływać model lokalny; darmowe narzędzie może być pilotażem, który nie uzasadnia żadnej z powyższych. Użyteczne pytanie nie brzmi, która forma jest najlepsza, lecz którą decyzję każda forma po cichu podejmuje za ciebie.

**Prawdziwym domyślnym ustawieniem sektora jest stanowisko na tenancie dostawcy.** Nie każda instytucja dokonuje wyboru świadomie. [[making-ai-work-for-students-ofs-2026|OfS i Advance HE (2026)]], badając 127 instytucji, stwierdzili, że większość zapewnia narzędzia przez istniejące licencje Microsoft 365, najczęściej Copilot Chat, ceniony za to, że jego zamknięte środowisko trzyma dane instytucji w obrębie koperty zgodności. Personel instytucji bez licencji sięgał po silniejsze darmowe narzędzia, czasem z danymi uczniów, a uczestnicy wskazywali, że dzisiejszy darmowy lub tani poziom staje się jutrzejszą niezaplanowaną podwyżką ceny.

## Warstwa bramy

Trzy implementacje opisują teraz ten sam ruch architektoniczny z niezwykłą spójnością.

[[huijts-suilen-institutional-ai-sovereignty-gateway-2025|Huijts i Suilen]] w Fontys ICT rozdzielają frontend w stylu ChatGPT powiązany z tożsamością instytucji, rdzeń routingu egzekwujący budżety i ograniczenia regionalne oraz warstwę dostawców modeli lokalnych i komercyjnych. Sześć miesięcy i 300 użytkowników później miesięczny limit \$500 nigdy nie został przekroczony, a każda sesja otwierała się kartą modelu podającą możliwości, region hostingu, koszt i alternatywy.

[[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] popycha ten sam pomysł w stronę harmonogramowania. Żądania są ważone według roli ([[administrator|administrator]] 10, kadra akademicka 5, personel 2, student 1) przez Weighted Deficit Round Robin, a wybór backendu dodaje miękkie oceny za opóźnienie, obciążenie i preferencję administratora. Brama prowadzi dziennik audytu i rozlicza energię tak samo jak tokeny.

[[rahaman-soa-on-prem-ai-gateway-2026|SPIN w Georgia Tech]] czyni podział jawnym na granicy API: LiteLLM i PostgreSQL na maszynie wirtualnej tylko z CPU, vLLM i Triton na węzłach GPU wewnątrz Slurm, przy czym host, port i klucz backendu są rozwiązywane z bazy danych w momencie żądania. Wymiana modelu staje się aktualizacją bazy danych niewidoczną dla klientów.

Różnice są pouczające. Fontys zarządza portfelem wielu dostawców, MindRouter zarządza rzadką wspólną pojemnością, a SPIN zarządza inferencją na schedulerze wsadowym zaprojektowanym do kończenia zadań. Wszystkie trzy zbiegają się w jednym twierdzeniu: powierzchnia API jest kontraktem, a model za nią jest wymienny.

## Serwowanie modeli to polityka, nie benchmark

[[rodenbeck-purdue-on-prem-genai-inference-2025|Dwie usługi Purdue]] osiągnęły ponad 1000 użytkowników na 10+ modelach [[open-source|open source]] za około \$100 000 w sprzęcie, z około 40% aktywnych miesięcznie. Decyzją, która ma znaczenie, jest to, że zespół zatrzymał Ollama zamiast vLLM mimo 4-5x przewagi przepustowości vLLM, ponieważ obsługa wielu modeli liczyła się bardziej niż surowa szybkość dla społeczności, która chce próbować różnych rzeczy.

Test obciążenia SPIN daje drugą połowę obrazu. Wobec zamockowanego silnika przy 1000 równoczesnych żądań na sekundę brama na maszynie wirtualnej z 8 vCPU osiągnęła 76% idealnego zagregowanego wskaźnika, podczas gdy bare metal z 8 workerami osiągnął 98%. Warstwa proxy jest tania, dopóki nie przestaje być, a próg jest mierzalny, a nie tajemniczy.

Żaden z tych wyników nie uogólnia się w regułę. Ustalają one, że przepustowość, szerokość modeli i prostota operacyjna wymieniają się wzajemnie, a wymiana powinna być dokonana świadomie, a nie odziedziczona z domyślnych ustawień dostawcy.

## Warstwa brzegowa zmienia argument

[[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar i Iqbal]] opisują alternatywę w skali szkoły: odnowiony desktop lub mini PC z GPU klasy podstawowej, hostujący model między 1B a 13B parametrów, za orientacyjnie od kilkuset do kilku tysięcy dolarów australijskich na serwer. Ich argument ekonomiczny to szkoła 400 uczniów, która nie może wchłonąć narastających kosztów API w chmurze w klasach. Ich uczciwość to przyznanie, że nie istnieje kompleksowe porównanie kosztów cyklu życia, więc oszczędność jest hipotezą, a nie ustaleniem.

W skali kursu [[on-premises-rag-tutoring-business-education-2026|CourseChat]] pokazuje tę samą logikę przy innym ograniczeniu: model produkcyjny 8B, zatrzymany zamiast większych kandydatów, które nie przeszły progu opóźnienia w klasie. [[guadalupe-academic-chatbot-local-llm-2026|Guadalupe, Topón i Iza]] osiągnęli cel mediany 5 sekund w 3.57 s, ale nie dotrzymali go przy p95 z 6.47 s, i prześledzili około 96% czasu end-to-end do generacji.

Uruchomienie lokalne zmienia pytanie o prywatność z kontraktowego na fizyczne i nie odpowiada na nie. Wdrożenie lokalne z pełnym logowaniem promptów nadal jest systemem retencji; zmienia się to, kto może zostać zmuszony do jego wydania.

## Zaplecze biurowe też jest infrastrukturą

[[pardos-borchers-institutional-workflows-oecd-2026|Pardos i Borchers]] twierdzą, że doniosłym miejscem [[ai-education|SI w edukacji]] nie jest okno czatu, lecz biuro rejestracji, biuro doradztwa i komitet programowy. Ich przykłady to embeddingi, a nie rozmowy: wektory kursów uczone z historii zapisów, tłumaczenie maszynowe między przestrzeniami wektorowymi dwóch instytucji oraz potoki tagowania mapujące otwarte zasoby na standard.

Liczby są konkretne. Predykcja transferu zaliczeń oparta na embeddingach zweryfikowała 65 istniejących uznawań i jest obecnie pilotowana z 59 instytucjami i czterema systemami [[higher-ed|szkolnictwa wyższego]]. Godziny kredytowe wyjaśniały tylko 6% wariancji w postrzeganym obciążeniu pracą, podczas gdy cechy aktywności w LMS wyjaśniały 36%. Współpracowe tagowanie z SI skróciło czas o około 50%, ale obniżyło dokładność o 35%.

Ustalenie dotyczące adopcji jest tym, które planiści infrastruktury powinni zapamiętać. W eksperymencie 2×2 ukrycie odstających rekomendacji o niskiej pewności podniosło akceptację i produktywność administratorów, podczas gdy proszenie użytkowników o oznaczanie rekomendacji obniżało akceptację, o ile odstające przypadki nie były pokazane. Dokładniejszy system rekomendacji może nadal zawieść z powodu sposobu prezentacji wyników, co czyni projekt interfejsu częścią infrastruktury, a nie wykończeniem.

## Ocenianie jako problem hydrauliczny

[[mcnamara-aim-cai-continuous-assessment-2026|AIM-CAI]] twierdzi, że dowody potrzebne do interpretacji uczenia się już istnieją, ale są rozproszone w systemach, które nie potrafią się nawzajem czytać. Ich ramy mają sześć warstw funkcjonalnych, trzy granice inferencyjne ograniczające to, co może uzasadnić pojedyncza migawka, oraz siedem wymagań ładu, w tym audytowalność, szacowanie niepewności i nadpisanie przez człowieka. To ramy, a nie wdrożenie, i autorzy tak mówią.

[[lata-ferpa-compliant-local-llm-autograder|LaTA]] dostarcza węższego przypadku: lokalny model rozumujący, który usuwa pytanie o [[privacy|FERPA]] dotyczące wysyłania pracy uczniów do dostawcy, zamiast nim zarządzać. Razem sugerują, że infrastruktura oceniania nie jest funkcją platformy uczenia się, lecz osobnym problemem z własnym modelem danych i własnymi trybami awarii. To poziom infrastruktury [[learning-environments-as-systems|środowisk uczenia się jako systemów]]: warstwa decydująca o tym, czy narzędzie na poziomie kursu da się w ogóle utrzymać.

## Koszt, opóźnienie i problem widoczności

Powracającym motywem w implementacjach jest to, że koszt i opóźnienie stają się widoczne dopiero wtedy, gdy ktoś je zmierzy. Liczba \$100 000 w sprzęcie Purdue to kwota kapitałowa z niewypowiedzianym kosztem personelu. Benchmark bramy SPIN ogranicza narzut proxy i nic nie mówi o opóźnieniu end-to-end. Rozliczanie energii przez [[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] raportuje około 9.4 kW normalnego poboru wobec zaobserwowanego szczytu 14.1 kW i teoretycznego maksimum 22.1 kW, a 872 997 430 tokenów w oknie 17 dni implikuje \$82 843 do \$251 806 rocznych oszczędności wobec komercyjnych odpowiedników przy stawkach podanych w pracy.

Hostowane platformy w skali dystryktu raportują tę samą arytmetykę: PSD401 AI Studio twierdzi, że koszt na token jest o 67 do 90% niższy niż w komercyjnych alternatywach. Żadna z tych liczb nie jest porównywalna między instytucjami bez tego samego mianownika. Porównywalna jest sama praktyka mierzenia.

## Suwerenność ma wymiar równościowy

Brama może kierować do lokalnego modelu, który słabo radzi sobie z językiem instytucji, a wynikająca z tego cisza nie jest neutralna. Argument infrastrukturalny i argument [[digital-divide|podziału cyfrowego]] spotykają się tutaj: instytucje z klastrami i personelem zyskują możliwości, a te bez nich wchłaniają to, co oferuje dostawca, w cenie, jaką ustala dostawca. Darmowe poziomy są naprawdę użyteczne i naprawdę kruche, co czyni traktowanie ich jako stałej strategii decyzją o tym, które instytucje są obsługiwane.

**Infrastruktura pośredniczy też w znaczeniu.** [[watson-generative-ai-meaning-mediating-infrastructure-2026|Watson, Morgner i Brezovec (2026)]] traktują generatywną SI jako infrastrukturę pośredniczącą w znaczeniu, która przeformatowuje prompty, [[rubrics|rubryki]], informację zwrotną i gatunki w formy komunikacyjnie wiarygodne, więc zamówienia i audyt muszą pytać, czyje style komunikacyjne system rozpoznaje, jaką pomoc normalizuje i czy oczekiwania co do tempa i wykończenia nie dryfują szybciej niż wsparcie.

## Implikacje dla praktyki

Wyższa administracja może zacząć od nazwania formy, w której faktycznie jest każda jednostka. Sześć form różni się tym, kto trzyma dane i kto ponosi ciężar awarii, a większość instytucji jest w kilku jednocześnie: tenant dla personelu, darmowe narzędzie w jednym wydziale, hostowana platforma w innym. Jednostronicowy inwentarz tego, co jest w użyciu, gdzie trafiają dane i kto może zmienić model, jest użyteczniejszy niż dokument strategiczny opisujący jedną z nich.

Kierownictwo IT i bibliotek może uczynić bramę miejscem, w którym egzekwuje się politykę. Fontys, MindRouter i SPIN zbiegają się w tym samym kontrakcie: jedna powierzchnia API, kwoty na użytkownika, integracja tożsamości, routing regionalny i karta modelu pokazywana, zanim żądanie wyruszy. Reguła, która żyje w PDF-ie, i reguła, która żyje w routerze, to różne obiekty, i tylko ta druga się trzyma, gdy pojawia się nowy model.

Personel finansów i zamówień może zmierzyć i udokumentować koszt, zanim wybierze dostawcę. Licencjonowanie na stanowisko, hostowane platformy i rozliczane bramy nagradzają różne formy użycia, a jedynym sposobem, by wiedzieć, która jest tańsza, jest zmierzenie tokenów, aktywnych użytkowników i szczytowego obciążenia. Usługa Purdue osiągnęła około 1000 użytkowników na sprzęcie za około \$100 000; hostowany pilotaż raportuje około \$3 na użytkownika miesięcznie. Te liczby nie są porównywalne bez tego samego mianownika.

Centra nauczania i uczenia się mogą traktować pilotaże na darmowych poziomach jako pilotaże. Darmowe narzędzia są powodem, dla którego wielu edukatorów może w ogóle czegoś próbować, a wiążą się z brakiem śladu audytu, brakiem kwot i warunkami, które mogą się zmienić. Pilotaż, który się udaje, powinien przejść do formy, którą instytucja potrafi zarządzać.

Liderzy szkół bez centrum danych nadal mogą uruchomić model lokalny. Odnowiony desktop z GPU klasy podstawowej hostuje mały model dla jednego budynku, a zysk w zakresie prywatności jest fizyczny, a nie kontraktowy. To nadal system retencji, więc logowanie i kontrola dostępu pozostają decyzjami projektowymi.

Kierownicy katedr mogą spojrzeć poza okno czatu. Uznawanie kursów, analityka obciążenia pracą, tagowanie i zapisy oceniania to miejsca, w których instytucje już delegowały decyzje modelowi, a te systemy potrzebują takiego samego ładu jak czatbot, zwykle przy mniejszej uwadze.

## Częste nieporozumienia

**„Lokalnie jest taniej."** Opłata licencyjna znika, a pojawiają się sprzęt, energia, chłodzenie i personel. Usługa Purdue kosztowała około \$100 000 w sprzęcie, zanim ktokolwiek został opłacony za jej utrzymanie, a personel to ta część, która nie skaluje się w dół.

**„Brama to tylko proxy."** Proxy przekazuje dalej. Brama decyduje, który model, który region, który budżet, który użytkownik, co jest logowane i co użytkownik słyszy, zanim naciśnie wyślij.

**„Lokalnie znaczy prywatnie."** Lokalność zmienia to, kto może zażądać wydania danych, a nie to, czy są retencjonowane. Logowanie audytowe, przechowywanie promptów i dostęp administratora to decyzje projektowe, a wdrożenie lokalne z pełnym logowaniem nadal jest powierzchnią nadzoru.

**„Kupowanie GPU to strategia."** Pojemność bez harmonogramowania, kwot i wsparcia staje się kolejką. Udane przypadki opisują ład i operacje co najmniej w takim samym stopniu jak sprzęt.

**„Problemem SI jest czatbot."** Większość wartości instytucjonalnych opisanych w tej literaturze tkwi w uznawaniu kursów, analityce obciążenia pracą, tagowaniu i zapisach oceniania, gdzie żaden student nigdy nie otwiera okna czatu.
