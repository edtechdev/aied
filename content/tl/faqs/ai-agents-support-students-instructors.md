---
title: "Paano Makatutulong ang mga Ahente ng AI sa mga Mag-aaral at Guro?"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: faq
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, future-directions-aied]
connected_podcasts: [pedagogical-agents-textbook-that-watches]
weight: 66
audience: [instructors, learners, administrators]
foundations: [agentic-ai, ai-literacy, cognitive-offloading]
technology: [human-in-the-loop-ai, intelligent-tutoring, pedagogical-agent]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "faqs/ai-agents-support-students-instructors"
source_updated: "2026-11-18T15:25:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Apatnapung minuto ang isang demo ng vendor. Binabasa ng ahente ang syllabus, nagbabalangkas ng quiz sa susunod na linggo, itinatampok ang tatlong mag-aaral na hindi pa binuksan ang babasahin, at nag-aalok na ipadalhan sila ng email. Nais ng iyong provost ng desisyon sa licensing bago matapos ang buwan.

Ang isang [[agentic-ai|ahente]] ay nagpaplano, tumatawag ng mga kasangkapan, nagpapanatili ng konteksto, naghahati ng trabaho sa mga subtask at nag-aangkop sa paglipas ng mga turn, na higit pa sa ginagawa ng isang [[conversational-ai|chatbot]]. Totoong-totoo ang mga papel sa panig ng mag-aaral at sa panig ng guro na nabubuksan nito. Hindi ipinapakita ng ebidensya na ang mas maraming awtonomiya ay nagbubunga ng mas maraming pagkatuto: sa nag-iisang head-to-head na pag-aaral dito, tabla ang isang ahente at isang chatbot. Ilagay ang awtonomiya kung saan may taong sumusuri ng output, panatilihin sa mag-aaral ang pagpaplano, at iskor ang kalidad ng pagtuturo laban sa sarili mong [[rubrics|rubric]].

## Ang maikling bersyon

**1.** Pangalanan ang trabaho bago ang produkto.

**2.** Magsimula sa panig ng instruktor, kung saan may guro nang sumusuri ng gawa.

**3.** Ituring na gastos ang dagdag na awtonomiya hanggang sabihin ng ebidensya ang kabaligtaran.

**4.** Panatilihin sa mag-aaral ang pagpaplano at paghuhusga, dahil iyon ang itinatayo ng takdang-aralin.

**5.** Iskor ang ahente laban sa iyong rubric, at mag-iskedyul ng walang-tulong pagsusuri bago matapos ang pilot.

## Piliin ang trabaho bago ang ahente

Pinangalanan ng [[agentic-workflows-education|Agentic Workflows in Education]] ang apat na paulit-ulit na kakayahan: pagninilay, pagpaplano, paggamit ng kasangkapan at kolaborasyon ng maraming ahente. Bawat isa ay nagdadagdag ng gastos kasabay ng posibilidad, sa [[explainable-ai|pagiging maipaliwanag]], koordinasyon, [[trust-calibration|tiwala]], latency at oversight.

Ang mga papel sa panig ng mag-aaral ay mula sa [[adaptive-learning|adaptibong]] pagtu-tutor at pagpaplano ng pag-aaral, sa [[formative-assessment|formative]] na feedback, ginagabayang [[problem-solving|paglutas ng problema]] at pagbuo ng pagsasanay, hanggang sa mga rekomendasyon ng paunang kaalaman at mapanuring [[metacognition|metakognitibong]] [[prompt-engineering|pag-prompt]]. Ang mga papel sa panig ng instruktor ay sumasaklaw sa pagbuo ng materyal, [[automated-question-generation|pagbuo ng tanong]] at balidasyon, triage ng feedback, [[learning-analytics|analytics]] ng kurso, [[learning-design|instructional design]], pagkuha ng mapagkukunan at orkestrasyon ng mga dalubhasang sub-ahente.

Dalaw sa mga iyon ang mas ligtas sa simula, dahil parehong gumagawa ng artifact na binabasa ng tao bago ng mga mag-aaral: isang tagagawa ng tanong na may kasamang validator, at pagbalangkas na ina-edit ng guro.

## Magsimula kung saan may tao nang sumusuri ng gawa

Ang [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]], ang unang [[rct|randomized controlled trial]] ng sistemang tao-AI sa live na pagtu-tutor, ay nagbigay sa mga baguhang tutor ng real-time na gabay na hinango sa pangangatwiran ng mga bihasang tutor, sa 900 tutor at halos 1,800 mag-aaral. Ang mga mag-aaral ng mga tutor na may access ay 4 na porsyentong puntos na mas malamang na ma-master ang mga paksa, na tumaas sa 9 na puntos sa mga tutor na may pinakamababang rating, na ang mga mag-aaral ay nakahabol sa mga mag-aaral ng mas mataas ang rating sa control group. Humigit-kumulang \$20 bawat tutor taun-taon ang gastos nito, at ipinakita ng pagsusuri sa 550,000+ mensahe sa pagtu-tutor na lumipat ang mga tutor mula sa pagbibigay ng sagot tungo sa pagtatanong ng gumagabay na mga tanong. Iyon ay AI na nagpapalakas sa [[teacher-role|guro]].

Hindi tinuruan ng ahente ang mag-aaral. Pinakain nito ang isang tao sa gitna ng usapan, at ang tao ang nagpasya kung ano ang sasabihin. Ang taong nasa loop at ang kinalabasang malapit sa gawa ang dahilan kung bakit naipapasa ang resulta sa ibang kurso.

## Huwag ipagpalagay na ang mas maraming awtonomiya ay bumibili ng mas maraming pagkatuto

Natuklasan ng [[ilieva-agentic-genai-higher-education-2026|isang pag-aaral sa 130 mag-aaral sa kursong e-commerce]] na parehong na-rate sa itaas ng tradisyonal na [[online-teaching-and-learning|e-learning]] ang mga [[generative-ai|generative AI]] chatbot at ahente sa pagkatuto at [[personalized-learning|personalization]], na walang makabuluhang pagkakaiba sa pagitan ng chatbot at ng ahente. Dagdag na awtonomiya, walang dagdag na halaga sa mga sukat na iyon.

Itinuturing ng balangkas ng pag-aaral na iyon ang mga ahente bilang may-hanggan, pinapangasiwaan ng tao na mga katuwang sa pagkatuto, na ang mga layunin, checkpoint at huling desisyon ay iniiwan sa mga tao. Ginagawa itong tuntunin sa [[governance|pamamahala]] ng [[beyond-agent-label-agentic-ai-governance-2026|Beyond the Agent Label]]: hindi dapat lumampas ang awtonomiya sa kahinugan ng ebidensya o sa lakas ng may-pananagutang kontrol ng tao, at pinakamalakas ang ebidensya sa mga kinalabasang antas-artifact, at pinakamahina sa pangmatagalang [[learning-gains|pagkatuto]] at [[equity-in-ai-education|katarungan]].

Pareho ang direksyon ng panganib sa panig ng mag-aaral. Ang ahenteng nagpaplano at nagsusubaybay para sa isang mag-aaral ay nag-aalis ng pagsasanay na bumubuo ng [[self-regulated-learning|self-regulation]] at nag-aanyaya ng [[cognitive-offloading|pagbaba ng karga]]. Hinihiling ng [[agentic-ai-pedagogical-best-practice-2026|best-practice guidance]] ang sinadyang friction, [[scaffolding|scaffolding]] na naglalaho at [[human-in-the-loop-ai|pangangasiwa ng tao]]. May gumaganang mga halimbawa ang [[desirable-difficulties|produktibong friction]]. Ang mga ahenteng constructive-conflict na nakikipagtalo sa isang mahinang disenyo ay nagpabuti ng mga kinalabasan sa disenyo sa pananaliksik na sinuri. Sinusuportahan ng [[simulating-students|simulated peers]] ang [[collaborative-learning|kolaboratibong pagkatuto]] at [[socratic-method|Socratic]] na pag-uusisa, at pinapayagan ng [[medical-education|clinical]] na [[simulation|simulasyon]] ang mga mag-aaral na magsanay kung saan mura ang pagkakamali.

Ang pagsubok para sa alinman sa mga ito: pagkatapos ng sesyon, ano ang kayang gawin ng mag-aaral na dati ay ginagawa ng ahente? Ang pagpasa ng paghuhusga ay nagkakahalaga sa mag-aaral ng [[agency|pagsasanay]] sa paggamit nito.

## Suriin ang ahente laban sa sarili mong paghuhusga

Ang [[zhang-platform-scores-miss-ai-teaching-agents-2026|walong ahenteng nagtuturo na AI na naka-deploy sa isang medikal na kurikulum]] ay na-rank nang iba ng mga iskor na nilikha ng plataporma at ng isang malayang expert rubric. Ang ahenteng pangatlo sa ranking ng plataporma ay naging huli sa kalidad ng pagtuturo. Sinusukat ng mga iskor ng plataporma ang pagganap ng mag-aaral, na nagbabago dahil sa mga dahilang walang kaugnayan sa pagtuturo.

Itanong kung ano ang binibilang ng isang bilang sa dashboard, sino ang nagsulat ng rubric sa likod nito, at ano ang magiging hitsura ng mababang iskor sa gawa ng mag-aaral. Kabilang sa parehong pagsusuri ang [[pedagogical-safety|pedagogical safety]], dahil ginagawang mahirap sabihin ng isang kadena ng [[pedagogical-agent|mga ahente]] kung aling bahagi ang may pananagutan kapag mali ang isang sagot.

## Magplano para sa pagpapahinto

Ipinapakita ng mga randomized trial na ang maikling tulong ng AI ay maaaring magpababa ng susunod na pagganap na walang tulong, at ang pagitan pagkatapos ng pag-alis, ang [[cognitive-washout-ai-skill-decay-2026|cognitive washout]], ay halos hindi nasusukat. Natuklasan ng [[meta-analysis-systematic-review|scoping review]] ng 474 pag-aaral na ang gawain ay nakasentro sa [[higher-ed|mas mataas na edukasyon]], [[stem-education|STEM]], panandaliang disenyo at tekstong pagtu-tutor, at iilan lamang ang tahasang nakaugat sa teoryang pang-edukasyon. Ang pilot na nagtatapos kapag natapos ang lisensya ay nagsukat ng maling bintana.

## Ano ang nagkakamali ng mga administrador dito

Ang ahente ay isang chatbot na na-upgrade, kaya dapat lumitaw ang upgrade sa mga kinalabasan. Sa paghahambing ng 130 mag-aaral, parehong nalampasan ng dalawang kondisyon ng AI ang e-learning at walang nanalo sa isa't isa.

Ang dashboard ay nagra-rank ng kalidad ng pagtuturo. Nagra-rank ito ng pagganap ng mag-aaral, at ang walong ahente ay nagbunga ng ranking na binaliktad ang pangatlo at huling puwesto laban sa isang expert rubric.

Ang awtonomiya ang feature na dapat bilhin. Kabaligtaran ang direksyon ng tuntunin ng proporsyonalidad, at pinakanipis ang ebidensya kung saan pinakamalaki ang awtonomiya.

Ang access ay nagsasara ng agwat sa katarungan. Ang hindi pantay na access sa mga may-kakayahang ahentikong sistema ay maaaring magpalawak nito, at nagpaparami ang ahente ng bias sa training data sa malaking sukat.

## Ano ang babalik sa iyo

**"Hahayaan lang ng mga mag-aaral na sila ang gumawa ng trabaho."** Gagawin ito ng ilan, at ang arkitektura ang nagpapasya kung gaano kadali. Ang mga ahenteng nagpaplano at nagbabalangkas para sa mag-aaral ay nag-aanyaya nito. Ang mga ahenteng nangangailangan muna ng pagtatangka, at pagkatapos ay nagtatanong, ay hindi.

**"Sinasabi ng evaluation ng vendor na gumagana ito."** Itanong kung ano ang binibilang ng bilang. Kung ito ay pagganap ng mag-aaral na sinusukat ng plataporma, sinusukat nito ang mga mag-aaral kasing dami ng ahente.

**"Walang makapagsabi kung aling ahente ang may pananagutan sa isang kadena."** Totoo ito sa karamihan ng kasalukuyang deployment. Pangalanan ang may-ari ng kadena, i-log kung aling bahagi ang gumawa ng aling output, at panatilihin ang checkpoint ng tao bago may makarating sa tala ng mag-aaral.

## Ano ang gawin ngayong linggo

**1.** Isulat ang trabaho at ang kinalabasang huhusgahan mo rito, isang pangungusap bawat isa, bago ang susunod na tawag sa vendor.

**2.** Iskor ang output ng isang ahente laban sa iyong rubric sa sampung piraso ng tunay na gawa ng mag-aaral, at itago ang mga iskor.

**3.** Magdagdag ng may-petsa at may-aring walang-tulong gawain sa plano ng pilot.

## Saan pumunta sa susunod

Saklaw ng [[developing-ai-tutor]] ang pagbuo sa panig ng mag-aaral mula sa layunin hanggang sa hagdan ng tulong, at saklaw ng [[evaluating-ai-interventions-methods]] kung gumana ang bagay. Ang [[intelligent-tutoring|intelligent tutoring]] at [[ai-literacy|AI literacy]] ang nagbibigay ng bokabularyo sa disenyo na ipinapalagay ng mga rekomendasyon.
