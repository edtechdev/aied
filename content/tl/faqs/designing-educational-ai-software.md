---
title: "Ano ang mga Pinakamahusay na Kasanayan at Tip sa Pagdidisenyo ng Epektibong Software ng AI para sa Edukasyon?"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: faq
connected_faqs: [developing-ai-tutor, designing-ai-into-learning, making-ai-better-at-supporting-learning]
connected_podcasts: [friction-is-your-friend]
weight: 64
audience: [educational technology developers, software developers, instructional designers]
foundations: [learning-design]
ethics: [accessibility, equity-in-ai-education, pedagogical-safety]
technology: [edtech-platform]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "faqs/designing-educational-ai-software"
source_updated: "2026-11-20T07:39:42-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

May gumaganang prototype ng tutor ang team mo at may demo sa isang distrito sa loob ng tatlong linggo. O kaya ay hiniling ng katuwang na paaralan na lagyan mo ng chat interface ang course reader nito, at may nagsasabing dalawang linggong trabaho lang iyon. O kaya ay ibinalik ng isang reviewer ng procurement ang seksyon ng kaligtasan na may isang linya: ano ba talaga ang sinubukan mo?

Ang sagot ay mas makitid kaysa inaakala ng karamihan sa mga spec ng produkto. Gumagana ang AI sa edukasyon bilang isang may hangganang dalubhasa sa ilalim ng pangangasiwa ng tao: nakapaloob ang kakayahan sa isang tinukoy na domain, nakaugat sa nilalamang inaprubahan ng instruktor at hindi sa memorya ng modelo, kapwa dinisenyo kasama ang mga guro at mag-aaral na gumagamit nito, at sinusuri sa matagalang interaksyong maraming turn. Ang huling sugnay na iyon ang madalas laktawan ng mga team. Lumabas ang pinsalang pedagohikal sa bawat modelong sinubukan sa benchmark sa ibaba, at tumaas ang rate ng pagkabigo mula 17.7% sa interaksyong isang turn tungo sa 77.8% sa pag-uusap na maraming turn.

## Ang maikling bersyon

**1.** Isulat kung ano ang pinapasya ng sistema at kung ano ang pinapasya ng guro. Ang hangganang iyon ang nagiging arkitektura.

**2.** Suriin ang interaksyong maraming turn at may kamalayan sa disiplina laban sa totoong [[curriculum-design|kurikulum]], at hindi ang mga nag-iisang prompt laban sa pangkalahatang [[rubrics|rubric]] ng kaligtasan.

**3.** Iugat ang mga tugon sa aprubadong nilalaman, at panatilihing hiwalay ang bahaging nagbeberipika mula sa bahaging nakikipag-usap.

**4.** Ituring ang bawat isinumite ng mag-aaral bilang input na hindi pinagkakatiwalaan, kasama na kapag iginagrado ito ng sistema.

**5.** Buuin ang attempt gate, ang daan para sa eskalasyon at ang teacher override bago ang pilot.

**6.** Ilagay sa spec at hindi sa backlog ang accessibility at ang disaggregated na pagsubok ng equity.

## Magpasya kung ano ang pinapayagang maging ng sistema

Itinutuwid ng [[reichert-human-centered-llm-chatbot-design-teachers-2026|pag-aaral sa participatory design nina Reichert at mga kasama]] kasama ang anim na guro sa sekondarya ang palagay na dapat maging autonomous agent ang AI sa edukasyon. Nang hilingin sa kanilang mag-prototype ng [[conversational-ai|chatbot]] sa silid-aralan sa papel, inilarawan ng bawat guro ang isang may hangganang dalubhasa sa dalawang dimensyon. Pinanatili ng mga hangganan ng awtoridad ang mga guro sa kontrol, dahil hindi maaaring ipaubaya ang responsibilidad sa pagkatuto at kaligtasan ng mag-aaral. Sinasalamin ng mga hangganan ng kadalubhasaan ang kakulangan ng kaalaman ng AI sa konteksto ng bawat mag-aaral, sa dinamika ng silid-aralan at sa mga pamantayan ng institusyon.

Ang arkitekturang nabalangkas nila ay may apat na bahagi (content scoping, presentasyon ng nilalaman, pag-angkop sa mag-aaral, pangangasiwa ng [[teacher-role|guro]]) sa tatlong protektibong layer: mga hangganan ng domain na naglilimita sa saklaw, content filtering na nagpapahintulot ng ligtas na [[personalized-learning|personalaysasyon]], at teacher override para sa malabong kaso. Pili ang pagpapasa. Kapag inilapat sa siyam na evento ng instruksyon ni Gagné, tinanggap ng mga guro ang AI sa paglalahad ng nilalaman, pagbibigay ng mga problema sa pagsasanay at pag-aalok ng [[formative-assessment|formative]] na [[feedback|feedback]], at tinanggihan ito sa pagtatakda ng mga layunin o pagsasagawa ng [[summative-assessment|summative]] na [[assessment|pagtatasa]].

May dalawang default na dapat nasa parehong spec: iayon ang sistema sa malinaw na mga layunin ng pagkatuto, at iayos ito tungo sa magiliw ngunit tamang mga tugon sa halip na pagsang-ayon sa sinumang nagta-type. Ang tutor na nagsisipsip sa isang maling sagot ay nagturo sa mag-aaral na tama ang sagot na iyon.

May isang detalyeng mura ngayon at magastos mamaya: mas gusto ng mga gurong ito ang transparency sa pag-uugali, nakikitang limitasyon at mga palatandaan ng kawalan ng katiyakan kaysa sa mga paliwanag ng pangangatwiran ng modelo. Hiniling ng lahat ng anim ang kumpletong pag-log ng pag-uusap, real-time na alerto at kakayahang mag-override, na binabalangkas bilang propesyonal na responsibilidad at hindi bilang kawalan ng tiwala. Idisenyo iyon sa unang sprint, dahil ang paglalagay ng logging pagkatapos sa isang tutor na itinayo upang magmukhang di-nakikita ay isang muling pagsulat.

## Subukan ito sa pag-uusap, hindi sa isang turn

Pinapatunayan ng sintesis na [[pedagogical-safety|Pedagogical Safety]] na hindi sapat para sa edukasyon ang karaniwang pagsubok ng kaligtasan. Kayang iwasan ng isang sistema ang lason na nilalaman at makapinsala pa rin sa pamamagitan ng labis na pagbubunyag ng mga sagot, pagpapalakas ng mga [[misconceptions|maling kuru-kuro]], pagpigil sa pagninilay, paghikayat ng pag-asa sa kasangkapan, o paglihis mula sa mga layunin ng instruksyon.

Binibigyan iyon ng numero ng [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] [[benchmark|benchmark]]. Sa bawat modelong sinubukan, mula sa 3.8B open-weight na modelo hanggang GPT-5-mini, pangkalahatan ang pinsalang [[pedagogy|pedagohikal]], hindi mapagkakatiwalaang napabuti ng scale ang kaligtasan, at tumindi ang rate ng pagkabigo mula 17.7% sa interaksyong isang turn tungo sa 77.8% sa pag-uusap na maraming turn. Nagkaiba-iba ang mga pattern ng paglabag ayon sa paksa. Sinasaklaw ng taxonomy nitong may 11 dimensyon at 48 sub-risk ang mga kategoryang cognitive, epistemic, [[metacognition|metacognitive]], [[motivation|motivational]]-affective, developmental at equity, at instructional-alignment, at gumagana ito bilang checklist sa disenyo gayundin bilang test suite.

Basahin ang bilang ng pagtindi bilang pahayag tungkol sa iyong plano sa pagsubok. Ang tutor na pumasa sa isang libong isang-turn na probe ay maaaring mabigo sa apat sa limang pag-uusap kapag sumagot pabalik ang mag-aaral o nagtanong sa ikatlong pagkakataon. Buuin ang multi-turn na harness bago ang demo.

## Iugat ang nilalaman at ihiwalay ang verifier

Desisyon sa arkitektura ang grounding. Ang [[eduguard-safe-rag-llm-tutor|EduGuard]], isang ligtas na [[rag|retrieval-augmented]] na tutor para sa [[cs-education|panimulang programming]], ay nagpapares ng retrieval sa kursong inaprubahan ng instruktor at isang hiwalay sa arkitektura na verifier ng mga pahayag, malinaw na kontrol sa [[cognitive-offloading|labis na pag-asa]], at isang benchmark na 600 query na isinulat ng instruktor na sumasaklaw sa mga maling kuru-kuro, debugging, code-mixed na query at adversarial na prompt na direktang humihingi ng sagot. Nahigitan nito ang mga baseline na GPT-4o-mini at Llama na [[socratic-method|Socratic]] tutor.

Ang naipapasa na bahagi ay ang paghihiwalay: ang mga bahaging nagbeberipika ay hindi nakikipag-usap, at kasama sa benchmark ang mga prompt na isinulat upang kunin ang sagot at hindi upang suriin ang kagandahang-loob. Sinasaklaw ng [[hallucination-risk|panganib ng hallucination]] ang failure mode na nilalayong bakuran ng aprubadong retrieval.

## Ituring ang gawa ng mag-aaral bilang input na hindi pinagkakatiwalaan

Ang threat model na iniiwan ng karamihan sa payo sa disenyo ay nasa loob mismo ng artifact na sinusuri. Sinubukan ng [[humble-prompt-injection-ai-grading-red-team-2026|adversarial red-team na pagsusuri ni Humble (2026)]] kung kayang manipulahin ng mga mag-aaral ang isang grader na nakabatay sa [[llm|LLM]] sa pamamagitan ng prompt injection sa kanilang isinumite, at nagtagumpay ang manipulasyon: ang mga injection na nag-uutos, nagbabalangkas muli o nag-role-play sa grader ay nagbabago ng score nang hindi binabago ang gawa.

Ilagay ang rubric at mga tagubilin sa labas ng context window na kontrolado ng mag-aaral, alisin o markahan ang nilalamang parang tagubilin, huwag kailanman hayaang magtakda ang isinumite ng sarili nitong pamantayan, at panatilihin ang desisyon ng tao sa anumang mahalagang grado. Ang grader na nagbabasa ng tagubilin mula sa tekstong hinahatulan nito ay nag-abot ng rubric sa kandidato.

## Scaffold ang gawain sa halip na kumpletuhin ito

Ang sistemang sumasagot ay nagtatapos sa pag-iisip na binili ito upang suportahan. May dalawang bahagi na dapat nasa ticket: isang attempt gate, upang walang output na lumitaw bago may itaya ang mag-aaral, at isang [[human-in-the-loop-ai|daan para sa eskalasyon sa tao]] na may pinangalanang patutunguhan, na para sa isang produktong pang-silid-aralan ay nangangahulugang ang guro, sa anyong kayang gamitin ng guro. Ang [[scaffolding]] at ang [[socratic-method|Socratic]] na pattern ay ang mga bersyon sa produkto ng ginagawa ng lesson plan sa kamay; sinasaklaw ng [[developing-ai-tutor]] ang diyagnosis, hagdan ng hint at feedback nang detalyado.

## Ilagay ang accessibility at equity sa spec

Konkreto ang mga pangangailangan sa accessibility para sa isang sprint: pagpapatakbo gamit ang keyboard, pagiging compatible sa screen reader, mga caption at transcript, angkop na contrast, magagamit na text alternative, at pagiging compatible sa mga assistive na [[ai-technologies|teknolohiya]]. Kailangan pa rin ng pagsusuri ng kalidad ang mga tampok na accessibility na ginawa ng AI. Tingnan ang [[accessibility|accessibility]].

Dapat suriin ng pagsubok ng equity ang buong pipeline at ihiwalay ang pag-uugali ayon sa wika, kapansanan, kultura at iba pang kaugnay na katangian ng mag-aaral sa halip na umasa sa pinagsamang accuracy. Ang sistemang mataas ang score sa average at mababa para sa isang grupo ay nagpadala ng pagkabigo sa grupong iyon. Tingnan ang [[bias-mitigation|pagbawas ng bias]] at [[equity-in-ai-education|Equity]].

## Idisenyo kasama ang mga taong gagamit nito

Inilapat nina [[ko-hughes-vsd-student-centered-its-2026|Ko at Hughes]] ang value-sensitive design sa isang [[intelligent-tutoring|intelligent tutoring system]] kasama ang mga mag-aaral at instruktor ng community college, isang grupong dating iniiwan sa labas ng disenyo ng mga learning platform. Natuklasan nila ang mga tensyon sa pagpapahalaga na dapat pangasiwaan sa halip na lutasin: transparency laban sa interpretability, [[privacy|privacy]] laban sa instruksyonal na pananaw, at [[agency|pagkukusa ng mag-aaral]] laban sa [[scaffolding|scaffold]] na pinapatnubayan ng sistema. Mas gusto ng mga mag-aaral ang kolaboratibo at makataong paliwanag kaysa sa hilaw na transparency ng modelo, at naka-encode sa prototype ang 16 na tampok na naaayon sa pagpapahalaga sa [[explainable-ai|explainable AI]], human-in-the-loop at mga kontrol sa privacy.

Dinadagdagan ng [[wang-teacher-ai-co-design-review-2026|pagsusuri nina Wang, Liu at Islam]] sa 28 empirikal na pag-aaral ang bokabularyo para sa pagpili ng mga kasangkapan. Pangunahing ginagamit ang [[generative-ai|generative AI]] sa pagpaplano ng aralin, paggawa ng prompt at malikhaing ideasyon, kung saan mas madalas na kumikilos ang AI bilang katulong o tagagawa ng nilalaman kaysa bilang co-designer, at may apat na affordance, ang kahusayan, pagiging tumutugon, [[creativity|pagkamalikhain]] at [[equity-in-ai-education|equity]], na magagamit ng mga guro upang hatulan kung aling kasangkapan ang bagay sa aling problema sa disenyo.

Tinatrato ng parehong pag-aaral ang disenyo bilang [[human-in-the-loop-ai|human-in-the-loop]] na [[human-ai-collaboration|kolaborasyon]] at bilang [[usability-research|pananaliksik sa usability]] sa halip na outreach. Natuklasan ng pareho na naglabas ang mga stakeholder ng mga pangangailangang hindi makukuha ng anumang accuracy benchmark, at iyon ang praktikal na argumento para bayaran ang mga sesyon: ang mga pangangailangang kung hindi ay makikilala mo sa pilot.

## Ano ang nagkakamali sa mga team ng disenyo

Ang kaligtasan ay content moderation. Madalas dumarating ang pinsala sa isang produktong pang-edukasyon bilang isang matulunging sagot sa maling sandali. Natuklasan ng SafeTutors ang pinsalang pedagohikal sa bawat modelong sinubukan at pagkabigong tumaas sa 77.8% sa loob ng isang pag-uusap, at hindi iyon kategoryang itinayo ang mga content filter upang makita.

Ang mas malaking modelo ang mag-aayos ng pedagohiya. Hindi mapagkakatiwalaang napabuti ng scale ang kaligtasan sa saklaw mula sa 3.8B open-weight na modelo hanggang GPT-5-mini.

Ang mahusay na retrieval index ay nangangahulugang naasikaso na ang nilalaman. Ipinapares ng EduGuard ang retrieval sa isang hiwalay na verifier at sinusubukan ang adversarial na prompt na direktang humihingi ng sagot, dahil ang nakaugat na retrieval ay may natitira pa ring daan tungo sa labis na pagbubunyag.

Ang guro ang fallback. Hiniling ng lahat ng anim na guro sa pag-aaral ng disenyo ang logging, alerto at override bilang kondisyon ng propesyonal na responsibilidad. Ang support ticket ay hindi override.

Ang kasiyahan ay kapalit ng pagbagay. Sa survey ng 405 mag-aaral sa graduate school ng disenyo ([[chu-design-students-ai-agent-tam-ttf-2026|Chu & Liu (2026)]]), ang task–technology fit ay may sariling daan tungo sa saloobin (β = 0.224) sa tabi ng [[technology-acceptance-model|perceived usefulness]], at hinihimok ng mga katangian ng gawain ang fit nang higit kaysa sa mga katangian ng kasangkapan (β = 0.322 laban sa 0.266). Pinataas ng perceived enjoyment ang kadalian ng paggamit at wala itong ginawa para sa usefulness (β = −0.033, p = 0.483). Sulit itayong ang kasiyahan, ngunit hindi ito kapalit ng pagtutugma ng mga function sa mga hakbang ng takdang-aralin.

Ang accessibility ay ticket para mamaya. Nasa spec ito o nagiging muling pagsulat, at kailangan pa rin ng pagsusuri ng tao ang mga generated na alt text at caption.

## Ano ang mga sasabihin pabalik sa iyo

**"Hindi kami makakabuo ng evaluation harness bago ang launch."** Bumuo ng maliit. Ang unang claim na kailangan mo ay ang nangyayari sa loob ng limang turn. Kumuha ng 40 tunay na tanong mula sa kurikulum, patakbuhin ang bawat isa bilang limang-turn na pag-uusap kasama ang isang mag-aaral na lumalaban sa hint, at iskor laban sa 11 dimensyon. Iyon ay isang mapagtatanggol na seksyon ng kaligtasan at kasya ito sa isang sprint.

**"Gustong i-edit ng mga guro ang mga prompt, at hindi namin kayang garantiyahan ang isusulat nila."** Kung gayon, pakitirin ang ibabaw na ine-edit nila. Sa iyo nananatili ang system prompt; kanila ang mga layunin, aprubadong nilalaman, hagdan ng hint at ang contact para sa eskalasyon. Umiiral ang arkitekturang may hangganang dalubhasa upang manatili sa saklaw na kayang subukan ang konfigurasyon.

**"Mataas ang mga score namin sa benchmark."** Ang accuracy sa isang-turn na sagot ay hindi humuhula ng pag-uugali sa loob ng isang pag-uusap, at natuklasan ng benchmark na sumusukat sa pangalawang bagay ang 77.8% na pagkabigo sa maraming-turn na setting sa bawat modelong sinubukan nito. Iulat ang dalawang numero, o ang una ay mababasa bilang ang pangalawa.

**"Ang kumpletong logging ay problema sa privacy."** Oo, at nangangailangan iyon ng limitasyon sa layunin sa halip na kawalan ng log. I-log ang kailangan ng guro upang kumilos, bawasan ang iba, limitahan ang access, at sabihin sa produkto kung ano ang itinatago at gaano katagal.

## Ano ang gawin ngayong linggo

**1.** Isulat sa isang pahina ang hangganan ng awtoridad: ano ang pinapasya ng sistema, ano ang pinapasya ng guro, at alin ang ipagtatanggol mo sa isang procurement review.

**2.** Gawing plano sa pagsubok ang taxonomy na may 11 dimensyon at patakbuhin ito nang maraming turn sa 40 tunay na tanong mula sa isang kurso.

**3.** Ihiwalay ang verifier mula sa generator sa design doc, kahit na patakbuhin sila ng unang build sa isang proseso.

**4.** Idagdag sa queue ang attempt gate, ang patutunguhan ng eskalasyon at ang teacher override, na may nakalakip na mga pangalan.

**5.** Ilagay sa acceptance criteria ng release na ito ang listahan ng accessibility at isang pangangailangan sa disaggregation.

## Saan pumunta susunod

Sinasaklaw ng [[developing-ai-tutor]] ang pagbuo, at sinasaklaw ng [[designing-ai-into-learning]] ang mga pedagohikal na default sa paligid nito. Para sa kung gumagana ba ito kapag naka-deploy na, tingnan ang [[checking-whether-educational-ai-works]]; para sa mga konsepto ng kaligtasan sa likod ng plano sa pagsubok, ang [[pedagogical-safety|pedagogical safety]] at [[hallucination-risk|hallucination risk]]; para sa konteksto ng procurement, ang [[legal-issues-and-risks|mga isyung legal at panganib]].
