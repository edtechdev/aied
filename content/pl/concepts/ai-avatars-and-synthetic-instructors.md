---
title: Awatary SI i syntetyczni nauczyciele
translation_of: concepts/ai-avatars-and-synthetic-instructors
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: '*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*'
type: concept
foundations: [human-ai-collaboration, teacher-role]
pedagogy: [professional-training, experiential-learning, situated-learning, video-education]
technology: [generative-ai, llm, pedagogical-agent, simulation, simulating-students, virtual-and-augmented-reality, conversational-ai]
assessment: [automated-assessment, assessment-validity, feedback, academic-integrity]
ethics: [trust, ai-use-disclosure, bias-mitigation, inclusive-learning]
discipline: [medical education, teacher education]
level: [higher ed]
audience: [instructors, instructional designers]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: '2026-12-01'
    agent: hermes-agent
connected_concepts: [simulating-students, pedagogical-agent, simulation, virtual-and-augmented-reality, trust, trust-calibration, human-ai-collaboration, ai-use-disclosure, academic-integrity, teacher-education, teacher-role, professional-training, medical-education, assessment-validity, automated-assessment, bias-mitigation, inclusive-learning, embodied-learning, video-education, generative-ai, llm, conversational-ai, intelligent-tutoring, self-efficacy, speech-and-voice-technologies, audio-and-podcasts]
connected_articles: [wang-ai-avatars-tam-doi-adoption-2026, face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning, hauk-student-avatars-dialogue-teacher-education-2026, gender-differences-ai-literacy-deepfake, elevate-genai-virtual-tutors, sophie-clinical-communication-ai-assessment-2026, genai-simulate-patient-history-pbl-2026, ai-psychotherapy-training-avatars, aclime-pedagogical-agents-extended-reality-2026, remind-robot-mediated-roleplay-antibullying-2026, personalized-ai-generated-videos-preference-2026, theelen-classroom-simulations-four-layer-framework-2026, voice-based-ai-feedback-interviews-higher-ed-2026, trikonet-trivalence-co-creativity-2026, stillman-dear-gemini-pairr-critical-ai-literacies-2026, wu-singing-syllabus-avatars-2026, mattison-undergraduates-trust-humans-genai-2026, xu-llm-empowered-virtual-avatars-immersive-2026, vera-garcia-synthetic-overhearing-ai-podcasts-2027, joshi-ears-examinations-ai-revision-podcasts-2026, shoulders-pharmacy-ai-generated-podcasts-appraisal-2026, paudel-pharmacology-ai-generated-podcasts-2025, yasuhara-notebooklm-radio-narrative-podcasts-2026, west-genai-podcasts-geography-2026, weiland-vr-video-ai-podcasts-learning-2026, smith-genai-podcast-organic-chemistry-2026, guha-teaching-on-demand-ai-medical-podcasts-2026, xuto-ai-podcasting-critical-thinking-nursing-2026, hilkenmeier-author-evaluated-ai-podcasts-2026]
created: '2026-12-01T17:08:46-05:00'
updated: "2026-12-10T22:32:16-05:00"
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

> **Awatary SI i syntetyczni nauczyciele** — systemy o ludzkim wyglądzie [[generative-ai|SI]], które zajmują [[teacher-role|rolę nauczyciela]], czy to jako nagrany wykładowca, mówiony tutor, [[pedagogical-agent|agent pedagogiczny]], symulowany pacjent lub uczeń, partner do odgrywania ról albo egzaminator. Kategorię definiuje twarz i głos zastępujące osobę, a nie jedna technologia. Ta powierzchnia jest tym, co czyni te systemy angażującymi, i tam też koncentrują się ich charakterystyczne problemy: [[trust|zaufanie]] przywiązuje się do wskazówek tożsamości, realizm nie idzie w parze ze skutecznością, a uczący się mogą nie wiedzieć, że symulowany jest człowiek.

## Pytania do rozważenia

- Jeśli [[video-education|wykład wideo]] przedstawia twarz, o której później dowiadujesz się, że została zsyntetyzowana z wizerunku Twojego nauczyciela, co się dla Ciebie zmienia — treść, poczucie, kto tego uczył, czy nic?
- [[simulating-students|Symulowany uczeń]], który jest płynny, kooperatywny i nigdy nie wykoleja lekcji, jest łatwy w rozmowie. Do czego przygotowała Cię ta próba i co po cichu pominęła?
- Czy chciałbyś zostać uprzedzony przed spotkaniem, że pacjent został wygenerowany? Jak odkrycie tego po fakcie zmieniłoby to, co wynosisz z sesji?
- Co jest większym ryzykiem dla uczciwości: uczący się oszukujący egzaminatora SI czy egzaminator SI błędnie odczytujący uczącego się?
- [[collaborative-learning|Odgrywanie ról przez rówieśników]] jest darmowe, znane i wymagające społecznie. Co awatar musiałby dodać, żebyś wybrał jego zamiast tego?

## Wprowadzenie

Awatar SI to renderowana lub animowana ludzka reprezentacja sterowana modelem; syntetyczny nauczyciel to ta reprezentacja umieszczona w roli nauczyciela. To nie to samo co agent. [[theelen-classroom-simulations-four-layer-framework-2026|Theelen i wsp. (2026)]] oddzielają reprezentację od [[agency|sprawczości]]: awatar jest tym, co widzi uczestnik, podczas gdy aktor za nim może być rówieśnikiem, specjalistą od symulacji, skryptem, systemem opartym na regułach lub [[llm|LLM]]. Dwoje identycznych wirtualnych uczniów może więc oferować całkowicie różne spotkania.

Materiał jest zorganizowany według ról: jaką rolę zajmuje syntetyczny człowiek, jakie dowody za nią stoją i co powierzchnia robi z relacją uczącego się z systemem. Poniższa literatura obejmuje wykłady wideo, tutoring, symulację kliniczną, próby nauczycielskie, odgrywanie ról i ocenianie.

## Sześć ról, które może przyjąć syntetyczny człowiek

**Nauczyciel na ekranie.** Sklonowany prezenter prowadzi nagrany wykład wideo. W dużym internetowym kursie [[undergraduate-education|licencjackim]] [[personalized-ai-generated-videos-preference-2026|Tomlinson i wsp. (2026)]] wyrenderowali trzy dopasowane dziedzinowo warianty każdego tematu za pomocą awatara HeyGen sklonowanego z nauczyciela, przejrzeli je przed publikacją i wgrali do LMS.

**Tutor lub agent pedagogiczny.** [[elevate-genai-virtual-tutors|ELEVATE]] buduje awatara-tutora 3D działającego w całości na lokalnym sprzęcie, z warstwą dla nauczyciela kontrolującą personę, głos, postawę i tempo. [[aclime-pedagogical-agents-extended-reality-2026|ACLIME]] opisuje tę samą rolę w mediach immersyjnych: agent, który prowadzi, pyta i wyjaśnia.

**Symulowany pacjent lub klient.** [[sophie-clinical-communication-ai-assessment-2026|SOPHIE 2.0]] oferuje 24 przeglądarkowe scenariusze kliniczne z mówiącym awatarem pacjenta. [[ai-psychotherapy-training-avatars|Riachi i wsp. (2026)]] stosują ten wzorzec w terapii akceptacji i zaangażowania, oceniając wierność stażysty tura po turze.

**Symulowany uczeń.** [[hauk-student-avatars-dialogue-teacher-education-2026|Hauk i wsp. (2026)]] dał 21 [[teacher-education|przyszłym nauczycielom]] dziesięciominutową rozmowę głosową z „Marco", uczniem szkoły podstawowej w starszych klasach, który wygłasza pogardliwą uwagę o imigrantach.

**Partner do odgrywania ról.** [[remind-robot-mediated-roleplay-antibullying-2026|REMind]] pozwala dzieciom animować robota-awatara, by ćwiczyły interwencję świadka. ACLIME nazywa to drugim trybem interakcji: agent trzymający określoną rolę do [[situated-learning|usytuowanego]] dialogu.

**Rozmówca oceniający.** Sędzia SOPHIE ocenia transkrypcje według komunikacyjnej [[rubrics|rubryki]]. [[voice-based-ai-feedback-interviews-higher-ed-2026|Tamme i wsp. (2026)]] proponują agenta głosowego, który przeprowadza wywiady ze studentami na temat kursu zamiast administrować [[self-report-measures|ankietę pisemną]].

## Co potwierdzają dowody — rola po roli

Dowody są najsilniejsze tam, gdzie syntetyczny człowiek jest *partnerem w praktyce*, a najsłabsze tam, gdzie jest *zastępstwem uczenia się*.

Dla nagranego nauczania mierzonym wynikiem jest preferencja, nie osiągnięcie. W dwóch edycjach i wśród 493 respondentów wygenerowane przez SI spersonalizowane filmy wyprzedziły niespersonalizowane nagrania ludzkie (średnia ranga 2,26 wobec 2,69, p < .001). Najwyżej oceniany warunek — ludzkie nagranie spersonalizowane — nigdy nie istniał, więc ranking miesza doświadczenie z wyobraźnią. Autorzy podają obiektywne wyniki uczenia się jako zapowiadane na przyszłość.([[personalized-ai-generated-videos-preference-2026|Tomlinson i wsp., 2026]])

Dla tutoringu dowodem jest wykonalność inżynierska. ELEVATE osiągnął około pięciu–sześciu sekund do pierwszego dźwięku na sprzęcie konsumenckim dzięki strumieniowaniu mowy, co maskowało większość odczuwalnego opóźnienia. Nie przeprowadzono kontrolowanego badania z użytkownikami, więc wpływ na uczenie się i [[help-seeking|poszukiwanie pomocy]] pozostaje otwarty.([[elevate-genai-virtual-tutors|Stacchio i wsp., 2026]])

Dla komunikacji klinicznej dowody są najlepiej rozwinięte i nadal nie sięgają [[transfer-of-learning|transferu]]. Sędzia SOPHIE, czytając same transkrypcje, osiągnął Pearsona 0,759 i ICC(A,1) 0,746 wobec konsensusu ludzkich oceniających — wewnątrz rozrzutu pojedynczych ludzi, a nie poza nim. W zdalnym badaniu 59 klinicystów i studentów 92% uznało go za angażujący, a 83% za istotny klinicznie. Wyniki rosły między dwoma spotkaniami, ale bez ramienia kontrolnego tego wzrostu nie można przypisać szkoleniu.([[sophie-clinical-communication-ai-assessment-2026|Hasan i wsp., 2026]])

Dla [[simulating-students|symulowanych uczniów]] dowody dotyczą jakości interakcji, a nie wyników. Uczestnicy badania Hauka ocenili dialog jako wyraźnie funkcjonalny (M = 5,37) i tylko umiarkowanie autentyczny (M = 3,71) — podział, który transkrypcje odtworzyły przy pokryciu 87,1% wobec 37,4%. Awatar dźwigał pracę wyzwania, stanowiąc 51,1% jego tekstu, podczas gdy nauczyciele rozwijali i uzasadniali. Dwudziestu jeden ochotników w jednym programie, jedna sesja, bez porównania z odgrywaniem ról na żywo.([[hauk-student-avatars-dialogue-teacher-education-2026|Hauk i wsp., 2026]])

Dla odgrywania ról REMind raportuje istotny wzrost od pomiaru przed do po w postrzeganym przez dzieci [[self-efficacy|poczuciu własnej skuteczności]] w obronie, z lepiej skalibrowanymi przekonaniami o tym, czy stawienie czoła dręczycielowi to powstrzymuje. To 18 dzieci w wieku dziewięciu–dziesięciu lat w kontekście testowania gry, co wspiera obietnicę, a nie trwałą zmianę zachowania.([[remind-robot-mediated-roleplay-antibullying-2026|Sanoubari i wsp., 2026]])

Dla oceniania sędzia SOPHIE jest najczystszym wynikiem, a wywiad głosowy najmniej pewny. Propozycja Tamme opisuje pilotaż techniczny i dane jeszcze formalnie nieprzeanalizowane; każde twierdzenie o tym, co wydobywa głos, pozostaje hipotezą.([[voice-based-ai-feedback-interviews-higher-ed-2026|Tamme i wsp., 2026]])

Komunikacja kursowa to jeszcze jedna rola, a dowody za nią to raczej przepływ pracy niż efekt. [[wu-singing-syllabus-avatars-2026|Wu (2026)]] dokumentuje siedmioetapowy potok, który zamienia sylabus pierwszego roku „Wstępu do informatyki" w śpiewany film wykonany przez awatara z synchronizacją ust, z ChatGPT piszącym teksty, Suno AI generującym muzykę i HeyGem syntetyzującym twarz w Colabie. Część przenośna to zestaw ograniczeń: dokładność ma priorytet nad rymem, każda przekształcona linia polityki jest mapowana z powrotem na oficjalny sylabus, a przyjmujący nauczyciel bierze na siebie koszt weryfikacji. Wu nie raportuje danych o studentach, więc zaangażowanie i zapamiętywanie pozostają hipotezami, a śpiewany sylabus uzupełnia dokument pisany, a nie go zastępuje.

## Zaufanie wędruje przez twarz

Twarz nie jest neutralnym pojemnikiem na [[pedagogy|pedagogiczną]] treść. W dwóch eksperymentach obejmujących łącznie 396 uczestników [[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis i Kyriakidou-Zacharoudiou (2026)]] odkryli, że wskazówki tożsamości awatara kształtowały zarówno ocenę, jak i faktyczne przyjęcie wskazówek. Białe awatary, a w kontekstach STEM azjatyccy mężczyźni, były oceniane jako bardziej wiarygodne i kompetentne. Starsze czarne kobiety-awatary spotykały się z kumulującymi się karami w każdej mierze. Uczestnicy przyjmowali wskazówki chętniej od awatarów pasujących do ich grupy rasowej lub do ich stereotypu ekspertyzy.

Dwa szczegóły czynią z tego problem projektowy. Dziedzina moderowała efekt: zadania STEM i proceduralne wzmacniały stronniczość, a refleksyjne i interpersonalne ją tłumiły. A stronniczość działała na zachowanie, nie tylko na deklarowane postawy, co znaczy, że samoopisowe [[trust-calibration|zaufanie]] by je przegapiło. Autorzy zalecają awatary stylizowane lub mniej antropomorficzne, rotowanie różnorodnych awatarów między zadaniami i ocenianie przyjęcia wskazówek, a nie satysfakcji.([[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis i wsp., 2026]])

Autorytet przychodzi też przez ciało. Projektanci ELEVATE ostrzegają, że ciało i głos wzmacniają autorytet tutora. Zalecają, by awatar sygnalizował niepewność i zapraszał do weryfikacji w notatkach lub podręcznikach.([[elevate-genai-virtual-tutors|Stacchio i wsp., 2026]]) SOPHIE dodaje komplikację: za tym samym awatarem model wcześniej oceniany jako bardziej ludzki utracił tę przewagę, a wydajność komunikacyjna była identyczna między backendami (0,437 wobec 0,438). Ludzkość należała do interakcji — głosu, opóźnienia, naprzemienności — a nie do modelu.([[sophie-clinical-communication-ai-assessment-2026|Hasan i wsp., 2026]])

Kontrdowodem jest to, że studentów można nauczyć wstrzymywania ludzkiej ramy, nawet gdy prompt ją podsuwa. [[stillman-dear-gemini-pairr-critical-ai-literacies-2026|Stillman i wsp. (2026)]] zapytali 654 studentów pisania, czy [[conversational-ai|chatbot]] wydawał się tutorem, współpracownikiem czy czymś innym, i tylko około połowa (51,7%) wybrała którąkolwiek opcję antropomorficzną. Studenci nazywali go narzędziem lub programem, porównywali do robota lub komputera albo wymyślali [[metaphors-and-analogies|metafory]], takie jak automat z opiniami, który wydaje tekst za dane. Autorzy traktują tę odmowę ludzkiej ramy jako wynik kształcenia kompetencji, co datuje efekt na nauczanie, a nie na interfejs.

## Obecność, realizm i niesamowitość

Realizm nie jest drabiną. [[aclime-pedagogical-agents-extended-reality-2026|ACLIME]] traktuje realizm behawioralny jako decydujący predyktor [[community-of-inquiry|obecności społecznej]] i ostrzega, że wyższa wierność wizualna ryzykuje dolinę niesamowitości, gdzie niemal ludzki agent wywołuje nagłe odrzucenie. Wycenia też kompromis: immersja i realizm agenta podnoszą zbędne obciążenie poznawcze, podczas gdy interakcja może obniżać obciążenie wewnętrzne przez zbiorową pamięć roboczą. Jego główne ostrzeżenie jest bez ogródek — około 42% użytkowników gogli VR zgłasza chorobę cybernetyczną, a skutki uboczne trwają od około dziesięciu minut do kilku godzin.([[aclime-pedagogical-agents-extended-reality-2026|Ross i wsp., 2026]])

Badania praktyczne w większości wspierają skromną wersję tego twierdzenia. Autorzy badania Hauka czytają umiarkowaną autentyczność jako dopasowanie wierności do funkcji. Dwustronna próba tylko głosowa stabilizuje rutyny nowicjuszy, a dynamikę rówieśniczą i sygnały niewerbalne można dodać później.([[hauk-student-avatars-dialogue-teacher-education-2026|Hauk i wsp., 2026]]) W SOPHIE 47% uczestników nadal miało trudność z odczuwaniem prawdziwej [[empathy|empatii]] wobec pacjenta SI, choć 66% uznało rozmowę z nim za mniej stresującą niż z człowiekiem.([[sophie-clinical-communication-ai-assessment-2026|Hasan i wsp., 2026]])

Uczący się nie chcą jednolicie więcej realizmu. W badaniu eksploracyjnym [[trikonet-trivalence-co-creativity-2026|TriKoNet]] studenci jednogłośnie odrzucili reprezentację fotorealistyczną. Użyli modularnej przestrzeni projektowej, by tworzyć własne koncepcje ról, zamiast przyjmować dostarczoną personę.([[trikonet-trivalence-co-creativity-2026|Ruhland, 2026]]) ELEVATE zauważa, że ucieleśnienie jest barierą dla niektórych uczących się, na przykład osób z wrażliwością sensoryczną lub dyskomfortem wobec antropomorficznych agentów, co czyni konfigurację awatara wymogiem, a nie preferencją.([[elevate-genai-virtual-tutors|Stacchio i wsp., 2026]])

## Zgoda, ujawnianie i ryzyko deepfake

W tych relacjach ujawnianie pojawia się jako decyzja projektowa, a nie mierzona zmienna. Scenariusz badania Hauka balansował na granicy mowy nienawiści, a jego zabezpieczenia były proceduralne. Projekt obejmował wprowadzenie, wytyczne moderacji, ciągły nadzór nauczyciela, opcję natychmiastowego zatrzymania, ustrukturyzowany debriefing i pseudonimizowaną analizę zbiorczą.([[hauk-student-avatars-dialogue-teacher-education-2026|Hauk i wsp., 2026]]) Rama Theelena wymaga, by uczący się i kształcący nauczycieli wiedzieli, które części [[simulation|symulacji]] są kontrolowane przez ludzi, skrypty lub SI, i traktuje tę przejrzystość jako warunek obronnej adaptacji.([[theelen-classroom-simulations-four-layer-framework-2026|Theelen i wsp., 2026]])

Trudniejsze pytanie brzmi, czy symulowanie osoby samo w sobie jest małym oszustwem. Uczący się, który wierzy, że zmagający się pacjent jest prawdziwy, może zainwestować troskę, której ujawniona symulacja by nie wywołała, a potem czuć się wprowadzony w błąd po ujawnieniu. Umiarkowane oceny autentyczności w badaniu Hauka sugerują, że uczestnicy nie dali się zwieść co do natury awatara; wynik 47% empatii w SOPHIE sugeruje, że niektórzy byli zaangażowani mimo wiedzy. Żadne z badań nie testuje ujawniania bezpośrednio.

[[ai-use-disclosure|Ujawnianie]] ma też stronę produkcyjną. Potok Tomlinsona sklonował wizerunek i głos nauczyciela. Podzbiór studentów zgłosił zasadnicze zastrzeżenia wobec generatywnej SI — koszt środowiskowy, pracę, automatyzację, uczciwość — na które lepsze renderowanie by nie odpowiedziało.([[personalized-ai-generated-videos-preference-2026|Tomlinson i wsp., 2026]]) Zgoda nauczyciela na sklonowanie to osobne pytanie od zgody studenta na bycie uczonym przez klon, a żadne z badań tu nie mierzy ani jednej, ani drugiej.

Kompetencje wobec deepfake to odwrotna strona tej samej zdolności. W australijskiej próbie 199 uczniów szkół średnich mężczyźni istotnie częściej tworzyli lub udostępniali treści deepfake (23,2% wobec 10,0%). Autorzy argumentują za edukacją o bezpieczeństwie skierowaną wprost do nich.([[gender-differences-ai-literacy-deepfake|Renzella i wsp., 2026]]) Gdy instytucja potrafi wygenerować przekonującego nauczyciela, przekonującego pacjenta lub przekonującego ucznia, weryfikacja tego, kto mówi, staje się kwestią [[academic-integrity|uczciwości akademickiej]] w takim samym stopniu jak kwestią kompetencji. Obrony ustne i dowody procesu, które autorzy ELEVATE zalecają, gdy dostępny jest tutoring na żądanie, adresują ten sam podstawowy problem.([[elevate-genai-virtual-tutors|Stacchio i wsp., 2026]])

## Uczciwy stan dowodów

Niemal każde badanie tutaj jest małe i krótkie. Hauk ma 21 ochotników i jedną sesję. SOPHIE ma 59 osób, które ukończyły, i brak ramienia kontrolnego. Ewaluacja psychoterapii ma dwóch psychologów, po około 90 minut każdy. Pilotaż PBL ma 26 studentów i jeden przypadek. ACLIME i Theelen to [[theories-and-frameworks|ramy koncepcyjne]], a podstawą TriKoNet jest osiem grup w pojedynczych sesjach.([[genai-simulate-patient-history-pbl-2026|Mool i wsp., 2026]])([[ai-psychotherapy-training-avatars|Riachi i wsp., 2026]])([[aclime-pedagogical-agents-extended-reality-2026|Ross i wsp., 2026]])([[theelen-classroom-simulations-four-layer-framework-2026|Theelen i wsp., 2026]])([[trikonet-trivalence-co-creativity-2026|Ruhland, 2026]])

Duże próby dotyczą postaw i preferencji — 396 uczestników w kwestii tożsamości awatara, 493 respondentów w kwestii preferencji wideo — i obie są populacjami wygody lub jednego kursu. Żadne badanie w tym zbiorze nie wykazuje, że syntetyczny nauczyciel daje lepsze uczenie się niż ludzki. Obronne twierdzenie jest węższe: te systemy potrafią przybliżyć spotkanie praktyczne, mogą być oceniane wobec ludzkich oceniających z akceptowalną zgodnością w jednej dziedzinie i mogą zmieniać to, jak uczący się oceniają źródło nauczania.

Ta wąskość ma znaczenie. Autorzy Theelena mówią to wprost: płynność i poczucie obecności nie są [[assessment-validity|dowodem trafności]].([[theelen-classroom-simulations-four-layer-framework-2026|Theelen i wsp., 2026]]) Brzmienie jak nauczyciel przekracza najniższą poprzeczkę w pokoju.

Przyjęcie to inne pytanie niż skuteczność: [[wang-ai-avatars-tam-doi-adoption-2026|Wang i wsp. (2026)]] modelowali zamiar przyjęcia awatarów SI u 653 uczących się, a postrzegana przejrzystość była najsilniejszym predyktorem zaufania (β = 0,542). Model wyjaśnił 38,9% zamiaru, z przewagą względną (β = 0,267) i użytecznością (β = 0,247) przed postawą (β = 0,126).

## Częste błędne przekonania

**„Bardziej realistyczny awatar uczy lepiej."** Realizm i skuteczność rozchodziły się wszędzie, gdzie mierzono oba. Dwa backendy SOPHIE dały identyczne wyniki komunikacyjne za tym samym awatarem, a studenci TriKoNet wprost odrzucili fotorealistyczne persony.

**„Jeśli awatar jest przekonujący, uczący się potraktują go jak osobę."** Studenci medycyny przepytywali pacjenta generatywnej SI jako przeszukiwalną bazę pytań, przeważnie pytaniami zamkniętymi, nawet gdy wysoko oceniali doświadczenie.([[genai-simulate-patient-history-pbl-2026|Mool i wsp., 2026]]) Przekonanie i styl interakcji to osobne wyniki.

**„Syntetyczni nauczyciele to jedna technologia, więc ustalenia się przenoszą."** Sklonowany wykładowca optymalizowany pod preferencję, tutor pod opóźnienie i pacjent pod wierność kliniczną to różne artefakty o różnych trybach awarii. Dowody z jednej roli nie uprawniają twierdzeń o innej.

**„Wygląd awatara jest kosmetyczny."** Wskazówki tożsamości zmieniały oceny wiarygodności i faktyczne przyjmowanie wskazówek, a kary kumulowały się dla starszych czarnych kobiet-awatarów.([[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis i wsp., 2026]]) Konfiguracja jest decyzją pedagogiczną i decyzją o [[equity-in-ai-education|równości]].

**„Symulowany pacjent to pacjent standaryzowany minus koszt."** Psycholodzy-stażyści uznali swojego wirtualnego pacjenta za kooperatywnego i już zaawansowanego w terapii — „idealny" przypadek, który niedoreprezentowuje sztywność behawioralną.([[ai-psychotherapy-training-avatars|Riachi i wsp., 2026]]) Koszt spada; trafność przypadku nie idzie za tym automatycznie.
