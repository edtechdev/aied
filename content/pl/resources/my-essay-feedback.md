---
title: "MyEssayFeedback"
created: "2026-11-12T11:10:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Kontrolowana przez prowadzącego platforma informacji zwrotnej AI do esejów akademickich: prompty informacji zwrotnej z biblioteki OER ponad 200 typów, ustrukturyzowane refleksje studentów nad każdą sugestią AI, panel prowadzącego z podsumowaniem klasy generowanym przez AI oraz integracja LTI z Canvas, Blackboard i Moodle."
url: https://myessayfeedback.ai/
author: "Eric Kean"
resource_type: [assessment instrument, application, prompt or gem library]
access: [freemium]
last_verified: "2026-11-12"
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [metacognition, self-regulated-learning]
assessment: [ai-feedback-quality, feedback-literacy, formative-assessment]
ethics: [ai-use-disclosure]
audience: [instructors, learners, faculty developers]
level: [higher ed]
translation_of: resources/my-essay-feedback
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-12"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, feedback-literacy, formative-assessment, metacognition, self-regulated-learning, ai-literacy]

---


*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

MyEssayFeedback stawia prowadzącego między studentem a modelem. Zamiast dawać studentom [[conversational-ai|ogólnego chatbota]], prowadzący ustala zadanie, wybiera, jakiego rodzaju informacji zwrotnej AI może udzielać, a potem czyta zarówno szkice, jak i pisemne refleksje studentów nad tym, co powiedziała AI. Projekt zakłada, że wartość [[ai-feedback-quality|informacji zwrotnej AI]] leży w rozmowie o rewizji, którą rozpoczyna, a nie w liczbie komentarzy, które produkuje.

## Co można z nim zrobić

Utwórz zadanie i wybierz typy informacji zwrotnej z [biblioteki OER ponad 200 wspólnych promptów](https://myessayfeedback.ai/oer/types-of-feedback-library) — rozwój tezy, struktura argumentu, dowody, gramatyka, styl — albo napisz własne. Studenci przesyłają szkic przez LMS lub kod dostępu, otrzymują informację zwrotną w wybranych aspektach, a następnie wypełniają ustrukturyzowaną [[reflection|refleksję]]: co akceptują, co kwestionują, co zmienią. Panel prowadzącego pokazuje każdy esej obok informacji zwrotnej i refleksji, a generowane przez AI podsumowanie klasy raportuje powtarzające się mocne i słabe strony kohorty, by następne zajęcia mogły się na nich skupić. [[peer-review|Recenzja rówieśnicza]] działa obok pętli AI, a integracja odbywa się przez LTI do Canvas, Blackboard i Moodle.

Krok refleksji jest tym, który warto badać: to wyraźna próba uczynienia [[ai-feedback-quality|informacji zwrotnej AI]] przedmiotem osądu, a nie kluczem odpowiedzi, i jest najbliższa temu, co badania nad [[feedback-literacy|umiejętnością korzystania z informacji zwrotnej]] opisują jako umiejętność decydującą o tym, czy komentarze w ogóle zmieniają szkic. Ponieważ pętla jest zbudowana wokół rewizji, a nie oceny, działa też jako infrastruktura [[formative-assessment|oceniania kształtującego]] — choć sama platforma nie ocenia.

## Dla kogo

Prowadzący pisanie na pierwszym roku i wydziały anglistyki, które chcą informacji zwrotnej AI bez oddawania kontroli nad tym, co mówi; centra pisania uzupełniające tutoring prowadzony przez ludzi; indywidualni studenci, którzy chcą ustrukturyzowanej informacji zwrotnej nad szkicem bez powiązania z kursem; oraz [[parents-and-families|rodzice uczący w domu]]. Założyciel, Eric Kean, wykłada na Western Washington University od dwóch dekad i rozwija otwartą technologię edukacyjną; Anna Mills, instruktorka pisania, której prace o pisaniu z AI są szeroko cytowane, doradza projektowi i napisała jego szablony refleksji.

## Uwagi i zastrzeżenia

Strona podaje ponad 12 000 studentów, ponad 700 kursów i ponad 41 000 zrecenzowanych esejów — dane dostawcy, a nie niezależny audyt. Zgodność z FERPA, gotowość na RODO i dostępność to również twierdzenia samego dostawcy; eseje przechodzą przez Azure OpenAI, a strona twierdzi, że nie są używane do trenowania modeli, co okręg powinien potwierdzić w umowie o przetwarzaniu danych, a nie przyjmować ze strony marketingowej. Cennik jest freemium i zmienia się zależnie od odbiorcy: bezpłatny pierwszy semestr dla nowych prowadzących (na wniosek, limit trzech na szkołę), potem około \$12–15 na studenta za semestr, oraz płatny poziom za recenzję dla indywidualnych studentów z pierwszą recenzją bezpłatnie. Tabela porównawcza z [[generative-ai|ChatGPT]] Plus, Packback i Grammarly jest własnością dostawcy. Partnerstwo z UC Davis przy projekcie PAIRR to współpraca badawcza, a nie opublikowany dowód, że platforma poprawia pisanie.
