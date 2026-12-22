---
title: "Co pedagodzy powinni wiedzieć o monitorowaniu przez SI i zbieraniu danych studentów?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
translation_of: faqs/ai-monitoring-student-data
source_updated: "2026-12-17T09:45:30-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

Przypuśćmy, że twój kierownik katedry zapytał, ilu studentów przyszło do ciebie w godzinach konsultacji w tym semestrze.

Pewnie musiałbyś to oszacować.

A co, gdyby poproszono cię o listę tych studentów wraz z pytaniami, które każdy z nich ci zadał?

A może nagranie każdej rozmowy? Oszacowanie, jak zaniepokojony czy zdezorientowany wydawał się każdy student? Przewidzenie, jak prawdopodobnie każdemu z nich grozi oblanie twojego kursu?

Na marginesie: gdybyś z góry powiedział studentom, że przekażesz wszystkie te informacje, ilu z nich przyszłoby do ciebie?

Teraz załóżmy, że dodajesz [[intelligent-tutoring|korepetytora SI]] do swojego kursu online. Które z powyższych informacji chciałbyś widzieć na swoim panelu wykładowcy?

**Które z tych rzeczy zostaną zapisane, nawet jeśli nigdy nie spojrzysz na panel?**

## Jeśli masz tylko minutę

**Zdecyduj, co zrobiłbyś inaczej dla studenta, gdybyś miał tę informację. A potem sprawdź, jak niewiele informacji potrzebujesz, by to zrobić.**

Jeśli 20 studentów pyta twojego korepetytora SI, co znaczy „krytycznie oceniać”, możesz chcieć podać przykład. Potrzebujesz ich imion? Całych rozmów? Miary frustracji każdego z nich?

Jeśli student chce, żebyś spojrzał na konkretną wymianę wiadomości, daj mu sposób, by ci ją przesłał.

Zostawiłbym automatyczne punktowanie uwagi i emocji wyłączone. Nie wykorzystuj próśb studenta o pomoc jako dowodu przeciwko niemu przy ocenianiu, doradztwie ani przy decyzjach rekrutacyjnych.

**Czy studenci nadal będą czuć się swobodnie, prosząc o pomoc, popełniając błędy i wypróbowując pomysły, gdy już wiedzą, kto ich obserwuje?** To pytanie pedagogiczne, ale też pytanie o [[privacy|prywatność danych]].

## Co dokładnie monitorujemy?

[[learning-analytics|Analitykę uczenia się]] prowadzono na długo przed ChatGPT. Możesz wykorzystywać informacje o studentach, by poprawiać kurs, bez SI. I możesz wykorzystywać [[ai-education|SI w swoim nauczaniu]], nie przekazując jej żadnych informacji o pojedynczych studentach.

Załóżmy na przykład, że twój [[edtech-platform|system zarządzania uczeniem się]] raportuje, że student nie otworzył rozdziału 4.

- **Co zapisano?** Nie ma zapisu, że student otworzył link do rozdziału 4 na twoim kursie.
- **Co z tego wywnioskowaliśmy?** Student nie przeczytał lektury.
- **Co z tym zrobiliśmy?** Odjęliśmy punkty za udział.

A co, jeśli student pobrał cały podręcznik w pierwszym tygodniu zajęć?

Oprogramowanie mogło zachować całkowicie dokładny zapis. To my dostarczyliśmy pomyłkę. SI może zautomatyzować także dwa ostatnie kroki.

A załóżmy, że student *faktycznie nie* przeczytał lektury. Czy zareagowałbyś inaczej, gdybyś odkrył, że link do rozdziału 4 był zepsuty dla wszystkich korzystających z telefonu?

## Jakie rodzaje danych studentów bywają zbierane?

To, co dane narzędzie **obserwuje, wnioskuje, zapisuje i udostępnia**, może być czterema różnymi rzeczami. Te przykłady pochodzą z różnych produktów i projektów badawczych. Sprawdź, z których funkcji twoja instytucja faktycznie korzysta.

| Dane | Co może być zbierane lub wywnioskowane? | Co mogłoby pójść źle i co mógłbyś zrobić inaczej? |
| --- | --- | --- |
| Aktywność na kursie | Logowania, kliknięcia, czas na stronie, pauzy wideo, obecność i posty na forum. | Pozostawienie otwartej strony może wyglądać jak godziny nauki. Poproś studentów, by zastosowali pomysł z lektury. |
| Praca i praktyka studenta | Odpowiedzi, błędne próby, prośby o podpowiedź, wersje robocze, poprawki, kod i informacja zwrotna. | Zaliczanie każdego błędu na niekorzyść studentów daje im całkiem niezłą zachętę, by ćwiczyli gdzie indziej. Powiedz im, które próby się liczą, i oddziel praktykę od oceniania. |
| Rozmowy i pliki | Prompty, odpowiedzi, tytuły czatów, dźwięk, transkrypcje, przesłane prace, zdjęcia i dokumenty. | Student może wspomnieć o niepełnosprawności, problemie rodzinnym albo cudzych danych osobowych. Pozwól studentowi udostępnić wybrany fragment rozmowy. Sprawdź, kto może dotrzeć do reszty. |
| Pisanie i aktywność na komputerze | Rytm pisania, pauzy, wklejany tekst, edycje, przełączanie okien i zrzuty ekranu. | Student może pisać offline, korzystać z dyktowania albo przechodzić do zatwierdzonego źródła. Zapytaj o pracę, zanim wyciągniesz wnioski o autorstwie. |
| Informacje o koncie, urządzeniu i lokalizacji | Adresy e-mail, adresy IP, identyfikatory urządzeń, pliki cookie, godziny logowania, a czasem lokalizacja lub zapisy wi-fi na kampusie. | Zapisy zbierane do rozwiązywania problemów z połączeniem można połączyć, by śledzić czyjeś ruchy. Ogranicz dostęp i wyklucz niepowiązane zastosowania. |
| Otoczenie egzaminu | Nagrania z kamerki i mikrofonu, skanowanie pokoju, głosy w tle i inne osoby, które akurat są w domu. | Współlokator nigdy nie zapisał się na twój kurs. Rozważ opcję egzaminu na kampusie pod nadzorem albo inny sposób wykazania umiejętności. |
| Dane tożsamościowe i biometryczne | Zdjęcia dokumentów, dopasowywanie twarzy lub numeryczna reprezentacja twarzy albo głosu użyta do rozpoznania osoby. | Nieudane dopasowanie może zablokować studentowi dostęp do egzaminu. Zapewnij szybki inny sposób weryfikacji tożsamości. Zapytaj, czy system przechowuje biometryczny zapis, który można ponownie użyć. |
| Uwaga i emocje | Spojrzenie, ruchy głowy, mimika, głos lub dobór słów użyte do oszacowania nudy, lęku, uwagi czy dezorientacji. | Patrzenie w dół, by rozwiązać zadanie na papierze, może wyglądać jak brak uwagi. Poproś studentów, by pokazali ci, jak podeszli do zadania. |
| Sygnały fizjologiczne | Tętno, przewodność skóry albo, w niektórych badaniach, aktywność elektryczna mózgu rejestrowana za pomocą [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | Zmiana pobudzenia ma wiele możliwych wyjaśnień. Zapytaj, jaka decyzja dydaktyczna w ogóle uzasadnia zbieranie sygnału z ciała. |
| Połączone zapisy i przewidywania | Oceny, historia zapisów, notatki z doradztwa i zapisy o pomocy finansowej połączone z danymi o aktywności, by przewidzieć rezygnację z kursu albo polecić przedmiot. | Szacunek może podążać za studentem na inny kurs albo wpływać na rekomendację doradcy. Pokaz dowody, pozwól studentom je skorygować i określ, kiedy przewidywanie wygasa. |

A co z rasą, wiekiem, niepełnosprawnością czy językiem ojczystym? Możesz mieć dobry powód, by sprawdzić, czy system częściej oznacza jedną grupę studentów niż inną. Przekaż osobom upoważnionym do tej analizy tylko informacje, których potrzebują. To nie znaczy, że oprogramowanie korepetycyjne musi znać status niepełnosprawności studenta, żeby zaproponować podpowiedź.

Jednym z łatwo przeoczanych źródeł danych studentów jesteś **ty**. Czy zdarzyło ci się wkleić e-mail studenta, post z dyskusji albo zadanie do narzędzia SI, żeby pomóc sobie odpowiedzieć?

Nawet po usunięciu imienia — jak anonimowy jest e-mail od jedynego studenta w twojej wtorkowej wieczornej grupie klinicznej, który opuścił w zeszłym tygodniu rotację? Możesz poprosić o pomoc w wyjaśnieniu zasad zaliczania, używając fikcyjnego przykładu.

## Jak mogę wykorzystać analitykę uczenia się, by poprawić swoje nauczanie?

Załóżmy, że pytasz swoją klasę, ile będzie kosztował podręcznik za 100 dolarów, jeśli jego cena wzrośnie o 20%, a potem spadnie o 20%.

Całkiem sporo osób odpowiada: 100 dolarów.

Ciekawiłoby mnie, dlaczego. Oto prompt, który możesz przekazać asystentowi SI, nie dając mu dziennika ocen.

> Moi studenci uważają, że wzrost o 20%, a potem spadek o 20% pozostawia cenę bez zmian. Zaproponuj dwa możliwe wyjaśnienia ich odpowiedzi i jedno pytanie, które pomogłoby mi je rozróżnić.

Na przykład: czy studenci myślą, że te dwie wartości procentowe automatycznie się znoszą, czy mają trudność z obliczeniem drugiej?

Spróbuj zapytać: „Ile wynosi 20% ze 120 dolarów?”

Teraz poproś studentów, by wyjaśnili, dlaczego cena wzrosła o 20 dolarów i spadła o 24 dolary, zostawiając podręcznik za 96 dolarów. Tydzień później spróbuj podobnego pytania z podwyżką i obniżką pensji.

Właśnie wykorzystałeś informacje o swoich studentach, by ocenić skuteczność *swojego nauczania*.

W [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|badaniu systemu korepetycyjnego ASSISTments z matematyki]] badacze losowo zachęcali część nauczycieli do obejrzenia raportu z zadania. Znaleźli dowody, że obejrzenie raportu pomogło większej liczbie studentów ukończyć kolejne zadanie. Nie znaleźli przy tym wiarygodnej poprawy w zastosowanej w badaniu miarze uczenia się.

Jeśli naprawdę musisz dotrzeć do pojedynczego studenta, którą wiadomość wolałbyś otrzymać?

> Nasz system wczesnego ostrzegania zidentyfikował cię jako studenta niezaangażowanego, o wysokim ryzyku niepowodzenia.

> Nie widzę twojego pierwszego zadania w dzienniku ocen. Jeśli je przesłałeś, daj mi znać, żebym mógł sprawdzić, co się stało. Jeśli trudno ci zacząć, czy pomogłoby wspólne przejście przez pierwsze pytanie?

Na marginesie: czy potrzebowałeś SI, żeby wysłać tę drugą wiadomość?

## Co, jeśli system wczesnego ostrzegania jest w 90% dokładny?

Załóżmy, że oceniliśmy system na zeszłosemestralnych zapisach. Daliśmy mu tylko informacje, które byłyby dostępne tydzień przed terminem zadania. Ze 100 studentów 10 nie oddało zadania.

System poprawnie identyfikuje 90% studentów, którzy je przegapili, i 90% tych, którzy je oddali.

**Spośród studentów oznaczonych — ilu faktycznie nie oddało zadania?**

| Co się stało | Oznaczony | Nieoznaczony |
| --- | ---: | ---: |
| Nie oddał zadania | 9 | 1 |
| Oddał zadanie | 9 | 81 |

**Połowa.** Dziewięć z 18 alertów było fałszywymi alarmami. System przegapił też jednego studenta, któremu pomoc mogłaby się przydać.

Jest jeszcze inny sposób, by być w 90% dokładnym. Przewiduj, że *wszyscy* oddadzą zadanie.

Te liczby są wymyślone. Poproś dostawcę, by wypełnił tę samą tabelę danymi z kursów podobnych do twoich. Zapytaj, kto jest oznaczany niepotrzebnie, a kto pomijany. W [[fairness-theatre-early-warning-systems-2026|preprincie wykorzystującym 168 550 rekordów z kolegium w Ontario]] badacze wypróbowali sześć sposobów na uczynienie zrekonstruowanego systemu wczesnego ostrzegania sprawiedliwszym. Część zmian przeniosła błędy z jednej grupy na drugą. Żadna nie rozwiązała problemu konsekwentnie.

Czy użyłbyś tych 18 alertów, by wysłać przypomnienie? Umieścić ostrzeżenie w zapisie doradczym każdego studenta? Polecić zmianę kierunku?

Na marginesie: ile kosztowałoby przypomnienie wszystkim 100 studentom, że zbliża się termin zadania?

Gdy zaczynasz kontaktować się ze studentami, pojawia się kolejna komplikacja. Jeśli student oddał zadanie *dlatego*, że się z nim skontaktowałeś, czy to był fałszywy alarm? Porównaj nowe podejście z twoją zwykłą formą kontaktu. Sprawdź, kto otrzymał pomoc na czas, kto ukończył pracę i czego się nauczył. Zadbaj o to, by studenci mogli prosić o pomoc niezależnie od tego, czy zostali oznaczeni.

## Czy nie pomogłoby wiedzieć, kiedy studenci są zdezorientowani?

Jasne. Chciałbym też wiedzieć, *czego* są zdezorientowani.

Załóżmy, że obserwujesz studenta rozwiązującego zadanie z matematyki. Student marszczy czoło, odwraca wzrok i przestaje pisać. Czy korepetytor SI powinien przerwać? Podać podpowiedź? Uprościć zadanie?

A co, jeśli student właśnie miał wpaść na rozwiązanie?

Jednym sposobem, by się tego dowiedzieć, jest danie studentowi wyboru.

> Czy chciałbyś podpowiedź, podobny przykład czy trochę więcej czasu?

Możesz to zrobić bez włączania kamerki.

[[affective-computing|Obliczenia afektywne]] obejmują próby wnioskowania o uczuciach z mimiki, głosu i zachowania. [[sensor-and-gaze-analytics|Śledzenie wzroku]] może oszacować, gdzie patrzyłeś. Czego by trzeba, żeby ustalić, [[student-engagement|czy byłeś zaangażowany]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] stawia pytanie warte rozważenia. Czyj sposób wyrażania zainteresowania, dyskomfortu lub szacunku nauczyliśmy system rozpoznawać? Jak swobodnie czułbyś się, gdyby twoja ocena za udział zależała od utrzymywania oczekiwanego kontaktu wzrokowego?

A sama kamera może zmieniać to, co próbujesz zaobserwować. W [[fernando-multi-agent-scaffolding-articulation-gap-2026|badaniu 31 studentów ćwiczących wywiady techniczne]] około jedna trzecia zgłaszała skrępowanie, gdy kamerka monitorowała ich reakcje.

Są jeszcze dwa inne pytania, które — jak myślę — często mieszamy.

- Czy ufasz korepetytorowi SI, że pomoże ci z angielskim?
- Czy ufasz mu, że rozpozna, co czujesz, i przekaże tę informację twojemu wykładowcy?

W [[ironsi-emotional-data-privacy-ai-elt-2026|badaniu ankietowym Ironsiego wśród 112 studentów pierwszego roku]] po 15-minutowej demonstracji studenci dostrzegali potencjalne korzyści i wyrażali obawy o prywatność emocjonalną. Większe obawy o prywatność wiązały się z mniejszym zaufaniem do interpretacji oprogramowania. Było to badanie postrzegania przez studentów. Nie sprawdzało, czy oprogramowanie potrafi rozpoznać, co ktoś czuje.

W [[huang-trust-emotions-agency-ai-language-2026|innym badaniu ankietowym 732 osób uczących się języków]] większe zaufanie do informacji zwrotnej SI wiązało się z większym poczuciem kontroli nad własną nauką. Co stałoby się z tym zaufaniem, gdybyś dodał monitorowanie emocji do narzędzia, które studenci już uważali za pomocne?

## Co, jeśli martwię się o oszustwa?

Załóżmy, że twój [[remote-proctoring|system nadzoru online]] raportuje, że student 14 razy spojrzał poza ekran w trakcie egzaminu.

**Ile razy uczciwy student spojrzałby poza ekran?**

Czy pozwoliłeś na brudnopis? Gdzie był kalkulator studenta? Czy mogli przeczytać całe pytanie bez przewijania? Czy sam spróbowałeś zdawać ten egzamin w tych samych warunkach?

[[harerimana-remote-proctoring-nursing-scoping-2026|Przegląd zdalnego nadzoru w edukacji pielęgniarskiej]] opisuje zakres danych, które zbierają te systemy. Weryfikacja, kto zdaje egzamin, i nagrywanie wszystkiego, co dzieje się w jego sypialni przez dwie godziny, to dwie osobne decyzje.

Z oznaczeniem od nadzoru postąpiłbym podobnie jak z wynikiem [[ai-detection|detektora SI do pisania]]. Żadnego z nich nie użyłbym jako dowodu przewinienia. Sprawdź istotne dowody, wyjaśnij obawę na osobności i daj studentowi możliwość odpowiedzi, zanim podejmiesz decyzję. Zapewnij terminowe odwołanie do kogoś, kto może zmienić wynik i skorygować zapis.

Jeśli musisz sprawdzić, czy studenci potrafią zinterpretować wynik laboratoryjny, spróbuj dać im nieco inny wynik i zapytać, co — jeśli w ogóle — zmieniliby w interpretacji. To pytanie o [[assessment-validity|to, co ocena faktycznie mierzy]].

## Nie zapisujemy czatu. Co jeszcze ktoś mógłby się dowiedzieć?

Załóżmy, że tytuł rozmowy studenta brzmi: „Jak powiedzieć wykładowcy, że mieszkam w samochodzie?”

Jak dużą część rozmowy musiałbyś przeczytać?

W [[bekos-contextual-leakage-ai-chat-platforms-2026|preprincie z 2026 r. raportującym audyt 42 stron czatów SI]] badacze odkryli, że 21 z nich wysyłało tytuły rozmów do zewnętrznych narzędzi śledzących. Dziewięć wysyłało faktyczny tekst promptów. Testowali mieszankę stron ogólnego i specjalistycznego przeznaczenia, w tym narzędzi edukacyjnych, przy zaakceptowanej zgodzie na śledzenie. Wersja twojej instytucji może być skonfigurowana inaczej. Poproś dział IT, by sprawdził to na koncie testowym.

A co, jeśli firma usuwa czat, ale zachowuje podsumowanie, szacunek sytuacji finansowej studenta albo ocenę ryzyka opartą częściowo na tej rozmowie?

**Wnioskowanie o studencie to także informacja o studencie.** Uwzględnij je, gdy pytasz, kto ma dostęp, co jest korygowane i co jest usuwane.

Tu pojawia się kwestia etyczna, nawet jeśli każde słowo jest prawdziwe, a informacja jest przechowywana bezpiecznie. Student może chętnie podzielić się tą rozmową z kimś, kto pomoże mu znaleźć mieszkanie. Czy chciałby, żeby udostępniono ją wykładowcy, który decyduje, kto dostanie konkurencyjny staż?

## Czy studenci się na to nie zgodzili?

Co się dzieje, jeśli klikną „Nie zgadzam się”?

Jeśli odpowiedź brzmi, że nie mogą ukończyć zadania, co dowiedziałeś się o ich gotowości do bycia monitorowanymi?

W [[karran-multi-stakeholder-responsible-ai-2025|badaniu obejmującym 1198 studentów, nauczycieli i rodziców]] uczestnicy rozważali cztery zastosowania SI, w tym odpowiadanie na pytania, korepetycje, ocenianie i wsparcie emocjonalne. To, co ludzie uznawali za akceptowalne, zmieniało się w zależności od zastosowania i od tego, kogo pytano. Byłbym ostrożny wobec ankiety kampusowej, która po prostu pyta, czy ludzie popierają „stosowanie SI w edukacji”.

Daj studentom głos w tym, co jest udostępniane. W [[ko-hughes-vsd-student-centered-its-2026|projekcie korepetycji w college'u społecznościowym]] studenci chcieli kontroli nad tym, co widzą ich wykładowcy. Wykładowcy chcieli wystarczająco dużo informacji, by pomóc. Jeden z projektów, które wypróbowałbym, to przycisk **„Udostępnij to pytanie mojemu wykładowcy”**. Pokazuj studentom dokładnie, co zostanie wysłane, pozwól im to edytować i powiedz, kiedy mogą oczekiwać odpowiedzi.

To także sposób na zachęcanie do [[help-seeking|poszukiwania pomocy]] i danie studentom pewnej [[agency|kontroli nad własną nauką]]. Jeśli muszę się zastanawiać, czy zadanie pytania obniży moją ocenę, mogę zdecydować się zachować je dla siebie.

### Co mógłbym powiedzieć swoim studentom?

Oto hipotetyczny przykład dla opcjonalnego narzędzia do ćwiczeń. Sprawdź każdą obietnicę, w tym te 30 dni, zanim dostosujesz to do swojej klasy.

> Możesz ćwiczyć tak często, jak chcesz. Widzę, które pytania sprawiły klasie najwięcej trudności. Nie widzę twoich indywidualnych rozmów, chyba że zdecydujesz się przesłać mi część jednej z nich. Twoje próby ćwiczeniowe i prośby o podpowiedź nie liczą się do oceny.
>
> Firma, która prowadzi korepetytora, przechowuje czaty przez 30 dni, by rozwiązywać problemy. Jej personel wsparcia może je widzieć. Prosimy nie podawać imion ani danych osobowych. Możesz zamiast tego korzystać z zadań ćwiczeniowych i wyjaśnień odpowiedzi na kursie, bez wpływu na ocenę.
>
> Jeśli chcesz pomocy, uważasz, że jakiś zapis jest błędny, albo chcesz wiedzieć więcej o tym, co jest zapisywane, wyślij mi prywatną wiadomość na kursie.

Jeśli nie potrafisz wypełnić jakiejś części tego wyjaśnienia, właśnie zidentyfikowałeś pytanie, które warto zadać przed przypisaniem narzędzia.

## O co zapytałbym osoby tworzące lub kupujące oprogramowanie?

Poprosiłbym je, by **prześledziły pytanie jednego fikcyjnego studenta od momentu wpisania do momentu usunięcia**. Użyj konta testowego. Otwórz widok studenta, widok wykładowcy i widok administratora. Potem sprawdź, co widzi firma i wszelkie inne firmy, z których korzysta.

[[tettegah-beets-responsible-ai-2026|Zaproponowane przez Tettegah ramy BEETS]] łączą [[bias-mitigation|uprzedzenia]], [[equity-in-ai-education|sprawiedliwość]], [[ethics|odpowiedzialność etyczną]], [[trust|zaufanie studentów]] i bezpieczeństwo. Oto, jak zastosowałbym je do korepetytora SI, który oznacza studentów wielokrotnie proszących o pomoc.

| Kwestia | O co bym zapytał |
| --- | --- |
| Uprzedzenia | Czy zadanie tego samego pytania w drugim języku, korzystanie z dyktowania albo dłuższe pisanie zmienia oznaczenie? Przetestuj to. |
| Sprawiedliwość | Kto w rezultacie dostaje korepetytora? Kto zostaje przeniesiony do łatwiejszej pracy? Co dzieje się ze studentami w trudnej sytuacji, którzy nigdy się nie logują? |
| Etyka | Zachęcaliśmy studentów, by prosili o pomoc. Czy zdecydowaliśmy też, że komisja rekrutacyjna może zobaczyć, jak często pytali? Kto mógłby zatwierdzić taką zmianę? |
| Zaufanie | Czy studenci mogą dowiedzieć się, dlaczego zostali oznaczeni, nie zgodzić się i zobaczyć, co z tym zrobiono? Czy zadadaliby następne pytanie? |
| Bezpieczeństwo | Czy wykładowca z innej sekcji, były pracownik albo ktoś z przekazanym linkiem może zobaczyć zapis? Co dzieje się z pobranymi kopiami? |

**Jeśli uczysz lub projektujesz kursy**, wypróbuj to ćwiczenie jako student. Wyłącz niepotrzebne monitorowanie. Upewnij się, że odmowa opcjonalnej funkcji pozostawia studentom porównywalny sposób uczestnictwa, z tymi samymi punktami, terminami i dostępem do pomocy. Utrzymaj indywidualne dostosowania.

**Jeśli tworzysz oprogramowanie edukacyjne**, oddziel informacje potrzebne do udzielenia podpowiedzi teraz od tego, co zapisuje się o osobie. Gdy to możliwe, przetwarzaj informacje na urządzeniu studenta i odrzucaj je po użyciu. Sprawdzaj logi, zewnętrzne narzędzia śledzące i eksporty pod kątem kopii. Trzymaj opcjonalne monitorowanie domyślnie wyłączone. Pozwalaj użytkownikom przeglądać to, co system wywnioskował, i prosić o korektę. Testuj, co dzieje się po korekcie. Czy jutrzejsza automatyczna aktualizacja z powrotem wprowadza błędną etykietę?

**Jeśli zarządzasz programem lub kupujesz oprogramowanie**, określ w umowie, kto może wykorzystywać każdy typ danych, w jakim celu i jak długo. Wyklucz reklamy i nieupoważnione ponowne wykorzystanie do trenowania modeli lub badań. Uwzględnij podwykonawców, powiadamianie o incydentach, kopie zapasowe, eksporty i usuwanie po zakończeniu umowy. Poproś kogoś o zademonstrowanie usuwania. Zaplanuj czas personelu na przeglądanie alertów i odpowiadanie studentom.

**Jeśli przeglądasz alert**, spójrz na pracę źródłową, zanim przeczytasz rekomendację SI, gdy to możliwe. [[human-in-the-loop-ai|Człowiek w pętli]] nie osiąga wiele, jeśli recenzent ma pięć sekund, czerwoną ikonę i żadnych uprawnień, by się nie zgodzić.

### A co z prawem i politykami instytucji?

Sprawdź z [[regulation|zasadami obowiązującymi tam, gdzie uczysz]] u swojego personelu ds. prywatności, [[accessibility|dostępności cyfrowej]] i prawnego. Zapytaj, jakie zapisy muszą być przechowywane, jakie zastosowania są dozwolone i kiedy studenci lub [[parents-and-families|rodziny]] muszą być powiadomieni albo poproszeni o zgodę. Trzymaj wymagane zapisy osobno od opcjonalnego monitorowania. Jeśli pracujesz z dziećmi, wyjaśnij im tę praktykę w zrozumiałych dla nich słowach, nawet gdy decyzję podejmuje dorosły.

W USA zacznij od zasobów Departamentu Edukacji o [prywatności studentów i technologii edukacyjnej](https://studentprivacy.ed.gov/privacy-and-education-technology) dotyczących FERPA oraz od [wytycznych Federalnej Komisji Handlu](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions) w sprawie prywatności dzieci w internecie i szkół na mocy COPPA. W Unii Europejskiej [art. 5 ust. 1 lit. f aktu o SI](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) zakazuje wykorzystywania SI do wnioskowania o emocjach z danych biometrycznych w instytucjach edukacyjnych, z ograniczonymi wyjątkami ze względów medycznych lub bezpieczeństwa.

Twoja instytucja może też zdecydować o wykluczeniu jakiejś praktyki w swojej [[educational-policy-ai|polityce dotyczącej SI]], nawet jeśli jest ona prawnie dopuszczalna.

## Jedno ostatnie pytanie

Załóżmy, że liczba studentów proszących twojego korepetytora SI o pomoc spada o połowę w tygodniu po tym, jak powiesz im, że możesz czytać ich rozmowy.

Czy twoi studenci nagle lepiej opanowali przedmiot?

Jeśli oceniasz nowy system, zapytaj studentów na osobności także o to, co *przestali* robić. Uwzględnij studentów, którzy przestali z niego korzystać. Z góry uzgodnij, kto może działać na podstawie odpowiedzi. Jeśli monitorowanie zniechęca studentów do ćwiczenia, zadawania pytań czy przyznawania się do dezorientacji, wyłącz je na czas dochodzenia.

Włącz studentów w decydowanie o tym, [[governance|co dzieje się z ich danymi]]. Podobnie jak w godzinach konsultacji, dobrym punktem wyjścia jest [[pedagogical-safety|uczynienie zadawania pytań bezpiecznym]].

## Dokąd dalej

- [[ai-bias-fairness-education|Jak możemy rozpoznawać i adresować uprzedzenia w SI w edukacji?]]
- [[ai-anxiety-wellbeing|Jak SI wpływa na lęk i dobrostan studentów?]]
- [[should-we-use-ai-detectors|Czy powinniśmy używać detektorów SI?]]
- [[adopting-ai-options-and-issues|Co powinniśmy rozważyć przy wdrażaniu narzędzi SI?]]
- [[institutional-ai-policy|Jak napisać i wdrożyć instytucjonalną politykę dotyczącą SI?]]
- [[checking-whether-educational-ai-works|Skąd wiemy, czy edukacyjna SI działa?]]
- [[equity-ethics-pedagogical-safety-research|Jak badacze powinni zajmować się sprawiedliwością, dostępnością, prywatnością, etyką i bezpieczeństwem pedagogicznym?]]
