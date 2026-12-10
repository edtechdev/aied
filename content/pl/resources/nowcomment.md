---
title: "NowComment"
created: "2026-11-12T11:11:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Bezpłatna platforma adnotacji oparta na kontach, w której wątkowe dyskusje przypisują się do konkretnych zdań, obszarów obrazu i znaczników czasu wideo, a oparte na OpenAI „AI Thinking Partners” mogą przygotować odpowiedź na wybrany fragment, którą student edytuje przed opublikowaniem."
url: https://nowcomment.com/
author: "Paul Allison"
author_url: https://youtube.com/@paulallison
resource_type: [application, collection of activities]
access: [free with account]
last_verified: "2026-11-12"
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [collaborative-learning, student-ai-interaction]
assessment: [peer-assessment, ai-feedback-quality, formative-assessment]
audience: [instructors, learners, faculty developers]
level: [k 12, higher ed]
translation_of: resources/nowcomment
source_updated: "2026-11-13T00:25:09-05:00"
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
connected_concepts: [collaborative-learning, peer-assessment, ai-feedback-quality, formative-assessment, human-ai-collaboration, student-ai-interaction]
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

NowComment zamienia tekst, obraz lub wideo w powierzchnię dyskusji: komentarze tworzą wątki przy dokładnym zdaniu, akapicie, obszarze obrazu lub znaczniku czasu, na które odpowiadają, więc rozmowa klasy pozostaje zakotwiczona w dowodach, zamiast dryfować w strumień komentarzy. Odróżnia go od zwykłego narzędzia adnotacji warstwa AI, którą opiekun wbudował w tę samą powierzchnię — [oparty na OpenAI](https://nowcomment.com/) „AI Thinking Partner” można zapytać o fragment wybrany przez czytelnika, a wynik przychodzi jako edytowalny szkic, a nie jako odpowiedź.

## Co można z nim zrobić

Prześlij dokument, zaproś czytelników, a każdy wybrany fragment może nieść wiele rozmów, wyświetlanych w kolumnie bocznej lub w tekście. **Ask AI** na zdaniu lub akapicie klikniętym dwukrotnie otwiera wybór partnera: czytelnik wybiera *GPT Thinking Partner*, pisze pytanie, dodaje opcjonalną notatkę o czytelniku i może wielokrotnie użyć **Resubmit**, aż wynik będzie użyteczny. Odpowiedź jest potem edytowana na miejscu przed opublikowaniem, co czyni studenta współautorem tekstu AI, a nie jego przekazicielem. Katalog sprawdzonych partnerów stoi obok partnerów tworzonych przez użytkowników, a materiały pomocy strony zawierają przewodniki po [[prompt-engineering|promptach]], które skłaniają asystenta do proszenia czytelnika o zaplanowanie rewizji, zamiast jej produkowania. Towarzyszący wzorzec *GPT Dialogue Notebook* zbiera cotygodniowe pisemne dzienniki plus lektury, obrazy i filmy, z którymi się łączą, z [[privacy|prywatnością]] ustawianą dla każdego dokumentu, więc dialog z AI narasta przez semestr, zamiast resetować się co sesję. Wbudowana [[learning-analytics|analityka]] liczy komentarze i wizyty na dokument i eksportuje do CSV.

Pętla adnotacji sama w sobie jest projektem [[collaborative-learning|uczenia się współpracy]] w starszym sensie: czytelnicy odpowiadają na te same dowody, a wątek zapisuje, kto co powiedział o którym zdaniu. Ponieważ odpowiedzi mogą być rówieśnicze lub AI, działa też jako niskostawkowa powierzchnia [[peer-assessment|oceny rówieśniczej]], a prompty partnerów można kierować na cechy [[ai-feedback-quality|użytecznej informacji zwrotnej AI]], a nie na odpowiedzi.

## Dla kogo

Nauczyciele prowadzący czytanie uważne, analizę dokumentów lub analizę mediów w [[k-12|K-12]] lub [[higher-ed|szkolnictwie wyższym]] oraz specjaliści ds. rozwoju kadry, którzy chcą, by studenci negocjowali tekst z asystentem otwarcie, a nie w prywatnym oknie czatu. Opiekun, Paul Allison, nagrywa regularne przewodniki i przykłady z klasy na [swoim kanale YouTube](https://youtube.com/@paulallison), w tym serię o partnerach myślowych AI w klasach pisania, co jest praktycznym sposobem, by zobaczyć przepływ pracy partnera przed powierzeniem mu klasy.

## Uwagi i zastrzeżenia

Konta są bezpłatne, a dokumenty mogą być publiczne lub udostępniane zaproszonej grupie. Partnerzy AI działają na [[llm|dużych modelach językowych]] OpenAI, więc wybrane fragmenty i pytania opuszczają hosting platformy i podlegają warunkom tego dostawcy — okręg powinien przeczytać uzgodnienia o przetwarzaniu danych przed użyciem z nieletnimi. Wynik jest ograniczony limitem tokenów, który strona mówi, że wciąż rozszerza; katalog partnerów jest za logowaniem, a powierzchnie AI to szybko zmieniająca się część produktu: każdą opisaną tu możliwość traktuj jako stan strony w listopadzie 2026 r., a nie ustalony zestaw funkcji.
