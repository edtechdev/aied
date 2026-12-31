---
title: Infrastructura instituțională de IA
connected_faqs: [future-directions-aied]
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-10T18:14:36-05:00"
translation_of: "concepts/institutional-ai-infrastructure"
source_updated: "2026-12-09T18:25:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
contributors: [editor]
type: concept
connected_resources: [mindrouter, amplify-genai, canvas-mcp]
technology: [llm, generative-ai, open-source, edtech-platform]
ethics: [privacy]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed, k 12]
discipline: [information technology]
confidence: high
connected_concepts: [open-source, rag, privacy, governance, edtech-platform, llm, digital-divide, assessment, shadow-ai, critiques-of-ai-in-education]
connected_articles: [huijts-suilen-institutional-ai-sovereignty-gateway-2025, rodenbeck-purdue-on-prem-genai-inference-2025, rahaman-soa-on-prem-ai-gateway-2026, sheneman-mindrouter-institutional-ai-sovereignty-2026, guadalupe-academic-chatbot-local-llm-2026, zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026, pardos-borchers-institutional-workflows-oecd-2026, mcnamara-aim-cai-continuous-assessment-2026, on-premises-rag-tutoring-business-education-2026, lata-ferpa-compliant-local-llm-autograder, making-ai-work-for-students-ofs-2026, watson-generative-ai-meaning-mediating-infrastructure-2026, badarneh-obstacles-faculty-ai-jadara-university-2026, asare-strategic-foresight-ai-readiness-2026, yang-multi-level-barriers-generative-adoption-2026, natarajan-faculty-readiness-driven-digital-transformation-2026, sumra-institutional-support-students-interest-mediating-2026, gabia-ranking-challenges-adoption-elementary-education-2026, gorbunova-barriers-artificial-intelligence-adoption-instructors-2026, hadyaoui-scalable-adaptive-assessment-collaborative-elearning-2026, elger-usc-aihub-design-empirical-characterization-2026, browser-sized-agents-slm-webllm-tutor-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> **Infrastructura instituțională de IA** — stratul de calcul, de servire, de rutare și de control pe care o instituție îl operează pentru ca modelele să poată fi folosite în predare, cercetare și administrație sub propriile reguli. Cuprinde GPU-urile și clusterele care găzduiesc ponderile, serverele de inferență care răspund cererilor, [[llm|gateway]]-ul care le măsoară și le rutează, fișele de model și jurnalele de audit care fac aranjamentul inspectabil, pipeline-urile de date care leagă evidențele studenților de modele și personalul care ține totul în funcțiune. Nu este același obiect ca o [[edtech-platform|platformă edtech]] (containerul orientat spre învățăcel) sau ca [[governance|guvernanța]] (politica ce le constrânge pe amândouă).

## Întrebări de reflecție

- Unde rulează de fapt modelul în instituția dumneavoastră și poate cineva să numească persoana care ar putea răspunde la aceasta fără să verifice?
- În care dintre cele șase forme de adoptare de mai jos vă aflați deja și în care credeați că vă aflați?
- Dacă nouăzeci la sută din utilizare ar veni de la zece la sută dintre utilizatori, ar servi mai bine bugetului dumneavoastră o licență pe utilizator sau un gateway cu măsurare, și știți ce formă are utilizarea dumneavoastră?
- Un document de politică spune că cererile nu trebuie să părăsească jurisdicția. Ce anume din stiva dumneavoastră impune aceasta, în loc să ceară oamenilor să și-o amintească?
- Cine răspunde atunci când o recomandare de articulare a cursurilor este greșită și înregistrează infrastructura dumneavoastră suficient pentru a răspunde la aceasta mai târziu?
- Pentru o școală primară, ce se schimbă atunci când modelul este mic și rulează în clădire, în loc să fie la scară de frontieră și la distanță?

## Introducere

Instituțiile au petrecut primii ani ai [[generative-ai|IA generative]] cumpărând acces: o licență de [[conversational-ai|chatbot]] aici, un asistent de scriere dincolo, fiecare cu propriii termeni și propria cale a datelor. Rezultatul este un portofoliu pe care nimeni nu îl poate descrie într-o singură propoziție și un set de întrebări (unde a ajuns acel prompt, cine a aprobat acest model, cât am cheltuit) la care niciun singur birou nu poate răspunde. Argumentul că acest strat mediază sensul, mai degrabă decât să livreze doar instrumente, este dezvoltat în [[critiques-of-ai-in-education|Critici ale IA în educație]].

Tratarea IA ca infrastructură este răspunsul. Înseamnă un strat de servire partajat, un gateway care aplică regulile instituției fiecărei cereri și suficientă telemetrie pentru a vedea costul, încărcarea și defecțiunile. Afirmația din literatură nu este că aceasta este mai ieftină. Ci că face instituția partea care decide, ceea ce este un alt tip de afirmație și una mai greu de testat.

Pe latura predării, stratul instituțional se înregistrează în principal ca obstrucție. În 31 de studii asupra profesorilor de engleză din universități, deficiențele instituționale au produs 68 de referințe codate la frustrarea competenței, față de 51 pentru studenți. Sprijinul instituțional totalizează 23 de referințe la satisfacția competenței și 5 la relaționare; [[educational-policy-ai|politica]] neclară sau lipsă este una dintre cele patru constrângeri pe care revizuirea le numește, alături de formarea care s-a oprit la funcțiile instrumentului și de sprijinul slab între colegi. O instituție care nu a decis este trăită ca o amenințare la adresa competenței, nu ca o permisiune reținută, ceea ce este latura de cost a afirmației că infrastructura face instituția partea care decide. Numărătorile ponderează atenția din literatură, nu profesorii ([[lin-contextual-factors-language-teachers-genai-2026|Lin et al., 2026]]).

Lucrările adunate aici lărgesc de asemenea ce anume contează drept infrastructură. Două privesc inferența pentru chat și predare, una privește biroul registratorului și una privește evidențele de evaluare. Odată ce articularea cursurilor, [[learning-analytics|analitica]] volumului de muncă și acumularea de dovezi depind de embeddings și de apeluri de model, biroul din spate este tot atât de mult parte a stivei precum raftul de GPU-uri. Argumentul este că infrastructura se află oriunde o instituție a delegat în tăcere o decizie unui model.

## Ce alegeți de fapt

Domeniul descrie șase forme, nu două. Ele diferă prin cine deține datele, cine poate schimba modelul și cine absoarbe eșecul.

**Instrumente externe gratuite.** Personalul sau studenții folosesc serviciul unui furnizor fără cost. [[intelligent-tutoring|AI Tutor]] Pro, de la Contact North în Canada, este cazul cel mai clar: gratuit, anonim, fără cont necesar, cu moduri pentru discuție, [[self-assessment|autoverificare]] și construirea de ghiduri de studiu. Playlab se află în aceeași bandă, permițând educatorilor să construiască aplicații ancorate în propriul [[curriculum-design|curriculum]] în timp ce furnizorul găzduiește modelele. Costul nu este zero, ci amânat: fără urmă de audit instituțională, fără control al cotelor și cu termeni care se pot schimba fără notificare. Este un loc defensabil pentru un pilot și un loc slab pentru a te stabili.

**Locuri într-un tenant comercial educațional.** Un district sau o universitate cumpără ChatGPT Edu, Microsoft 365 Copilot, Google Gemini for Education sau un tenant comparabil. Achiziția este rapidă, SSO și o consolă de administrare vin incluse, iar furnizorul deține alegerea modelului și retenția. Instituția câștigă integrarea identității și pierde capacitatea de a ocoli un furnizor.

**O platformă pe care o găzduiți.** [Amplify GenAI](/aied/resources/amplify-genai/) se implementează în propriul cont AWS al instituției, astfel încât documentele și conversațiile rămân în infrastructura pe care instituția o controlează, în timp ce furnizorul livrează aplicația. Pilotul de la Vanderbilt a raportat aproximativ \$3 pe utilizator pe lună pentru 1,300 de utilizatori, jumătate dintre ei sub \$1 în consum de tokenuri. Această formă cumpără control asupra datelor fără a cumpăra GPU-uri.

**Un gateway peste furnizori diverși.** O singură ușă de intrare în fața backend-urilor locale și comerciale, cu cote, SSO, jurnalizare și rutare regională atașate. Fontys a construit-o ca trei straturi; [MindRouter](/aied/resources/mindrouter/) și SPIN implementează variante. Este forma care transformă un document de politică într-o constrângere aplicată și cea care are nevoie de un inginer de platformă, nu de un ofițer de achiziții.

**Propria inferență.** GPU-uri, planificatoare, servere de model și oamenii care le rulează. MindRouter la University of Idaho este cazul de referință; SPIN la Georgia Tech este același pariu făcut în interiorul unui centru HPC. Aceasta este singura formă în care instituția poate răspunde unei citații, unui regulator sau unei schimbări de preț a furnizorului fără a cere permisiune.

**IA în interiorul instrumentelor pe care le rulați deja.** Un tip de întrebare Moodle, un partener IA al unei platforme de discuții, un instrument de feedback pe eseuri. Efortul organizațional este mic și schimbarea sosește curs cu curs, ceea ce este și limita sa: nimic din centru nu învață din ea.

Aceste forme se imbrică. Un gateway poate sta în fața unei platforme găzduite; o platformă găzduită poate apela un model local; un instrument gratuit poate fi pilotul care nu justifică niciuna dintre cele de mai sus. Întrebarea utilă nu este care formă este cea mai bună, ci ce decizie ia în tăcere fiecare formă pentru dumneavoastră.

**Valoarea implicită reală a sectorului este un loc într-un tenant al unui furnizor.** Nu fiecare instituție face alegerea în mod deliberat. [[making-ai-work-for-students-ofs-2026|OfS și Advance HE (2026)]], studiind 127 de instituții, au constatat că majoritatea oferă instrumente prin licențierea existentă Microsoft 365, cel mai frecvent Copilot Chat, apreciat pentru că mediul său închis ține datele instituționale în interiorul anvelopei de conformitate. Personalul din instituțiile fără licențe s-a orientat spre instrumente gratuite mai puternice, uneori cu date ale studenților, iar participanții au semnalat că nivelul gratuit sau ieftin de astăzi devine creșterea de preț nebugetată de mâine.

## Stratul gateway

Trei implementări descriu acum aceeași mișcare arhitecturală cu o consecvență neobișnuită.

[[huijts-suilen-institutional-ai-sovereignty-gateway-2025|Huijts și Suilen]] de la Fontys ICT separă un frontend de tip ChatGPT legat de identitatea instituțională, un nucleu de rutare care aplică bugetele și constrângerile regionale și un strat de furnizori cu modele locale și comerciale. După șase luni și 300 de utilizatori, un plafon lunar de \$500 nu fusese niciodată depășit, iar fiecare sesiune se deschidea cu o fișă de model care numea capabilitățile, regiunea de găzduire, costul și alternativele.

[[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] împinge aceeași idee în planificare. Cererile sunt ponderate după rol ([[administrator|administrator]] 10, cadre didactice 5, personal 2, student 1) prin Weighted Deficit Round Robin, iar selecția backend-ului adaugă scoruri soft pentru latență, încărcare și preferința administratorului. Gateway-ul ține jurnalul de audit și măsoară energia, precum și tokenurile.

[[rahaman-soa-on-prem-ai-gateway-2026|SPIN la Georgia Tech]] face separarea explicită la granița API: LiteLLM și PostgreSQL pe o mașină virtuală doar cu CPU, vLLM și Triton pe noduri GPU în interiorul Slurm, cu gazda, portul și cheia backend-ului rezolvate din baza de date în momentul cererii. Înlocuirea unui model devine o actualizare de bază de date invizibilă pentru clienți.

Diferențele sunt instructive. Fontys guvernează un portofoliu cu mai mulți furnizori, MindRouter guvernează capacitate partajată rară, iar SPIN guvernează inferența pe un planificator de batch conceput pentru a încheia lucrări. Toate trei converg asupra unei singure afirmații: suprafața API este contractul, iar modelul din spatele ei este înlocuibil.

## Servirea este o politică, nu un benchmark

[[rodenbeck-purdue-on-prem-genai-inference-2025|Cele două servicii ale Purdue]] au ajuns la peste 1000 de utilizatori pe 10+ modele [[open-source|open source]] pentru aproximativ \$100,000 în hardware, cu circa 40% activi lunar. Decizia care contează este că echipa a păstrat Ollama în locul vLLM, în ciuda avantajului de debit de 4-5x al vLLM, pentru că susținerea multor modele conta mai mult decât viteza brută pentru o comunitate care vrea să încerce lucruri.

Testul de încărcare al SPIN oferă cealaltă jumătate a tabloului. Față de un motor simulat la 1000 de cereri concurente pe secundă, o mașină virtuală gateway cu 8 vCPU a atins 76% din rata agregată ideală, în timp ce bare metal cu 8 workeri a atins 98%. Nivelul de proxy este ieftin până când nu mai este, iar pragul este măsurabil, nu misterios.

Niciunul dintre rezultate nu se generalizează într-o regulă. Ele stabilesc că debitul, amploarea modelelor și simplitatea operațională se tranzacționează reciproc și că tranzacția ar trebui făcută deliberat, nu moștenită din valorile implicite ale unui furnizor.

## Calculul la margine schimbă argumentul

[[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar și Iqbal]] descriu o alternativă la scară de școală: un desktop recondiționat sau un mini PC cu un GPU de nivel de intrare, găzduind un model între 1B și 13B parametri, la un cost orientativ de câteva sute până la câteva mii de dolari australieni pe server. Cazul lor economic este o școală de 400 de studenți care nu poate absorbi costurile cumulative ale API-urilor cloud în toate sălile de clasă. Onestitatea lor este recunoașterea că nu există nicio comparație cuprinzătoare a costului pe ciclu de viață, astfel încât economisirea este o ipoteză, nu o constatare.

La scară de curs, [[on-premises-rag-tutoring-business-education-2026|CourseChat]] arată aceeași logică sub o altă constrângere: un model de producție de 8B păstrat în locul unor candidați mai mari care au eșuat un prag de latență în sala de clasă. [[guadalupe-academic-chatbot-local-llm-2026|Guadalupe, Topón și Iza]] au atins o țintă mediană de 5 secunde la 3.57 s, dar au ratat-o la p95 cu 6.47 s și au urmărit aproximativ 96% din timpul de la cap la coadă până la generare.

Rularea locală schimbă întrebarea despre confidențialitate din contractuală în fizică și nu o rezolvă. O implementare locală cu jurnalizare completă a prompturilor este tot un sistem de retenție; ceea ce se schimbă este cine poate fi obligat să o predea.

## Biroul din spate este și el infrastructură

[[pardos-borchers-institutional-workflows-oecd-2026|Pardos și Borchers]] susțin că locul cu adevărat important al [[ai-education|IA în educație]] nu este fereastra de chat, ci registratorul, biroul de consiliere și comitetul de curriculum. Exemplele lor sunt embeddings, nu conversații: vectori de curs învățați din istoricele de înscriere, traducere automată între spațiile vectoriale a două instituții și pipeline-uri de etichetare care cartografiază resursele deschise pe un standard.

Numerele sunt precise. Predicția de transfer bazată pe embeddings a validat 65 de articulări existente și este acum pilotată cu 59 de instituții și patru sisteme de [[higher-ed|învățământ superior]]. Orele de credit explicau doar 6% din varianța volumului de muncă perceput, în timp ce caracteristicile activității din LMS explicau 36%. Etichetarea colaborativă cu IA a redus timpul cu aproximativ 50%, dar a redus acuratețea cu 35%.

Constatarea privind adoptarea este cea pe care planificatorii de infrastructură ar trebui să o rețină. Într-un experiment 2×2, ascunderea recomandărilor aberante cu încredere scăzută a crescut acceptarea și productivitatea administratorilor, în timp ce cererea utilizatorilor de a semnala recomandări a scăzut acceptarea, cu excepția cazului în care erau afișate valorile aberante. Un recomandator mai precis poate eșua în continuare din cauza modului în care este prezentat rezultatul, ceea ce face din proiectarea interfeței parte a infrastructurii, nu o tușă finală.

## Evaluarea ca problemă de instalații

[[mcnamara-aim-cai-continuous-assessment-2026|AIM-CAI]] susține că dovezile necesare pentru a interpreta învățarea există deja, dar sunt fragmentate între sisteme care nu se pot citi reciproc. Cadrul său are șase straturi funcționale, trei granițe inferențiale care limitează ce poate susține o instantanee și șapte cerințe de guvernanță, inclusiv auditabilitatea, estimarea incertitudinii și posibilitatea de intervenție umană. Este un cadru, nu o implementare, și autorii o spun.

[[lata-ferpa-compliant-local-llm-autograder|LaTA]] oferă cazul mai restrâns: un model de raționament local care elimină întrebarea [[privacy|FERPA]] privind trimiterea lucrărilor studenților către un furnizor, în loc să o gestioneze. Împreună, ele sugerează că infrastructura de evaluare nu este o funcție a unei platforme de învățare, ci o problemă separată, cu propriul model de date și propriile moduri de eșec. Acesta este nivelul de infrastructură al [[learning-environments-as-systems|mediilor de învățare ca sisteme]]: stratul care decide dacă un instrument la nivel de curs poate fi susținut deloc.

## Cost, latență și problema vizibilității

Tema recurentă în implementări este că costul și latența devin vizibile doar atunci când cineva le instrumentează. Cifra de \$100,000 în hardware a Purdue este un număr de capital cu un cost de personal nedeclarat. Benchmark-ul gateway-ului SPIN delimitează suprasarcina de proxy și nu spune nimic despre latența de la cap la coadă. Contabilitatea energetică a [[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] raportează un consum normal de aproximativ 9.4 kW față de un vârf observat de 14.1 kW și un maxim teoretic de 22.1 kW, iar 872,997,430 de tokenuri într-o fereastră de 17 zile implică economii anuale de \$82,843 până la \$251,806 față de echivalentele comerciale, la tarifele din lucrare.

Platformele găzduite la scară de district raportează același tip de aritmetică: PSD401 AI Studio revendică un cost pe token cu 67 până la 90% mai mic decât alternativele comerciale. Niciunul dintre aceste numere nu este comparabil între instituții fără același numitor. Ceea ce este comparabil este practica de a măsura.

## Suveranitatea are o dimensiune de echitate

Un gateway poate ruta către un model local care tratează prost limba instituției, iar tăcerea rezultată nu este neutră. Argumentul infrastructurii și argumentul [[digital-divide|decalajului digital]] se întâlnesc aici: instituțiile cu clustere și personal câștigă capacitate, iar cele care nu le au absorb ceea ce oferă furnizorul la prețul pe care îl stabilește furnizorul. Nivelurile gratuite sunt cu adevărat utile și cu adevărat fragile, ceea ce face din tratarea lor ca strategie permanentă o decizie despre care instituții sunt servite.

**Infrastructura mediază și sensul.** [[watson-generative-ai-meaning-mediating-infrastructure-2026|Watson, Morgner și Brezovec (2026)]] tratează IA generativă ca infrastructură care mediază sensul, reformatând prompturi, [[rubrics|rubrici]], feedback și genuri în forme plauzibile comunicativ, astfel încât achizițiile și auditul trebuie să întrebe ale cui stiluri comunicative recunoaște un sistem, ce ajutor normalizează și dacă așteptările privind ritmul și finisajul se deplasează mai repede decât sprijinul.

## Implicații pentru practică

Administratorii de nivel superior pot începe prin a numi forma în care se află de fapt fiecare unitate. Cele șase forme diferă prin cine deține datele și cine absoarbe eșecul, iar majoritatea instituțiilor se află în mai multe deodată: un tenant pentru personal, un instrument gratuit într-un departament, o platformă găzduită în altul. Un inventar de o pagină cu ce este în uz, unde ajung datele și cine poate schimba modelul este mai util decât un document de strategie care descrie una dintre ele.

Conducerea IT și a bibliotecii poate face din gateway locul unde politica este aplicată. Fontys, MindRouter și SPIN converg asupra aceluiași contract: o singură suprafață API, cote pe utilizator, integrarea identității, rutare regională și o fișă de model afișată înainte ca cererea să plece. O regulă care trăiește într-un PDF și o regulă care trăiește într-un router sunt obiecte diferite, iar doar a doua rezistă când apare un model nou.

Personalul financiar și de achiziții poate instrumenta costul înainte de a alege un furnizor. Licențierea pe utilizator, platformele găzduite și gateway-urile cu măsurare recompensează forme de utilizare diferite, iar singurul mod de a ști care este mai ieftină este să măsori tokenuri, utilizatori activi și încărcare de vârf. Serviciul Purdue a ajuns la aproximativ 1000 de utilizatori pe hardware de circa \$100,000; un pilot găzduit raportează aproximativ \$3 pe utilizator pe lună. Acele cifre nu sunt comparabile fără același numitor.

Centrele de predare și învățare pot trata piloturile pe niveluri gratuite drept piloturi. Instrumentele gratuite sunt motivul pentru care mulți educatori pot încerca măcar ceva, și vin fără urmă de audit, fără cotă și cu termeni care se pot schimba. Un pilot care reușește ar trebui să treacă spre o formă pe care instituția o poate guverna.

Liderii școlari fără centru de date pot rula totuși un model local. Un desktop recondiționat cu un GPU de nivel de intrare găzduiește un model mic pentru o clădire, iar câștigul de confidențialitate este fizic, nu contractual. Este tot un sistem de retenție, așa că jurnalizarea și accesul rămân decizii de proiectare.

Șefii de departament pot privi dincolo de fereastra de chat. Articularea cursurilor, analitica volumului de muncă, etichetarea și evidențele de evaluare sunt locurile în care instituțiile au delegat deja decizii unui model, iar acele sisteme au nevoie de aceeași guvernanță ca un chatbot, de obicei cu mai puțină examinare.

## Idei greșite frecvente

**„Infrastructura locală este mai ieftină.”** Taxa de licență dispare și apar hardware-ul, energia, răcirea și personalul. Serviciul Purdue a costat aproximativ \$100,000 în hardware înainte ca cineva să fie plătit să îl ruleze, iar personalul este partea care nu se scalează în jos.

**„Un gateway este doar un proxy.”** Un proxy redirecționează. Un gateway decide ce model, ce regiune, ce buget, ce utilizator, ce se jurnalizează și ce i se spune utilizatorului înainte de a apăsa trimitere.

**„Local înseamnă privat.”** Localitatea schimbă cine poate cita datele, nu dacă acestea sunt reținute. Jurnalizarea de audit, stocarea prompturilor și accesul administratorului sunt alegeri de proiectare, iar o implementare locală cu jurnalizare completă este tot o suprafață de supraveghere.

**„Cumpărarea de GPU-uri este strategia.”** Capacitatea fără planificare, cote și sprijin devine o coadă. Cazurile de succes descriu guvernanță și operațiuni cel puțin tot atât de mult precum hardware-ul.

**„Problema IA este chatbotul.”** Cea mai mare parte a valorii instituționale descrise în această literatură se află în articularea cursurilor, analitica volumului de muncă, etichetarea și evidențele de evaluare, unde niciun student nu deschide vreodată o fereastră de chat.
