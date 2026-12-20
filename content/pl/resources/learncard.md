---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Portfel, SDK i sieć o otwartym kodzie źródłowym dla W3C Verifiable Credentials, z CLI i umiejętnością dla agenta do wydawania odznak oraz konektorem MCP, który pozwala Claude'owi lub ChatGPT czytać poświadczenia ucznia i zapisywać podsumowania sesji jako weryfikowalne zapisy."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Tłumaczenie automatyczne tej strony z języka angielskiego, jeszcze nie sprawdzone przez rodzimego użytkownika języka.*

**LearnCard** to próba Learning Economy Foundation stworzenia [[learner-identity|całożyciowego zapisu uczenia się]] o otwartym kodzie źródłowym, który wspiera [[lifelong-learning|uczenie się przez całe życie]] i który uczeń trzyma u siebie, a nie w instytucji: aplikacja portfela w przeglądarce, na iOS i Androidzie oraz SDK i sieć do wydawania W3C Verifiable Credentials, zwykle Open Badges 3.0, dzięki czemu odznakę odebraną w jednym systemie można zweryfikować w innym bez kontaktowania się z wystawcą.

## Co można z nim zrobić

**Wydaj poświadczenie każdemu, kto ma adres e-mail.** Przepływ to wystawca → poświadczenie → posiadacz → weryfikator. `send()` dostarcza do profilu, DID albo na e-mail bądź telefon przez Universal Inbox, który daje odbiorcy link do odebrania; po odebraniu poświadczenie jest przechowywane zaszyfrowane pod DID kontrolowanym przez posiadacza. Wystawca może oznaczyć status poświadczenia, ale nie może sięgnąć do kopii danych posiadacza.

**Daj asystentowi SI rzeczywisty zapis ucznia.** Konektor MCP pod `https://mcp.learncard.ai/` pozwala Claude'owi (Pro lub wyżej) albo ChatGPT (Plus lub wyżej) czytać poświadczenia ucznia za zgodą, dzięki czemu korepetycje mogą opierać się na tym, co dana osoba udowodniła, że zrobiła — i zapisać podsumowanie sesji z powrotem jako weryfikowalne poświadczenie. Uczeń zatwierdza dostęp przy połączeniu i może się rozłączyć.

**Buduj z nim z poziomu agenta.** `npx @learncard/cli skill install` zapisuje umiejętność LearnCard do projektu Claude Code, Cursor albo Codex, a dokumentacja publikuje `llms.txt`, `llms-full.txt` i dowolną stronę jako `.md`. CLI zwraca jedną linię JSON na polecenie, odmawia zapisu bez `--write`, a wskazówki dla agenta są jednoznaczne: trzymaj się `--network staging`, nigdy nie pytaj, nigdy nie wypisuj seeda.

**Używaj części [[open-source|open source]] bez tych hostowanych.** Portfel, SDK i komponenty sieciowe są w jednym repozytorium na licencji MIT; siostrzana platforma LearnCloud to hostowana usługa LER.

## Dla kogo

Dla pracowników dziekanatów, projektantów programów oraz zespołów [[edtech-platform|platformowych]], które chcą przenośnych mikropoświadczeń; deweloperów budujących tutorów lub dashboardy na zapisach uczniów; uczniów, którzy chcą jednego portfela w szkołach, klubach i u pracodawców.

## Uwagi i zastrzeżenia

Funkcje związane z SI opierają się na płatnych planach czatów, a konektor czyta portfel tylko wtedy, gdy uczeń na to pozwoli. Wydawanie produkcyjne to działanie w realnym świecie: dokumentacja agenta mówi, że wysłania nie można wycofać, a seed w pliku `.env` w folderze to cała władza wystawcy, więc zasada CLI „najpierw staging” nie jest ceremonią. Odznaki cyfrowe mają długą historię niskiego przyjęcia, a standardowy format rozwiązuje weryfikację, a nie to, czy ktokolwiek weryfikuje.

Ta sama fundacja prowadzi LearnCloud, ScoutPass (portfel World Scouting, który według niej wydał ponad 70,000 odznak w pierwszym tygodniu), SuperSkills! z LEGO Foundation, Metaversity, Skills Bridge oraz Internet of Education.

## Powiązane pojęcia

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
