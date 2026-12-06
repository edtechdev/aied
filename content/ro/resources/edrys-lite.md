---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-02T20:45:00-05:00"
type: resource
summary: "O sală de clasă open-source, în browser, pentru laboratoare la distanță: studenții se alătură printr-un link, împart echipamente reale la o stație și lucrează împreună în camere, cu un server local de dezvoltare care permite unui agent IA să construiască laboratorul și unui agent tutor să răspundă studenților în timpul lui."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

**edrys-Lite** este o sală de clasă care funcționează în întregime în browser pentru laboratoare la distanță. Un [[teacher-role|profesor]] scrie o clasă ca fișier `lab.yml`, numindu-i camerele, stațiile și modulele; studenții deschid un link, iar cine deține stația împarte echipamentul real — un Arduino, un robot, un instrument serial — cu toți cei din cameră, printr-o conexiune peer-to-peer. Nu e nimic de instalat pe un server, nu există bază de date și nici cont: identitatea este o pereche de chei generată în browser, iar starea clasei este sincronizată cu un CRDT, astfel încât doi studenți care editează același cod să nu se suprascrie.

Acolo unde o rețea blochează WebRTC, clasa poate trece pe un relay WebSocket, singura piesă de infrastructură pe care o instituție ar putea fi nevoită să o ruleze singură.

## Ce poți face cu el

O **stație** este o filă de browser atașată unui echipament. O **cameră** grupează studenți și poate fi mutată, împărțită în grupuri mai mici sau blocată, astfel încât doar profesorul să mute oamenii între ele. Un **modul** este un panou — un editor, un terminal, un plotter serial, o suprafață video, un quiz —, iar modulele comunică între ele printr-un mic API în timp real, astfel încât măsurătorile unei stații pot apărea în graficul unui student, iar codul unui student poate rula pe placa stației. Proiectul livrează o bibliotecă de module și șabloane de laborator: sisteme embedded pentru un curs la TU Bergakademie Freiberg, robotică ROS2, un starter web-serial și un șablon Arduino Alvik.

Asta îl face un [[virtual-labs|laborator la distanță]] pentru clasele care chiar au echipament, dar nu destul, nu un [[simulation|simulator]]. Aparatul rămâne real; ce se mută online este bancul de lucru, coada și camera.

### Cei doi agenți

Proiectul a adăugat un strat IA la sfârșitul lui 2026, iar cei doi agenți sunt în mod deliberat asimetrici.

**Un agent profesor** rulează în serverul local de dezvoltare (`edrys-dev`) și este propriul tău agent de programare — Claude Code sau Copilot — conectat prin MCP. Editează `lab.yml` și modulele tale dintr-un panou de chat andocat lângă clasa live și poate citi clasa care rulează: camere, utilizatori, ce modul a trimis ce mesaj și erorile din propriul tău cod. Un buton „Execute” legat de nimic devine vizibil ca un mesaj care nu a ajuns niciodată, nu ca o presupunere din configurație.

**Un [[pedagogical-agent|agent tutor]]** este oferit studenților printr-un buton în bara clasei. Răspunde la întrebări despre laborator în limba studentului, dând indicii în loc de soluții, citește fișierul `lab.yml` curent și tot ce împart modulele din camera acelui student. Un `tutor.md` lângă fișierul laboratorului îl dirijează — „sarcina 2 este despre valorile de întârziere, nu da cifrele” —, iar studenții nu primesc niciodată acel fișier.

Fiecare întrebare pornește un proces separat, fără instrumente, fără servere MCP și fără niciuna dintre setările tale, într-un folder gol, astfel încât un student nu poate ajunge la fișierele sau shell-ul tău prin tutor. Pentru agenții care nu au un singur comutator „fără instrumente”, serverul dezactivează fiecare instrument și aruncă orice răspuns care a folosit totuși unul. Limitele de rată se aplică fiecărui student pe oră și fiecărei clase, chatul este criptat între browser și fila profesorului, iar studenții sunt anunțați că răspunde o IA și că profesorul poate citi conversația.

## Pentru cine este

Cursuri care dețin deja aparatură și nu pot așeza toți studenții la ea: sisteme embedded, robotică, control și instrumentație, plus versiunea școlară a aceleiași probleme, în care un singur Arduino deservește o clasă. Este și pentru dezvoltatorii care vor să construiască module de laborator, nu o platformă — modulele sunt componente web obișnuite, iar fișierul clasei este un scurt document YAML.

## Note și precauții

Software-ul este gratuit sub Mozilla Public License 2.0. **Agenții nu sunt însă gratuiți în același sens**: fiecare întrebare consumă credit pe contul în care este conectat agentul, iar răspunsul unei clase pe un plan personal Claude sau [[generative-ai|ChatGPT]] poate încălca termenii acestuia, așa că unei clase îi trebuie o cheie API. Tutorul are nevoie de Node.js 20 sau de o versiune mai nouă și de un agent local de programare, ceea ce înseamnă că mașina profesorului face parte din sala de clasă — fila trebuie să rămână deschisă cât timp lucrează studenții.

Limitele sunt oneste. Tutorul nu vede ecranul sau terminalul unui student, așa că îi cere să lipească rezultatul. `tutor.md` nu este un seif de secrete, pentru că un student hotărât poate convinge tutorul să îl repete. Ambii agenți greșesc, iar proiectul o spune: încearcă laboratorul ca student într-un al doilea browser, citește orice cod a scris un agent înainte să ruleze la o stație și urmărește întrebările în primele sesiuni.

Platforma însăși este descrisă într-un capitol de conferință — Dietrich, Zug, Aubel și Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Capitolul nu este open access, așa că tot ce este mai sus provine din documentația, depozitele și blogul proiectului; abstractul său descrie aceeași arhitectură — WebRTC pentru transport, Yjs pentru starea distribuită, designul fără server argumentat ca scalabilitate și reziliență și partajarea modulelor ca OER.

## De ce își are locul lângă laboratoarele virtuale și la distanță

Este o implementare concretă a aranjamentului pe care literatura îl descrie mereu și îl construiește rar: aparatură reală, acces la distanță, mai mulți studenți pe un singur stand, niciun server de întreținut. Poartă și [[pedagogy|pedagogia]] la fel cum o poartă un banc de laborator — munca de proiectare este în fișierul clasei și în sarcini, nu în platformă —, iar aceasta este lacuna pe care o numește [[meta-analysis-systematic-review|recenzia de tip scoping]] asupra laboratoarelor la distanță. Și pune sprijinul [[llm|LLM]] acolo unde literatura este cea mai subțire, în interiorul sesiunii de laborator, nu lângă ea, cu o separare explicită între agentul care construiește și agentul care ajută.
