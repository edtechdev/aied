---

title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Un ghid de teren pentru educatori despre construirea unui site educațional static cu un asistent de programare IA: patru fișiere de instrucțiuni Markdown pentru design, securitate, confidențialitatea studenților și reparare, plus o bibliotecă de competențe gata pentru agenți și un pachet descărcabil."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-11-29T11:46:59-05:00"
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

**The Vibe-Coding Center** este ghidul de teren gratuit al lui Miguel Guhlin pentru un [[teacher-role|profesor]] care vrea să construiască în stil [[vibe-coding|vibe coding]] un site educațional static mic cu un asistent de programare IA — un bilet de ieșire, un quiz, un portofoliu de clasă — fără a livra odată cu el o cheie API expusă sau date ale studenților.

## Ce poți face cu el

Patru fișiere de instrucțiuni poartă îndrumarea: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` și un al patrulea ghid mai nou, Vibe-Code Rescue, pentru stabilizarea unui proiect care se strică mereu. Descarcă-le în rădăcina unui proiect, alături de un `PROJECT_BRIEF.md` completat care consemnează ce construiești și cui îi servește, apoi cere asistentului să le citească și să le aplice pe toate patru; ghidul spune explicit că prezența nu înseamnă activare, așa că fișierele trebuie numite în cerere. Ghiduri lizibile explică fiecare dintre ele, inclusiv o parcurgere cu patru verificări înainte de a partaja: colectează mai puține date despre studenți, inspectează o cheie API expusă, potrivește designul unui instrument la sarcina lui de învățare și reproduce și repară un bug înainte să ai încredere în remediere.

Alături de ghiduri stă o bibliotecă de 25 de competențe reutilizabile care acoperă fluxuri de lucru de învățare, scriere, dovezi și dezvoltare de aplicații, fiecare livrată ca Markdown cu un prompt de instalare și un prompt de utilizare, plus schițe conceptuale și ilustrații hero care sugerează aplicații finite, în loc să le furnizeze. Fiecare competență poate fi creată și în interiorul unui proiect, ca competență de agent. Pachetul complet conține cele patru ghiduri prezentate, 29 de fișiere de competențe gata pentru agenți, numărând și ghidurile înseși, fișierele de referință și de proveniență SecureVCC, exemple de pointeri atât pentru AGENTS.md, cât și pentru CLAUDE.md, arta hero și ambele explicatoare vizuale, plus sursa site-ului, cu scripturile de recenzie a resurselor și de reconstrucție. Un manifest SHA-256 este livrat alături de descărcare, iar citirea nu cere cont.

Pagina însoțitoare [exemple EduSynth Hub](https://mguhlin.github.io/funquiz/examples.html) arată rezultatele ca instrumente statice funcționale, nu ca instantanee: un generator de bilete de ieșire care scrie o întrebare la un nivel ales din taxonomia SOLO, un portofoliu de student care este un singur fișier HTML pe GitHub Pages și o bibliotecă de resurse căutabilă pentru dezvoltare profesională, toate rulând pe client, fără autentificare în LMS.

## Pentru cine este

Profesori și [[learning-design|designeri instrucționali]] din [[k-12|K-12]] și [[higher-ed|învățământul superior]] care pot descrie instrumentul pe care îl vor și sunt dispuși să verifice ce a produs asistentul. Se potrivește și unui departament care vrea o singură listă de verificare comună înainte ca cineva să publice un instrument destinat studenților, și instructorilor care predau [[ai-literacy|alfabetizarea în IA]] prin construcție, nu prin critică.

## Note și precauții

Centrul este îndrumare, nu un produs de conformitate: ghidul de educație separă garanțiile de inginerie de revizuirea juridică și de autorizarea școlii, așa că o revizuire de inginerie nu le înlocuiește pe niciuna. Ghidul de securitate cere dovezi din sursă și teste sintetice sigure, în loc să trateze un buton ascuns, o autentificare funcțională sau un raport curat al scannerului drept dovadă că informațiile private sunt protejate. Reconstruirea paginilor HTML publicate cere Python și dependența listată în `requirements.txt`, care este o dependență de build, nu una pentru vizitator. Depozitul este licențiat MIT, în timp ce lucrările de artă terțe și proiectele linkuite își păstrează propriii termeni, documentați în `CREDITS.md`; site-ul creditează rafinarea designului lui unslop, de Damir Sokolovsky, sub CC BY 4.0.
