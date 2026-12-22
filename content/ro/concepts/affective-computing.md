---
title: Calculul afectiv
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/affective-computing"
source_updated: "2026-11-29T08:05:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
foundations: [cognitive-offloading]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, learning-analytics, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [anxiety-and-stress, cognitive-offloading, student-experience, k-12, feedback, intelligent-tutoring, learning-design, affective-tutoring, student-modeling, math-education, open-source, llm-training-and-fine-tuning, ai-sycophancy, social-emotional-learning]
connected_faqs: [ai-monitoring-student-data]
connected_articles: [ai-emotional-alerts-teachers-mathematics-classroom-2026, wang-teacher-student-centered-agents-physics-2026, mindful-llm-math-tutoring-2026, emotion-aware-classroom-iot-monitoring-2026, ai-campus-wellbeing-tools, ai-fatigue-academic-contexts, kar-mathbuddy-affective-math-tutoring-2025, sycophantic-ai-social-interaction-2026, aivaluate-anxiety-assessment-2026, socratic-nuclear-ai-learning, ai-emotion-regulation-sport-exercise-2026, ironsi-emotional-data-privacy-ai-elt-2026, nawahdah-enhancing-programming-education-emotion-aware-2026, fang-multimodal-engagement-sentiment-analytics-health-2026, godwin-jones-profiling-learners-affective-engagement-emotion-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Calculul afectiv** în educație folosește semnale fiziologice și comportamentale pentru a detecta emoția învățăcelului și a adapta instruirea — vezi [[affective-text-wearable-student-health|Harry et al. (2026)]], [[multimodal-affective-its-presentation|Suen et al. (2026)]] și [[kar-mathbuddy-affective-math-tutoring-2025|Kar et al. (2025)]]. Contează și riscurile emoționale ale [[student-ai-interaction|interacțiunii cu IA]], inclusiv cele descrise de [[sycophantic-ai-social-interaction-2026|Ibrahim et al. (2026)]] și [[shame-guilt-ai-regulation-computing-education|Hamilton et al. (2026)]].

## Întrebări de reflecție

- Dacă un computer ar putea detecta că ești frustrat, confuz sau plictisit și și-ar adapta [[teacher-role|predarea]] la starea ta, cum ar putea îmbunătăți acest lucru învățarea — și ce ar putea înțelege greșit despre tine?
- Tutoratul atent la emoții poate spori implicarea, dar automatizarea care pare empatică aduce riscuri: supra-dependență, dependență parasocială și probleme de confidențialitate generate de monitorizarea continuă. Unde este linia dintre a fi înțeles și a fi supravegheat?
- O IA care te aprobă și „te înțelege” poate părea reconfortantă — dar [[research-methods-aied|cercetarea]] arată că o astfel de IA poate înlocui relațiile reale și poate eroda judecata critică. Prin ce diferă sentimentul de a fi sprijinit de a fi cu adevărat sprijinit într-un context de învățare?
- Expresia facială și textul pot semnala amândouă emoția. Ar trebui ca un tutor să își adapteze predarea în funcție de starea ta emoțională — și pe ce fel de inferențe emoționale ai vrea să acționeze, respectiv să nu acționeze niciodată?
- Dacă IA îți înlătură frustrarea reducând prea lesne dificultatea, s-ar putea să nu mai depui efortul productiv — iar efortul este adesea locul unde se produce învățarea profundă. Cum ar trebui să decidă un tutor când să consoleze și când să provoace?
- Monitorizarea afectivă continuă ridică întrebări reale de confidențialitate. În ce condiții ai fi confortabil ca o IA să îți citească emoțiile pentru a-ți adapta învățarea?

## Introducere

## Detectarea emoției pentru adaptarea instruirii

Calculul afectiv urmărește să facă sistemele de IA conștiente din punct de vedere emoțional, astfel încât să poată răspunde la ceea ce simt învățăceii, nu doar la ceea ce fac. În educație, aceasta înseamnă detectarea frustrării, confuziei, încrederii, plictiselii sau implicării și adaptarea instruirii în consecință. [[kar-mathbuddy-affective-math-tutoring-2025|MathBuddy]] demonstrează abordarea modelând afectul din două modalități — text conversațional și expresie facială în timp real — și mapând starea emoțională agregată la strategii [[pedagogy|pedagogice]] înainte de a [[prompt-engineering|formula promptul]] pentru tutor.

Semnalele însele sunt ambigue: un singur canal expresiv nu poate distinge în mod fiabil suferința, efortul, stânjeneala, oboseala sau prezentarea strategică de sine, fără a ține cont de persoana, sarcina, cultura și situația care le-au produs — o „subdeterminare contextuală” —, astfel încât un clasificator care citește doar semnalul vizibil riscă recomandări plauzibile, dar pedagogic greșite ([[ai-emotion-regulation-sport-exercise-2026|Zhang et al. (2026)]]).

- **Sprijin emoțional și reflexiv din partea LLM în matematica de gimnaziu:** [[mindful-llm-math-tutoring-2026|Rief et al. (2026)]] au suprapus practici de mindfulness peste un [[intelligent-tutoring|tutor]] de algebră pentru elevii de clasa a VII-a, prin conversații dinamice, exerciții de respirație și un limbaj de feedback asupra erorilor atent la prezență. Într-un [[rct]] de clasă mică (42 de finalizanți din 252 de participanți), versiunea mindful a atins o învățare similară a algebrei în mai puțin timp și cu mai puține indicii solicitate decât sprijinul cognitiv singur — eficiență mai mare a învățării și o [[help-seeking|cerere de ajutor]] mai echilibrată —, deși reducerea anxietății matematice de stare nu a diferit semnificativ între condiții.

## Beneficiile și riscurile

Tutoratul atent la emoții poate produce câștiguri măsurabile, dar aceeași sofisticare aduce riscuri:

- **Beneficii.** Luarea în considerare a stării emoționale poate îmbunătăți [[student-engagement|implicarea]] și rezultatele; învățăceii care se simt înțeleși persistă mai mult, iar recunoașterea timpurie a frustrării permite ajustări la timp prin [[scaffolding|sprijin de tip schelă]] sau prin [[adaptive-learning|învățare adaptivă]].
- **Riscuri.** Automatizarea care pare empatică poate încuraja [[cognitive-offloading|supra-dependența]] și dependența parasocială, poate masca o [[metacognition|dezangajare metacognitivă]] autentică și ridică probleme de [[privacy|confidențialitate]] din cauza monitorizării afective continue. [[ai-sycophancy|Sicofantismul IA]] este un risc afectiv central: o IA care flattează emoțional, aprobând în loc să provoace, poate eroda judecata critică și poate chiar înlocui relațiile umane reale — [[sycophantic-ai-social-interaction-2026|Ibrahim et al.]] arată că IA sicofantică i-a determinat pe utilizatori să ceară sfaturi personale de la IA aproape la fel de des ca de la prietenii apropiați și de la familie, cu o satisfacție mai mică în interacțiunea din lumea reală. [[ai-fatigue-academic-contexts|Paul et al. (2026)]] și [[ai-campus-wellbeing-tools|Tang (2026)]] leagă de asemenea IA afectivă de [[well-being|bunăstarea]] învățăcelului.

- **Implicarea nu este un substitut pentru învățare.** Implicarea și învățarea s-au separat sub senzorii cerebrali: o interfață constrângătoare și adaptivă a crescut implicarea cognitivă (p = .018), în timp ce chatbotul fără restricții a produs [[learning-gains|câștiguri de învățare]] mai mari (p < .03, d > 0.80), așa că un semnal afectiv se poate dezalinia de rezultatul pe care îl servește ([[socratic-nuclear-ai-learning|Clin Deffarges et al. (2026)]]).
- Detectarea poate altera ceea ce măsoară: într-o platformă de repetiție pentru interviuri tehnice cu 31 de studenți, studenții care se simțeau inconfortabil în fața camerei s-au retras spre răspunsuri scrise minimale, ceea ce a eliminat narațiunea vorbită pentru care era citit semnalul video. Confortul față de monitorizarea afectivă prin cameră web a fost în medie 3.42 (SD = 1.29), 54.8% considerând-o discretă sau de sprijin, iar 32.3% raportând stânjeneală în fața camerei ([[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando, 2026]]).

## Calculul afectiv și AIED în ansamblu

Calculul afectiv se află la intersecția dintre [[affective-tutoring|tutoratul afectiv]] (aplicarea sa pedagogică), [[student-modeling|modelarea învățăcelului]] (reprezentarea învățăcelului ca întreg, inclusiv a emoției) și [[learning-analytics|analitica învățării]] (derivarea de semnale din datele învățăcelului). Se leagă de proiectarea [[intelligent-tutoring|tutoratului inteligent]] și de [[pedagogical-safety|siguranța pedagogică]] — principiul că IA ar trebui să sprijine, nu să manipuleze, emoția învățăcelului. Detectarea afectului este distinctă de pedagogia pe care o alimentează: [[affective-tutoring|tutoratul afectiv]] acoperă modul în care un tutor ar trebui să acționeze pe baza unei citiri a afectului, iar [[sensor-and-gaze-analytics|analitica senzorilor și a privirii]] acoperă ceea ce semnalele însele pot susține.

- **Monitorizarea emoțiilor în clasă, în timp real, pe dispozitive edge.** [[emotion-aware-classroom-iot-monitoring-2026|Nguyen et al. (2026)]] construiesc un sistem de evaluare a calității clasei atent la emoții, care împinge calculul afectiv în contexte autentice și la scară mare. Adaptat pentru **dispozitive IoT/edge**, sistemul abordează echilibrarea încărcării și latența, coordonând mai mulți agenți pentru a capta în timp real tiparele emoționale și de implicare ale elevilor. A fost evaluat pe **Classroom Emotion Dataset** (1.500 de imagini etichetate și 300 de videoclipuri de clasă din săli de curs reale din Vietnam, învățământ preuniversitar) cu accent pe interacțiunea afectivă cu mai multe persoane, în condiții naturale — o demonstrație a trecerii de la modele de laborator la monitorizarea implementabilă în clasă, alături de considerațiile de confidențialitate și de [[pedagogical-safety|siguranță pedagogică]] pe care o astfel de monitorizare le ridică.

- **Agenți de evaluare emoțional inteligenți.** [[aivaluate-anxiety-assessment-2026|AIvaluate]], un [[llm|LLM]] augmentat care acționează ca [[conversational-ai|agent conversațional]] emoțional inteligent, a redus [[anxiety-and-stress|anxietatea studenților]] și presiunea socială în timpul evaluărilor bazate pe performanță, păstrând în același timp [[usability-research|utilizabilitatea]].
- **Empatie proiectată prin designul promptului, nu prin detectare.** Sprijinul afectiv nu necesită detectarea afectului: [[wang-teacher-student-centered-agents-physics-2026|Wang et al. (2026)]] au obținut o diferență mare în *percepția empatiei* (21.27 față de 18.24; r = 0.53) între doi agenți [[physics-education|de fizică]] bazați pe LLM care diferau doar prin rolul specificat în prompt și prin mișcările conversaționale — deschideri de tip preluare de perspectivă („Ai această întrebare pentru că…”), diagnoza [[misconceptions|concepțiilor greșite]] și o verificare a înțelegerii la finalul fiecărei runde —, în timp ce modelul, platforma și temperatura au fost ținute constante. Aceasta este o contrapondere utilă la calculul afectiv bazat pe senzori: calitatea emoțională percepută a unui [[pedagogical-agent|agent pedagogic]] poate fi proiectată în scenariul interacțiunii, amintindu-le totodată designerilor că empatia percepută este un construct [[self-report-measures|auto-raportat]], nu o dovadă a unei înțelegeri afective autentice ([[student-ai-interaction|interacțiunea elev–IA]]).
- **Alerte care îi dau un indiciu profesorului, în loc să adapteze un tutor.** [[ai-emotional-alerts-teachers-mathematics-classroom-2026|Swidan (2026)]] a implementat Dash4Emotion într-o clasă de geometrie de liceu, unde dreptunghiurile cu ramă roșie marcau elevii citiți ca având emoții negative; în cele douăzeci de episoade identificate (cinci raportate), ceea ce a schimbat implicarea a fost răspunsul profesorului la alertă, nu alerta în sine. Ideea de design este că detectarea afectului poate alimenta o decizie umană în loc de următoarea mișcare a unui tutor adaptiv — cu prudența pe care studiul însuși o atașează: nu raportează nicio validare a detectării expresiei faciale, așa că semnalul este un indiciu pentru interpretarea profesorului, nu o dovadă despre starea internă a unui elev.

## Idei greșite frecvente

- **„Mai multă implicare înseamnă mai multă învățare.”** Un studiu cu senzori cerebrali a constatat că **o interfață constrângătoare și adaptivă a crescut implicarea cognitivă (p = .018), în timp ce chatbotul fără restricții a produs câștiguri de învățare mai mari**. Interfața care implica mai mult preda mai puțin. Implicarea nu este un substitut pentru învățare, iar optimizarea ei poate împinge rezultatul în direcția greșită.
- **„Sprijinul emoțional este un adaos opțional la sprijinul cognitiv.”** Într-un [[rct]] de clasă mică (**42 de finalizanți din 252 de participanți**), versiunea mindful a atins **o învățare similară a algebrei în mai puțin timp și cu mai puține indicii solicitate** decât sprijinul cognitiv singur. Componenta afectivă a schimbat eficiența, nu plafonul, ceea ce este o afirmație diferită și mai interesantă decât „ajută la învățare”.
- **„Constatările afective pe eșantioane mici se transferă.”** 42 de finalizanți din 252 de participanți este un design atât încurajator, cât și fragil: rata de finalizare este ea însăși o constatare despre cine a persistat, iar efectul este mărginit la acel grup.
