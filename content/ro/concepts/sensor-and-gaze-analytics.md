---
title: Analitica senzorilor și a privirii
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-05T12:00:00-05:00"
translation_of: "concepts/sensor-and-gaze-analytics"
source_updated: "2026-12-04T11:30:18-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
type: concept
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [student-engagement, self-regulated-learning, embodied-learning]
technology: [affective-computing, learning-analytics, multimodal, student-modeling, machine-learning]
assessment: [assessment-validity, educational-measurement, remote-proctoring, automated-assessment]
methods: [ai-ed-evaluation]
ethics: [privacy, bias-mitigation, neurodiversity, equity-in-ai-education]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [student-modeling, learning-analytics, multimodal, affective-computing, student-engagement, self-regulated-learning, embodied-learning, educational-measurement, automated-assessment, assessment-validity, remote-proctoring, academic-integrity, privacy, bias-mitigation, neurodiversity, equity-in-ai-education, accessibility, machine-learning, cognitive-psychology, intelligent-tutoring]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, nissan-nursing-empathy-computer-vision-2026, gaze-informed-ai-children, e3sense-multimodal-learner-engagement-sensing-2026, engagement-assessment-video, student-attention-estimation-fairness-2026, corbin-ai-glasses-wearable-ai-assessment-2026, eeg-familiarity-automated-assessment-2026, seeing-cognitive-representations-eeg-reconstruction, physiological-signals-exam-outcomes-ml, affective-text-wearable-student-health, tutorloop-sensor-cognitive-feedback-2026, arif-automated-online-proctoring-yolov11-2026, your-brain-on-chatgpt-cognitive-debt-essay-writing, kim-ai-embodied-learning-review-2026, bodonhelyi-mind-wandering-observability-2026, berns-conner-identifying-reading-disabilities-eye-movements-2026, edquen-barboza-application-artificial-intelligence-measure-attention-2026, cohn-multimodal-methods-mmla-review-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Analitica senzorilor și a privirii** — folosirea urmăririi privirii, a electroencefalografiei, a activității electrodermale, a variabilității frecvenței cardiace și a posturii derivate din cameră pentru a infera stări ale învățăcelului precum atenția, implicarea, încărcarea cognitivă și afectul. În [[ai-education|IA în educație]], aceste semnale promit o viziune continuă, nonverbală asupra învățării, pe care quizurile și autoevaluările nu o pot oferi. Ele se află totodată în centrul celei mai dificile probleme de inferență a domeniului: un senzor înregistrează un corp, nu o minte, iar orice afirmație despre ceea ce gândește sau simte un învățăcel este o interpretare suprapusă acelei înregistrări ([[kim-ai-embodied-learning-review-2026|Kim și Han, 2026]]).

## Întrebări de reflecție

- O cameră web poate arăta că ochii dumneavoastră au rămas în interiorul unui player video pe toată durata unei prelegeri. Înseamnă aceasta că erați atent?
- Dacă un tutore ar putea estima încărcarea dumneavoastră cognitivă în timp real, ar trebui să acționeze pe baza acelei estimări fără să vă întrebe mai întâi?
- Privirea unui student poate părăsi ecranul din cauza unui tic, a unei deficiențe vizuale sau a unei norme culturale. Ce înseamnă un indicator de „atenție scăzută” pentru acel student?
- Ar trebui să i se permită unei universități să colecteze date despre creier și inimă pentru îmbunătățirea cursurilor, și ce ar presupune un consimțământ real?
- O cifră de „75% acuratețe a implicării” sună precis. Ce strat al implicării a atins de fapt senzorul și care i-a scăpat?
- Supravegherea examenelor citește acum postura și mișcarea capului. Unde este linia dintre detectarea unei abateri și judecarea unui corp?

## Introducere

Analitica senzorilor și a privirii descrie o familie de metode care transformă măsurători fizice ale unui învățăcel în inferențe educaționale. Măsurătorile includ locul în care se opresc ochii și cât timp, activitatea electrică a scalpului, răspunsurile glandelor sudoripare, variația bătaie cu bătaie a frecvenței cardiace și poziția și mișcarea capului și trunchiului. Inferențele includ atenția, implicarea, încărcarea cognitivă, confuzia, stresul și, în contexte de evaluare, suspiciunea. Accentul cade pe acel strat de măsurare: pentru programul mai larg și afirmațiile sale, vedeți [[affective-computing|calculul afectiv]]; pentru modul în care ar trebui să acționeze un tutore pe baza unei inferențe odată ce o are, vedeți [[affective-tutoring|tutoratul afectiv]].

Atracția este simplă. [[self-report-measures|Autoevaluările]] sunt retrospective și grosiere, iar quizurile eșantionează învățarea în câteva momente. Senzorii rulează continuu și nu cer învățăcelului decât un efort conștient mic. Această combinație a făcut din senzori un element central al [[learning-analytics|analiticii de învățare]] și al [[student-modeling|modelării studentului]] și a produs o literatură vastă în care partea de senzori este impresionantă tehnic, iar interpretarea este subțire.

O [[meta-analysis-systematic-review|revizuire sistematică]] a 23 de studii care îmbină IA cu [[embodied-learning|învățarea întruchipată]] face dezechilibrul concret. Analiza și evaluarea au reprezentat 40.0% din rolurile IA codate, iar recunoașterea și detectarea 22.5%, în timp ce feedbackul și coachingul au luat 15.0%. Rolurile de senzori au alcătuit 62.5% din etichetele de rol, față de 35.0% pentru cele participative ([[kim-ai-embodied-learning-review-2026|Kim și Han, 2026]]). Domeniul este mai bun la a observa învățăceii decât la a schimba ce se întâmplă în continuare.

## Ce măsoară de fapt fiecare semnal

**Privirea și fixarea.** Sistemele de urmărire oculară raportează unde indică ochiul, cât timp zăbovește, când face sacade și cât de larg se dispersează. Sistemele pe ecran precum WebGazer estimează privirea dintr-o cameră web, în timp ce ochelarii urmăresc ochiul direct. TutorLoop transformă privirea în două mărimi: atenția ca procentaj al punctelor de privire din interiorul zonei de conținut și volumul de muncă drept entropia privirii, pe raționamentul că o privire dispersată urmărește încărcarea cognitivă ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Ollie, un asistent informat de privire pentru copii, definește în schimb zone de interes într-o imagine și declanșează narațiunea când copilul privește una dintre ele ([[gaze-informed-ai-children|Wu et al., 2026]]).

**Electroencefalografia.** EEG înregistrează fluctuații de tensiune pe scalp cu rezoluție temporală înaltă. Este singurul semnal din această familie care ajunge direct la activitatea corticală, motiv pentru care atrage cercetarea în evaluare. Sistemele educaționale practice folosesc electrozi uscați și puține canale: E3Sense a luat patru canale EEG uscate la 125 Hz și a analizat două frontale ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). Instalațiile de nivel de cercetare adoptă abordarea opusă: Kosmyna et al. (2025) au folosit EEG cu 32 de canale pentru a compara studenți care scriau cu un [[llm|LLM]], cu un motor de căutare sau fără niciun instrument, și au găsit cea mai slabă conectivitate neuronală în grupul LLM ([[your-brain-on-chatgpt-cognitive-debt-essay-writing|Kosmyna et al., 2025]]). Acel studiu este și cel mai clar avertisment privind dovezile pe un singur canal, deoarece afirmația sa centrală se sprijină pe o sesiune opțională de tip crossover la care au participat doar 18 din 54 de participanți.

**Hiperscanarea fNIRS.** Înregistrarea a doi învățăcei deodată măsoară sincronia intercreier, nu un singur creier: [[ai-exemplar-attribution-creativity-education-2026|Xiaoyong et al. (2026)]] au constatat că [[rubrics|exemplele]] atribuite oamenilor au ridicat sincronia premotorie și unicitatea ideilor, atribuirea la IA le-a scăzut, iar niciun câștig comportamental nu a supraviețuit retragerii.

**Activitatea electrodermală.** EDA măsoară conductanța glandelor sudoripare, un indice al excitației simpatice. Răspunde la stres, efort și intensitate emoțională și nu le poate distinge între ele. Același construct apare în brățări și în electrozi frontali fixați la câțiva centimetri distanță de rama unui urmăritor ocular ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]).

**Frecvența cardiacă și variabilitatea frecvenței cardiace.** Frecvența cardiacă urmărește excitația, iar variabilitatea dintre bătăi indexează recuperarea autonomă. Într-un studiu de un an la care au participat 458 de studenți care purtau inele Oura, limbajul epuizării emoționale a urmărit o eficiență a somnului mai scăzută și o variabilitate a frecvenței cardiace mai mică ([[affective-text-wearable-student-health|Affective Text and Wearable Sensing, 2026]]). Niciuna dintre măsuri nu identifică o cauză.

**Postura și mișcarea derivate din cameră.** Un sistem de supraveghere a examenelor poate extrage șaptesprezece repere corporale pe cadru și poate deriva abaterea posturii, tendința mișcării capului și mișcarea părții superioare a corpului ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). Aceasta măsoară mișcarea. A o numi comportament suspect este un pas separat și nejustificat.

Aceste semnale diferă prin rata de eșantionare, zgomot și povara de instrumentare. E3Sense a aliniat douăsprezece ferestre EEG, șase oculare și trei EDA într-o reprezentare comună de 120 de secunde cu 166 de dimensiuni ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). EduGage a rulat șapte tipuri de dispozitive simultan și a concluzionat că combinațiile ușoare purtau cea mai mare parte a semnalului utilizabil ([[engagement-assessment-video|Leng et al., 2026]]).

## Pentru ce sunt folosite semnalele

**Detectarea implicării în [[video-education|învățarea prin video]].** E3Sense a cerut 30 de studenți universitari să evalueze cinci segmente pe video, producând 450 de evaluări. Un model fuzionat a atins 75.0% acuratețe echilibrată în limita unui nivel, față de o linie de bază de 63.0% a modului, pe participanți ținuți deoparte ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). EduGage a raportat un MAE de 0.81 și 83.75% acuratețe în limita unui nivel, pe 16 participanți și 715 ferestre de sondare ([[engagement-assessment-video|Leng et al., 2026]]). Ambele tratează estimarea ca aproximativă.

**Estimarea atenției în săli de clasă.** Un [[multimodal|transformer multimodal]] a fuzionat imagini faciale cu semnale purtabile pe DIPSER, un set de date naturalist cu 57 de subiecți, și a atins un MAE de 0.283. Avantajul său față de o linie de bază doar vizuală a fost modest, iar autorii concluzionează că trăsăturile faciale au fost principala sursă de informație ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]).

**Încărcarea cognitivă și momentul feedbackului.** TutorLoop a folosit atenția și volumul de muncă derivate din privire pentru a alege între patru [[feedback|tipuri de feedback]] cu un agent de [[reinforcement-learning|învățare prin întărire]]. Pe 187 de participanți, sistemul complet a intervenit mai rar decât liniile de bază și totuși a îmbunătățit atenția și a redus volumul de muncă ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**Supravegherea examenelor și integritatea.** Supravegherea bazată pe postură raportează performanțe aproape de plafon pe propriul set de scenarii etichetat: 99.56% acuratețe și un AUC de 0.9957 ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). IA purtabilă schimbă aceeași problemă din partea cealaltă. Ochelarii inteligenți elimină scăderea privirii și deplasarea posturii pe care se bazează supravegherea, o condiție pe care Corbin și colegii o numesc transparență duală ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin et al., 2026]]).

**Afectul și [[well-being|bunăstarea]].** Semnalele fiziologice colectate în timpul examenelor au prezis categorii de note, random forest atingând o medie de 0.96 pe 30 de replicări ([[physiological-signals-exam-outcomes-ml|Yamazaki și Rimal, 2026]]). Cei mai puternici predictori au fost activitatea electrodermală, mișcarea accelerometrului și temperatura pielii. Aceasta este excitație și mișcare, nu înțelegere.

**Cercetarea evaluării.** EEG a fost testat ca măsură directă a familiarității și a reprezentării mentale. Ambele direcții sunt promițătoare și ambele rămân exploratorii, ceea ce următoarea secțiune abordează.

## Decalajul inferențial

Fiecare utilizare de mai sus depinde de un lanț: un eveniment fiziologic sau comportamental, o caracteristică calculată din el, un model antrenat pe etichete și o afirmație despre o stare mentală. Fiecare verigă are scurgeri.

Eticheta este adesea veriga cea mai slabă. E3Sense a prezis evaluările proprii ale învățăceilor pe segmente, iar 63% dintre acele evaluări se situau la cele două niveluri de implicare. Un model poate obține un scor bun învățând distribuția în locul stării. Când cercetătorii au adăugat definițiile proprii ale învățăceilor despre implicare, acuratețea a crescut de la 64.6% la 71.5%, ceea ce sugerează că etichetele și semnalele măsurau parțial lucruri diferite ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]).

[[assessment-validity|Validarea]] poate umfla modelul. Un benchmark de cincisprezece modele pentru predicția familiarității pe bază de EEG a atins 0.9853 F1 în validare încrucișată stratificată. Group K-Fold independent de încercare, care respectă structura temporală, a coborât vârful la 0.6038 F1 față de un nivel de șansă de 25% ([[eeg-familiarity-automated-assessment-2026|Nanayakkara și Halloluwa, 2026]]). Primul număr descrie scurgerea de informație; al doilea descrie învățarea.

**Umflarea este sistematică, nu greșeala unui singur laborator.** Rerularea a 14 seturi de date sub un singur protocol independent de persoană a coborât acuratețea raportată în domeniu spre nivelul șansei. Pe setul de date EEG din China, un AUC de 87.6% din evaluarea originală dependentă de utilizator a devenit 59.1% odată ce învățăceii de test au fost nevăzuți, și nicio modalitate — EEG, video facial, urmărirea privirii sau semnale fiziologice — nu a depășit șansa cu mult ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi et al., 2027]]). Clasificatorii mai simpli au egalat sau au depășit modelele profunde și federate, ceea ce este aspectul unui semnal subțire. Rătăcirea minții este cazul de test; protocolul este argumentul, pentru că orice afirmație că un senzor citește o stare mentală este o afirmație despre generalizarea la un învățăcel pe care modelul nu l-a văzut niciodată.

Un corelat neural nu este un scor. Imaginile reconstruite din EEG au corelat cu performanța la test la R² = 0.79 pe 55 de observații participant-video. Itemii răspuși corect au arătat de asemenea o similaritate semantică mai mare decât cei incorecți. Și totuși un participant a produs reconstrucții de înaltă calitate și a răspuns incorect, astfel încât calitatea reconstrucției nu poate fi citită ca corectitudine ([[seeing-cognitive-representations-eeg-reconstruction|Su et al., 2026]]).

Atenția nu este învățare. În TutorLoop, atenția a corelat cu învățarea la r = 0.017, în timp ce volumul de muncă a corelat negativ la r = -0.168 ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Un sistem care ar fi maximizat semnalul de atenție ar fi optimizat ceva apropiat de zgomot.

Un semnal poate și inversa constructul. În 37 de [[simulation|simulări]] de nursing înregistrate, un detector de zâmbete a corelat negativ cu [[empathy|empatia]] evaluată de observatori (r = −0.322), în timp ce detectarea contactului fizic a fost de acord cu patru măsuri ale observatorilor la 0.46 până la 0.54; observatorii citeau un zâmbet adresat unui pacient în suferință ca incongruență, iar modelul citea acțiune facială ([[nissan-nursing-empathy-computer-vision-2026|Nissan et al., 2026]]).

Un senzor poate înregistra coprezență acolo unde un studiu pretinde interacțiune: [[hur-computational-analysis-teacher-group-interactions-2026|Hur et al. (2026)]] au constatat că un detector bazat pe postură a atins doar 55% recall, prinzând 11 din 20 de evenimente identificate de codificatorii umani în interacțiunile de grup [[teacher-role|profesor]]–studenți. Profesorul era prezent în interiorul graniței grupului în 49.2% dintre segmentele codate, în timp ce studenții priveau spre profesor doar în 25.4%, iar nicio caracteristică audio nu s-a schimbat în vreuna dintre comparații, astfel încât pipeline-ul a înregistrat coprezență spațială, nu interacțiune susținută.

Un profil fiziologic nu este un diagnostic. Modelele de stres la examen prezic o categorie de notă din excitație și mișcare, iar autorii insistă că rezultatul aparține alături de circumstanțele personale și de contextul de sănătate mintală, nu într-o decizie cu mize mari ([[physiological-signals-exam-outcomes-ml|Yamazaki și Rimal, 2026]]).

În fine, colectarea nu este integrare. Kim și Han au constatat că majoritatea studiilor multimodale au adunat fluxuri în paralel, unul singur a aliniat afectul facial, privirea și detectarea feței ulterior, iar niciunul nu și-a fuzionat intrările în timp real în timp ce un învățăcel folosea sistemul ([[kim-ai-embodied-learning-review-2026|Kim și Han, 2026]]). O pagină de canale sincronizate poate arăta ca un model al învățăcelului atunci când este doar o înregistrare.

## Etică în monitorizarea învățăceilor

**Consimțământul este slăbit de puterea instituțională.** Un student care trebuie să frecventeze cursul sau să susțină un examen nu poate refuza liber o cameră sau un dispozitiv purtabil. Atributele demografice pot nici măcar să nu fie oferite voluntar: etichetele de gen, vârstă și etnie ale DIPSER au fost inferate din imagini de modele de viziune computerizată, în loc să fie furnizate de participanți ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). A infera cine este cineva, pentru a testa dacă un model îl tratează echitabil, este în sine un act de profilare.

**Datele biometrice nu sunt date analitice obișnuite.** EEG, EDA și variabilitatea frecvenței cardiace sunt apropiate de sănătate și, în multe jurisdicții, date din categorii speciale. Ele pot dezvălui somnul, stresul și afecțiuni medicale dincolo de orice nevoie a unui curs. Un sistem informat de privire pentru copii a atras o obiecție privind [[privacy|confidențialitatea]] din partea unui părinte chiar și într-un pilot mic ([[gaze-informed-ai-children|Wu et al., 2026]]).

**Extinderea funcției este calea normală.** Monitorizarea bunăstării devine semnalarea riscurilor, iar semnalarea riscurilor devine dovadă de notare. Corbin și colegii arată versiunea de evaluare a acestei derive: odată ce excluderea fizică eșuează, inspecția se mută de la artefacte la corpuri, iar studenții trebuie să dovedească că ochelarii lor sunt corecțiivi și dispozitivele lor terapeutice ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin et al., 2026]]).

**Eșecurile de echitate se concentrează asupra corpurilor care diferă.** Estimarea atenției pe bază de față depinde de tonul pielii, de ochelari și de iluminare. Atenția bazată pe privire penalizează învățăceii care evită contactul vizual, inclusiv unii studenți autiști și [[neurodiversity|neurodivergenți]]. Supravegherea bazată pe postură semnalează ticuri, comportamente de autostimulare și norme culturale de mișcare. Studiul de supraveghere nu testează dacă postura semnalată corespunde unei abateri sau dacă detectorul tratează echitabil [[inclusive-learning|studenții cu dizabilități]] sau diferențele culturale de privire ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). Reglementarea nu este o soluție aici; este un mod de a spăla eroarea într-o regulă.

**Afirmațiile de echitate au nevoie de dovezi la nivel de subiect.** Un regularizator orientat pe gen a redus decalajul MAE de validare de la 0.02 la 0.005, apoi a crescut atât decalajul, cât și eroarea pe cel mai slab grup, pe subiecți ținuți deoparte ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). Raportarea unei singure împărțiri ca dovadă a echității este un eșec de proiectare cu un cost de [[equity-in-ai-education|echitate]].

**Confidențialitatea poate fi proiectată din start.** TutorLoop a rulat WebGazer pe partea clientului, astfel încât privirea brută nu a părăsit niciodată browserul ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Această alegere arată că o parte a costului este arhitecturală, nu inerentă. Întrebarea mai grea este dacă inferența ar trebui să existe deloc.

## Idei greșite frecvente

**„Urmărirea privirii vă spune unde este atenția.”** Vă spune unde indică ochii. Privirea poate zăbovi pe un diapozitiv în timp ce învățăcelul se gândește la altceva și poate părăsi ecranul din motive fără legătură cu atenția. Măsura de atenție a TutorLoop a corelat cu învățarea la r = 0.017, ceea ce este aproape de nicio relație ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**„Un semnal fiziologic este o citire directă a unei stări mentale.”** EDA indexează excitația simpatică, iar variabilitatea frecvenței cardiace indexează recuperarea autonomă. Niciuna nu distinge stresul de efort sau de entuziasm. Un model care prezice note de examen din EDA, mișcare și temperatura pielii a învățat semnătura de excitație a corpului, nu înțelegerea studentului ([[physiological-signals-exam-outcomes-ml|Yamazaki și Rimal, 2026]]).

**„Acuratețea înaltă de clasificare înseamnă că sistemul detectează starea.”** Acuratețea depinde de etichete, de împărțire și de rata de bază. Predicția familiarității pe EEG a scăzut de la 0.9853 la 0.6038 F1 când validarea a respectat granițele încercărilor ([[eeg-familiarity-automated-assessment-2026|Nanayakkara și Halloluwa, 2026]]). 99.56% al supravegherii descrie un set de scenarii etichetat special construit, nu examene în direct ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]).

**„Implicarea este un singur lucru, deci un singur scor o poate reprezenta.”** Constructul are trei fire, iar un senzor ajunge în principal la primul. E3Sense a constatat că învățăceii o defineau prin indicatori cognitivi, comportamentali și emoționali în proporții diferite, iar acele definiții au schimbat predicția ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). Un singur număr ascunde ce strat a fost măsurat.

**„Dacă modelul este echitabil pe împărțirea de validare, este echitabil în sala de clasă.”** Un regularizator care a egalizat eroarea de validare între grupurile de gen a înrăutățit decalajul pe datele ținute deoparte ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). Echitatea este o proprietate a unei implementări, nu a unui checkpoint.
