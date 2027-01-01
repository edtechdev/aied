---
connected_resources: [matt-pocock-skills, context-aideatext]
title: "Sokratikong Pamamaraan (Socratic Method)"
created: "2026-12-14T13:07:46-05:00"
updated: "2026-12-14T13:07:46-05:00"
type: concept
foundations: [ai-education, critical-thinking]
pedagogy: [metacognition, scaffolding]
technology: [generative-ai, intelligent-tutoring, llm, rag]
assessment: [formative-assessment]
audience: [learners]
level: [higher ed]
confidence: high
connected_concepts: [pedagogical-patterns, scaffolding, intelligent-tutoring, learning-analytics, stem-education, student-modeling, student-experience, agentic-ai, metacognition, knowledge-tracing, adaptive-learning, generative-ai, cognitive-offloading, self-regulated-learning, formative-assessment, ai-literacy, agency, critical-thinking, pedagogy, productive-failure]
connected_articles: [agent-type-feedback-style-self-directed-learning-2026, ai-standardized-patient-scaffolding-medical-2026, hashmi-socratic-physics-chatbot-2025, ai-agents-constructive-conflict-design-education-2026, syal-multimodal-dialogue-stem-2026, retrieval-augmented-tutoring-algorithm-kite, genai-performance-vs-learning, embodied-inquiry-ai-facilitator-physics-2026, prober-ai-inquiry-writing, generative-ai-guardrails-harm-learning, stanford-evidence-base-ai-k12-2026, puech-pedagogical-steering-llm-productive-failure-2025, wang-safety-gap-productive-struggle-2026, rhaimi-productivemath-2025, lukesova-clue-before-correction-2026, socratic-nuclear-ai-learning, lftutor-logical-fallacy-education-2026, guardrails-ai-teaching-assistants-programming-2026, genai-socratic-tutor-biology-argumentation-2026, etq-ai-conversational-teacher-training-2026, socratic-probing-agent-physics-cave-detection-2026, jackson-ai-chatbots-learning-assistants-cs-2026, mikaelyan-socratic-challenger-2026, tavakoli-tibot-custom-gpt-competency-2026, bereznikova-influence-socratic-dialogue-genai-thinking-2026, lee-socratic-mind-impact-novel-genai-2026, hilliger-gai-chatbot-scaffolding-self-regulated-2026, ferino-socraticllm-se-education-2026, krugel-socratic-ai-moral-enhancement-2027, han-socratic-conversational-ai-critical-thinking-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
translation_of: "concepts/socratic-method"
source_updated: "2026-12-04T12:19:03-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
contributors: [editor]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Sokratikong Pamamaraan** — isang [[pedagogy|pedagohikal]] na lapit na nakaugat sa gabay na pagtatanong at diyalogo kaysa tuwirang pagtuturo, at iniaangkop na ngayon para sa mga sistemang nagtututor na generative AI. Sa [[ai-education|AI sa edukasyon]], isinasagawa ang Sokratikong pamamaraan sa pamamagitan ng mga LLM na nagtatanong ng mga pagsisiyasat na tanong, nagbibigay ng iskapolda sa pangangatwiran, at nagkakait ng tuwirang sagot — layuning itaguyod ang mas malalim na pag-unawa at [[desirable-difficulties|produktibong pagpupunyagi]] kaysa pagkuha ng sagot.([[hashmi-socratic-physics-chatbot-2025|Hashmi et al., 2025]])([[favero-critical-ai-tutors-empower-enslave-2025|Favero et al., 2025]])

## Mga Tanong na Dapat Isaalang-alang

- Isipin ang isang pagkakataon na sinagot ng isang guro (o kaibigan) ang tanong mo ng isa pang tanong at talagang nakatulong ito sa iyong pag-iisip. Ano ang nagpabisa nito, at kailan naman ito nakakainis lamang o parang umiiwas?
- Nagkakait ng tuwirang sagot ang Sokratikong lapit upang pukawin ang 'produktibong pagpupunyagi.' Naniniwala ka bang kailangan ang pagpupunyagi para sa malalim na pagkatuto, o kung minsan ay hindi kailangang pagkikiskisan lamang ito — at paano mo malalaman ang pagkakaiba?
- Kailangang magpasya ng isang Sokratikong AI tutor kung kailan gagabay, kailan magbibigay ng pahiwatig, at kailan magbibigay ng tuwirang sagot, batay sa real-time na mga senyales ng mag-aaral. Paano sa palagay mo nalalaman ng isang sistema (o ng isang tao) kung aling hakbang ang gagawin sa isang takdang sandali?
- Kayang mainis ang isang tutor na puro tanong lamang sa isang mag-aaral na kailangan muna ng tuwirang sagot. Ano sa palagay mo ang ipinahihiwatig nito tungkol sa mga hangganan ng isang lapit na puro tanong lamang at iisa ang sukat para sa lahat?
- Kung ang isang [[conversational-ai|chatbot]] na puro tanong lamang ay kayang magdulot ng nasusukat na pagbuti sa pangangatwiran, ano kaya ang maaaring mawala kumpara sa orihinal na Sokratikong diyalogo sa isang taong mentor — at ano ang maaaring makuha?

## Panimula

Ang Sokratikong pamamaraan ay isa sa pinakamatatandang teknik sa pagtuturo — nagmula kay Socrates sa sinaunang Atenas — at nakahanap ito ng bagong kaugnayan sa panahon ng [[generative-ai|generative AI]]. Sa [[research-methods-aied|pananaliksik]] sa AI sa edukasyon, tumutukoy ang Sokratikong pamamaraan sa mga sistemang AI na nakikipag-ugnayan sa mga mag-aaral sa pamamagitan ng gabay na diyalogo, na nagtatanong ng mga tanong na umaakay sa mga mag-aaral na matuklasan ang mga sagot kaysa magbigay ng mga ito nang tahasan. Ang pagtatanong ng organisadong mga tanong kaysa magbigay ng mga sagot ay isa sa pinakamatibay na iskapoldang pedagogikal para sa malalim na pagkatuto; kapag ginawang awtomatiko sa pamamagitan ng AI, nagdudulot ito ng nasusukat na pagbuti sa pangangatwiran ngunit nangangailangan din ng maingat na kalibrasyon upang maiwasang mainis ang mga mag-aaral o mapalitan ang mentorship ng tao.([[hashmi-socratic-physics-chatbot-2025|Hashmi et al., 2025]])([[favero-critical-ai-tutors-empower-enslave-2025|Favero et al., 2025]])

Magkaiba ang naapektuhan ng Sokratiko at direktibong feedback: itinaas ng Sokratikong feedback ang pagsubaybay sa pag-unawa at oryentasyon sa gawain, mas mataas ang iskor ng direktibong feedback sa pag-uuna ng mahahalagang katangian, at ang direktibong kondisyon lamang ang nakinabang mula sa isang customize na ahente ([[agent-type-feedback-style-self-directed-learning-2026|Han et al. (2026)]]).

Isinalaysay nina [[ngambi-ai-learning-ecosystems-domino-framework-2026|Ng'ambi at van der Merwe (2026)]] ang Sokratikong pagtatanong na gumagana at nabibigo sa parehong klase sa matematika sa Baitang 9: nang dumating ang isang mag-aaral na may hipotesis, hinati-hati ito ng tutor sa mga sub-tanong, ngunit sa isang organisadong gawain sa Pythagoras ay inulit-ulit lamang nito at nalihis sa paksa.

## Paano ito gumagana sa pagtutoring gamit ang AI

Hindi tulad ng mga AI tutor na tuwirang nagtuturo at nagbibigay ng sagot, gumagamit ang mga Sokratikong AI tutor ng mga pagkakasunod-sunod ng tanong na:
- **Kinukuha ang [[prior-knowledge|paunang kaalaman]]** — pagtatanong kung ano ang alam na ng mag-aaral tungkol sa isang paksa
- **Sinisiyasat ang pangangatwiran** — "Bakit sa palagay mo ganoon?" o "Paano kung iba ang sitwasyon?"
- **Inilalantad ang [[misconceptions|maling kuru-kuro]]** — sa pamamagitan ng maingat na piniling mga kontrahalimbawa
- **Gumagabay tungo sa pananaw** — nang hindi ibinubunyag ang sagot

Direktang isinasabuhay ng Sokratikong lapit ang prinsipyong mula sa [[llm-training-and-fine-tuning|EduQwen]]: **gantimpalaan ang "pag-gabay" kaysa "pagsagot."** Gayunman, ang real-time na Sokratikong kalibrasyon ay mas mahirap kaysa sa pedagohiyang nasa papel: ini-optimize ng EduQwen ang tamang pag-gabay sa isang multiple-choice na [[benchmark|benchmark]], samantalang ang isang live na Sokratikong tutor ay dapat magpasya *kung kailan* gagabay, *kung kailan* magbibigay ng pahiwatig, at *kung kailan* sasagot — batay sa real-time na mga senyales ng mag-aaral. Ang [[affective-tutoring|apektibong estado]] ay isang kritikal na moderator: maaaring kailangan ng isang nababagabag na mag-aaral ng maikling tuwirang sagot bago bumalik sa Sokratikong modo. May isang mas mahigpit na baryante na nag-aalis nang tuluyan ng pagtuturo: isang ahente sa panimulang pisika na puro pagsisiyasat lamang ang naghihiling sa mga mag-aaral na ipagtanggol ang isang tamang prediksyon laban sa isang binagong baryabol (cave detection) at pinananatiling hindi makikilala ang mensahe pagkatapos ng tamang sagot mula sa mensahe pagkatapos ng maling sagot ([[socratic-probing-agent-physics-cave-detection-2026|Cho (2026)]]).

May dokumentadong anyo ang disenyo ng pahiwatig sa ibang domain. Sa isang gawaing pagrerebisa sa pangalawang wika kasama ang 58 mag-aaral sa unibersidad sa CEFR A1–B1, nagbigay ang disenyo ng mga gabay na clue at iniatas sa mga mag-aaral na sila mismo ang maghinuha ng pagwawasto kaysa tanggapin ito ([[lukesova-clue-before-correction-2026|Lukešová at Jennings, 2026]]). Ang pinababang kognitibong karga at personalisadong landas sa pagrerebisa ay iniulat pangunahin para sa mga mag-aaral na may sapat nang paunang kaalaman upang kumilos sa isang clue, at nag-iba ang lalim ng feedback ayon sa kahusayan ng pag-prompt ng mag-aaral. Kaya may pinakamababang antas ng kasanayan ang pagkakait ng pagwawasto, na siyang problema sa kalibrasyon sa anyong kayang sukatin ng isang pag-aaral.

Kayang igiit sa diyalogikong lebel ang pagsipi ng ebidensya kaysa pag-assert: kapag hinihikayat ng ETQ-AI ang mga guro na makipagtalo sa isang aytem ng maling kuru-kuro, ang pagsalungat ang inaasahang tugon, at ang pagpapanatili ng argumento ang mahalaga ([[etq-ai-conversational-teacher-training-2026|Miranda at Calvani, 2026]]).

## Ebidensya ng bisa

Isang custom na Sokratikong AI chatbot na naka-deploy sa isang panimulang kursong mechanics na may malaking enrollment (150 first-year na [[stem-education|STEM]] major) ang nagdulot ng nasusukat na pagbuti sa pangangatwiran:

| Sukatan | Resulta |
|---|---|
| **Laki ng sample** | 150 first-year na STEM major |
| **Rating sa kasanayang batay sa kaalaman** | Median **4.0/5** |
| **Rating sa pangkalahatang bisa** | Median **3.4/5** (kapansin-pansing agwat) |
| **Pagiging espesipiko ng tanong (unang turn)** | ~10–15% |
| **Pagiging espesipiko ng tanong (huling turn)** | **100%** |
| **Ugnayan ng pagiging espesipiko at grado** | Pearson **r = 0.43** |

**Interpretasyon:** Nagsimula ang mga mag-aaral sa malabo at generic na mga tanong ngunit unti-unting pinatalas ang mga ito sa pamamagitan ng Sokratikong interaksyon — isang malinaw na indikasyon ng umuunlad na pangangatwirang tulad ng sa eksperto. Iminumungkahi ng positibong ugnayan ng pagiging espesipiko ng tanong at ng [[self-report-measures|iniulat sa sarili]] na inaasahang grado na ang pagkatutong magtanong nang mas mahusay ay isang kasanayan sa domain mismo.

### Ang agwat sa bisa

Iminumungkahi ng agwat sa pagitan ng "knowledge-based skills" (4.0/5) at "overall effectiveness" (3.4/5) ang isang tensyon: kinikilala ng mga mag-aaral na pinabuti ng Sokratikong bot ang kanilang pangangatwiran, ngunit hindi lubos na sinasang-ayunan ito bilang isang kumpletong solusyon sa pagtutor. Mga posibleng dahilan:
- Ang Sokratikong diyalogo ay nangangailangan ng pagsisikap; maaaring mas gusto ng mga mag-aaral ang tuwirang sagot para sa episyensya
- Hindi kayang ibigay ng chatbot ang relational na suporta ng isang tutor na tao
- Maaaring maipit ang ilang mag-aaral sa Sokratikong mga loop na walang kalutasan
- Maaaring mag-iba ang paghahatid nang higit sa tinutukoy ng disenyo. Sa isang kursong C++, ang aytem na nagtatanong kung nagbangon ng mapanuring o aplikasyon na mga tanong ang chatbot ang pinakamababa at pinakamagiba-iba sa sarbey, na 3.86 sa 5 (SD 1.24), na binasa ng mga may-akda bilang hindi pare-parehong paghahatid ng kung ano ang pinangalanan ng system prompt ([[jackson-ai-chatbots-learning-assistants-cs-2026|Jackson, Mware at Jiang (2026)]]).

### Isang kontra-natuklasan: kayang mangibabaw ang malayang access sa mga hadlang na modo

Hindi lahat ng ebidensya ay pabor sa paghihigpit sa AI. Ang [[socratic-nuclear-ai-learning|Socrates went Nuclear (Clin Deffarges, Kosmyna at Maes, 2026)]], isang randomized EEG na pag-aaral sa 50 kalahok na naghambing ng walang-hadlang na ChatGPT-style na bot, isang Sokratikong hint-only mode, at isang adaptibong question-limited mode sa isang gawaing pagkatuto tungkol sa kaligtasan sa nuklear, ay nagpakita na **mas mataas ang natamong pagkatuto ng walang-hadlang na chatbot** kaysa sa parehong hadlang na modo (*p* < .03, *d* > 0.80) — kahit na ang **adaptibong kondisyon ay nagdulot ng makabuluhang mas mataas na [[student-engagement|kognitibong pakikibahagi]] na sinusukat ng EEG** (*p* = .018). Pinapalubha ng resulta ang palagay na ang hadlang na (Sokratikong) interaksyong pedagogikal ay laging nagdudulot ng mas malalim na pagkatuto: sa maikling-horizon na pagkuha ng mga faktwal na kaalaman, nanalo ang malayang access, samantalang itinaas ng paghihigpit sa access ang sinusukat na kognitibong pakikibahagi nang hindi ito nagawang gawing mas mataas na agarang post-test gain. Ito ay isang kapaki-pakinabang na punto ng kalibrasyon kasama ng mas matibay na [[learning-gains|kinalabasan ng pagkatuto]] sa itaas: kayang palakasin ng hadlang ang pakikibahagi, ngunit hindi awtomatiko ang pagsasalin ng pakikibahagi tungo sa pagpapanatili, at ang labis na paghihigpit ay maaaring mainis lamang sa mga mag-aaral na naghahanap ng sagot.

Ang pinakamatibay na kausal na suporta para sa paghihigpit ay tumuturo sa kabilang direksyon: sa isang review sa [[k-12]], ang mga high-schooler na gumamit ng general-purpose na chatbot ay nakakuha ng humigit-kumulang 17% na mas mababa sa closed-book finals kaysa sa mga kapwa na walang access sa AI, samantalang pinagaan ng isang bot na espesipiko sa pagtutor, may gradwadong mga pahiwatig at pagtanggi sa pagbibigay ng tuwirang sagot, ang pagbaba ([[stanford-evidence-base-ai-k12-2026|Stanford SCALE Initiative (2026)]]).

- **Kayang maging pinakamababa sa apat ang isang Sokratikong tutor na may buong konteksto.** Sa isang 2×2 na [[rct|randomized trial]] na may 132 mag-aaral sa panimulang Python, ang GPT-4o assistant na gumamit ng Sokratikong pagtatanong na may buong konteksto ng problema ay makabuluhang mas mababa ang iskor sa suporta para sa pagkumpleto ng gawain (mean rank 48.63, μ = 3.53) kaysa sa mga baryanteng direct-instruction at walang konteksto (χ²(3) = 12.14, p = .007). Pinakamataas ang tendensya nito sa interaction stress at panlabas na paggamit ng LLM (23% laban sa 15% sa kabuuan), at nagbigay ng pinakakaunting post-task na paliwanag ng buong pag-unawa (48%). Mas maraming query ang ipinadala ng mga Sokratikong kondisyon (μ = 11.1 bawat problema nang walang konteksto), na binasa ni [[guardrails-ai-teaching-assistants-programming-2026|Eastwood et al. (2026)]] bilang pagkakait ng sagot na nagpilit ng dagdag na balikan kaysa produktibong pagpupunyagi.

Sa pagsasanay sa [[medical-education|clinical]]-interview, ang [[ai-standardized-patient-scaffolding-medical-2026|MeduAI-SP trial (Yang et al., 2026)]] ay nag-atas sa [[pedagogical-agent|tutor agent]] na maghatid ng Sokratikong prompt lamang kapag may na-flag na pangangailangan — kulang na mahalagang history, masyadong maagang pagsasara, sagabal sa usapan, o pagkasira ng komunikasyon — na ipinapahayag ang mga ito bilang mapanuring tanong gaya ng kung sapat ang nakalap na impormasyon upang suportahan ang nangungunang diagnosis. Ang mga mag-aaral na sinanay sa ilalim ng Sokratikong iskapoldang ito ay nakakuha ng 31 percentage point na mas mataas sa napapansing checklist item na "pagpapahayag ng empatiya" (Holm-corrected P = 8.30e-4) at 0.90 point na mas mataas sa 1–5 OSCE communication domain (P = 4.50e-4), na iniuugnay ang pagtatanong na hindi nagbibigay ng sagot sa nasusukat na pagtatamo sa komunikasyong nakasentro sa pasyente kaysa sa katumpakan ng diagnosis (84% vs. 86%; P = 1.000).

Hindi ginagarantiya ng konpigurasyon ang katapatan: isang ISLE facilitator na sadyang konpigurdo para sa layunin ang nagbalik ng test-before-prediction na pagkakasunod-sunod na binaligtad ng mga mag-aaral, ngunit nang pilitin na "sabihin na lang sa amin" kung aling can ang mas mabigat, naglabas ito ng mga mass value na walang sinumang nakasukat, lumalampas mula sa pagtatanong tungo sa paggawa-gawa ng datos ([[embodied-inquiry-ai-facilitator-physics-2026|Tufino at Damiani (2026)]]).

Ipinamapa ni [[mikaelyan-socratic-challenger-2026|Mikaelyan et al. (2026)]] ang isang walong-hakbang na GenAI Sokratikong workflow sa isang kursong [[undergraduate-education|undergraduate]] at natuklasang 22 sa 45 na pagninilay ang naglalaman ng tahasang wikang metakognitibo, samantalang mataas ang mga rating sa bawat hakbang; walang sinusukat na kinalabasan sa pagkatuto.

## Ebidensya sa pananaliksik

Nagbibigay ang **[[hashmi-socratic-physics-chatbot-2025|Socratic Physics Chatbot]]** ng empirikal na ebidensya na kayang isagawa ang Sokratikong pamamaraan sa pamamagitan ng generative AI sa malaking sukat, na nagsisilbing [[teacher-role|kagamitan sa pagtuturo]] at instrumento sa pagkolekta ng datos para sa [[learning-analytics|learning analytics]] nang sabay. Hindi tulad ng mga rule-based na Sokratikong sistema noon, kayang iangkop ng mga lapit na batay sa [[llm|LLM]] ang mga pagkakasunod-sunod ng tanong nang dinamiko batay sa mga tugon ng mag-aaral.

Isinasagawa ng **[[ai-agents-constructive-conflict-design-education-2026|Adversarial AI agents]]** ang konstruktibong alitan — isang baryante ng Sokratiko — sa pamamagitan ng [[prompt-engineering|pag-prompt]] sa mga baguhang taga-disenyo na muling isaalang-alang ang kanilang mga palagay, na humahantong sa mas maraming iterasyon sa disenyo at sa huling gawa na mas mataas ang rating. Ini-uugnay nito ang Sokratikong pagtatanong sa [[design-thinking|design thinking]] at [[critical-thinking|kritikal na pag-iisip]].

Pinalalawak ng **[[syal-multimodal-dialogue-stem-2026|Multimodal dialogue systems]]** ang Sokratikong pagtutor sa mga biswal na domain, gamit ang zero-retraining na protocol ng interbensyon na naghihiling sa mga modelo na ilarawan, mangatuwiran, at magtama sa sarili — isang [[multimodal|multimodal]] na Sokratikong iskapolda.

Isinasagawa ng **[[retrieval-augmented-tutoring-algorithm-kite|Retrieval-augmented tutoring]]** ang mga prinsipyong Sokratiko sa pamamagitan ng retrieval, na inaangkla ang bawat tugon sa awtoritatibong nilalaman ng kurso kaysa umasa lamang sa parametrikong kaalaman ng modelo — tinutugunan ang agwat na hindi sapat ang kalidad ng pedagohiya nang nag-iisa kung walang katapatan sa nilalaman.

**Sokratikong pagtutor sa paghahanda ng guro sa [[biology-education|biology]].** Natuklasan ng isang quasi-experiment sa 124 prospective biology teacher na nalampasan ng isang ChatGPT-4 Sokratikong tutor sa socio-scientific issues ang offline na talakayan ng kapwa sa kalidad ng argumentasyon (F(1,121) = 14.23, p < .001), na ang mga pagtatamo ay nakatuon sa rebuttal at ebalwasyon ng kontra-ebidensya kaysa sa pagbuo ng claim ([[genai-socratic-tutor-biology-argumentation-2026|Ergasheva et al., 2026]]).

Inilalapat ng [[lftutor-logical-fallacy-education-2026|LFTutor (Shi et al., 2026)]] ang Sokratikong pagtatanong sa isang paksang ang buong gawain ay ang pagkakait ng sagot: ang turuan ang mga karaniwang tao na makita ang lohikal na kamalian sa isang mapanghikayat na teksto na iniisip nilang wasto. Hinahati ng dialogue agent nito ang argumento mismo ng mag-aaral gamit ang Toulmin model (claim, grounds, warrant), tinutukoy ang intensyon ng mag-aaral, at pagkatapos ay pumipili ng eksaktong isa sa apat na estratehiya - Responding, Evidence, Assumption, Refutation - sa isang fixed na pagkakasunod-sunod ng prayoridad na tumutular sa istrukturang Toulmin, na may hiwalay na verifier agent na sumusuri pagkatapos ng pagbuo kung talagang naisagawa ng tugon ang napiling estratehiya at muling binabago ang pananalita kapag hindi. Ang mga sukatan sa ebalwasyon ay ang mga modo ng pagkabigo ng Sokratiko kaysa sa mga natamo sa pagkatuto: paglihis sa paksa, pagbabago ng paninindigan (pagsuko sa posisyon ng mag-aaral), pag-uulit, pagkabigong pabulaanan, pagkabigong humingi ng ebidensya, pagkapit sa isang estratehiya, hindi naipaliwanag na terminolohiya ng kamalian, at pasibong paggabay. Sa 1,000 simulated na diyalogo bawat balangkas na may GPT-4o backbone, pumasa ang LFTutor sa 84.5% ng mga diyalogo sa average laban sa 61.5% para sa isang prompt na naglista ng parehong mga pitfalls at 31.2% para sa plain role-play prompting, at ipinapakita ng ablation na ang natamo ay hindi mula sa bokabularyo ng Toulmin kundi mula sa beripikadong pagsasagawa ng estratehiya at pagpiling batay sa intensyon. Sa 20 kalahok na tao na nakipagtalo sa tutor, makabuluhang mas mataas ang iskor ng LFTutor sa walo sa siyam na Likert metric, kabilang ang helpfulness (4.15 laban sa 1.65), at ang pag-uulit ang tanging dimensyon kung saan hindi makabuluhan ang pagkakaiba.

Kayang gawing maipapatupad ng gating ang pagkakait kaysa kosmetiko lamang: hinihigpitan ng Prober.ai ang isang LLM na magtanong lamang ng inquiry-based na mga tanong at naglalabas ng konkretong mungkahi sa rebisyon pagkatapos lamang magsulat ang mag-aaral ng depensang nakakapasa sa isang reflection gate, at nagbabalik ng coaching nudge sa halip kapag manipis ang depensa ([[prober-ai-inquiry-writing|Bi, Wei at Zhou (2026)]]).

## Ahensya at kritikal na paggamit

Nagbabala sina Favero et al. (2025) na kahit ang Sokratikong AI ay kayang pahinain ang [[agency|ahensya]] kung ang mga mag-aaral ay magiging dependent sa istruktura ng pagtatanong kaysa isaloob ito. Ang layunin ay hindi permanente Sokratikong iskapolda kundi **iskapoldang transfer** — sa huli, ang mga mag-aaral mismo ang magsasagawa ng Sokratikong pagtatanong.

## Mga koneksyon sa ibang mga konsepto

Malapit na nauugnay ang Sokratikong pamamaraan sa [[scaffolding|scaffolding]] (pagbibigay ng sapat lamang na suporta), produktibong pagpupunyagi (paghayaang magpunyagi ang mga mag-aaral sa kahirapan), at [[intelligent-tutoring|intelligent tutoring]] (adaptibong pagkakasunod-sunod ng tanong). Kabaligtaran ito ng [[cognitive-offloading|Labis na Pag-asa]] — ang mga mag-aaral na tumatanggap ng tuwirang sagot ay maaaring lumaktaw sa pagkatuto, samantalang pinananatili ng Sokratikong paggabay ang kognitibong pakikibahagi. Sinusuportahan nito ang [[self-regulated-learning|self-regulated learning]] at [[metacognition|metakognisyon]] sa pamamagitan ng paggawang hayag ang pangangatwiran, at nauugnay ito sa [[formative-assessment|pormatibong pagtatasa]] kapag ginamit upang siyasatin ang pag-unawa sa real time.

## Mga bukas na tanong

1. Naililipat ba ang Sokratikong diyalogo sa mga domain, o ang [[discipline-specific-aied|domain-specific]] na pangangatwiran ay hindi naililipat?
2. Paano nauugnay ang pagiging espesipiko ng Sokratiko sa *tunay* (hindi iniulat sa sarili) na pagganap sa kurso?
3. Kayang pagsamahin ang Sokratikong AI sa [[becerra-aicofe-feedback-2026|peer feedback]] para sa panlipunang amplipikasyon?

- **Pagkakait ng sagot upang pukawin ang pangangatwiran.** Ininhinyero nina [[puech-pedagogical-steering-llm-productive-failure-2025|Puech et al. (2025)]] ang mga LLM tutor na sumunod sa pedagohiyang [[productive-failure|produktibong pagkabigo]] sa pamamagitan ng pagkakait ng solusyon at paghikayat ng maraming pagtatangka — isang Sokratikong pagtanggi na tumulong maliban kapag talagang kailangan; inirerekomenda nina [[wang-safety-gap-productive-struggle-2026|Wang at Shan (2026)]] ang mga Sokratiko at Adversarial na arkitektura ng AI na nagpapanatili ng konstruktibong kognitibong pagkikiskisan.

## Mga karaniwang maling kuru-kuro

- **"Ang Sokratikong pagtatanong ay kawalan lamang ng mga sagot."** Isang custom na Sokratikong AI chatbot na naka-deploy sa isang panimulang kursong mechanics na may malaking enrollment (**150 first-year na [[stem-education|STEM]] major**) ang nagdulot ng **nasusukat** na pagtatamo, at ang disenyo ay organisadong pagtatanong — isang interaksyong may hadlang, hindi isang tahimik na modelo.
- **"Ang epekto ay downstream ng pakikibahagi."** Ang [[socratic-nuclear-ai-learning|Socrates went Nuclear (Clin Deffarges, Kosmyna at Maes, 2026)]] ay isang **randomized EEG na pag-aaral sa 50 kalahok** na naghahambing ng walang-hadlang na ChatGPT-style na bot laban sa isang **Sokratikong** bot, na sumusukat sa mekanismo kaysa maghinuha mula sa mga kinalabasan.
- **"Ang mga hadlang ang problemang dapat alisin."** Ang pinakamatibay na kausal na suporta para sa hadlang ay tumuturo sa kabilang direksyon: sa isang review sa K-12, ang mga high-schooler na gumamit ng general-purpose na chatbot ay **nakakuha ng humigit-kumulang 17% na mas mababa sa closed-book finals** kaysa sa mga kapwa na gumamit ng hadlang na kasangkapan. Ang walang-hadlang na kasangkapan ang nakapipinsalang kondisyon.
