---
title: "Paano Ko Masusuri Kung Talagang Mahusay ang mga Tanong sa Quiz at Pagsusulit na Ginawa ng AI?"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-13T22:55:00-05:00"
type: faq
connected_faqs: [ai-grading-fairness-reliability, redesign-assessment-ai-era, checking-whether-educational-ai-works, does-ai-help-students-learn]
weight: 78
technology: [generative-ai, llm]
assessment: [automated-question-generation, assessment-validity, educational-measurement, formative-assessment, summative-assessment]
methods: [quantitative-research, research-methods-aied]
research_method: [experiment, case study]
audience: [instructors, assessment designers, instructional designers]
level: [higher ed, secondary]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "faqs/check-ai-generated-question-quality"
source_updated: "2026-12-13T21:05:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Humingi ka ng dalawampung tanong mula sa iyong mga tala sa lektura. Bumabalik ang mga ito na may mga answer key, paliwanag, label ng kahirapan at mga kategorya ng [[bloom-taxonomy|Bloom's taxonomy]], sa isang naka-format na dokumentong mukhang tapos na. Malapit nang ilagay ang iyong pangalan dito.

Narito ang maikling sagot: ang mga ginawang tanong ay mga kandidato, hindi isang pagtatasa. Lutasin ang bawat isa nang sarili, suriin kung ano ang aktuwal na hinihiling ng item na gawin ng mag-aaral, at alamin kung paano tumutugon ang mga mag-aaral dito bago ito mabilang. Sa dalawang pinakamalaking pag-aaral, ang kawili-wiling senyales ay hindi ang paggana ng generation kundi kung saan ito nabibigo. Ang paulit-ulit na generation sa loob ng isang workflow na partikular sa kurso ay gumawa ng magagamit na multiple-choice na pagsusulit sa 71 klase sa kolehiyo ([[assessing-quality-ai-generated-exams-field-2025|Isley et al., 2025]]). Sa isang data-science audit ng 311 na na-deploy na tanong, ang mga label ng kahirapan ng modelo ay halos perpektong tumutugma sa mga antas ng Bloom na ginawa nito kasama ng mga ito (Spearman ρ = 0.90) habang tumutugma sa aktuwal na iskor ng mga mag-aaral sa ρ = 0.06 ([[student-llm-use-ai-question-difficulty-data-science-2026|An at Wang, 2026]]). Ang label ay isang paglalarawan ng prompt, hindi isang sukat ng item.

## Ang maikling bersyon

**1.** Isulat ang kinalabasan at ang ebidensyang ibibigay ng isang kasiya-siyang sagot bago ka gumawa ng anuman.

**2.** Bumuo ng isang blueprint upang makita mo kung aling mga kinalabasan ang sinasample ng set at gaano kadalas.

**3.** Lutasin ang bawat item nang sarili bago mo pagtiwalaan ang key, at basahin ang paliwanag bilang isang pag-aangkang dapat suriin.

**4.** Itanong kung ano ang dapat gawin ng mag-aaral upang sagutin ito. Ang tanong na nagsasabing "analyze" at nangangailangan ng recall ay isang tanong sa recall.

**5.** Ituring ang mga label ng kahirapan bilang metadata ng prompt, hindi bilang psychometrics.

**6.** I-pilot ang mga item at suriin kung paano gumagana ang mga ito, pagkatapos ay baguhin ang mahihina.

## Magsimula sa pagkatutong gusto mong bigyan ng ebidensya

Ang generation ay sapat na mura kaya ang format ng output ay tahimik na nagiging espesipikasyon. Kung ang iyong mga tala ay gumagawa ng maayos na multiple-choice na item, magtatapos ka sa pagsukat kung kayang pumili ng mga mag-aaral sa mga kapani-paniwalang pahayag, anuman ang sinasabi ng syllabus na kinalabasan.

Itukoy muna ang kinalabasan, pagkatapos ang ebidensyang ibibigay ng isang kasiya-siyang sagot, pagkatapos ang kaalamang inaasahang dadalhin ng mga mag-aaral. Isama ang mga materyal ng kurso, ang mga [[misconceptions|maling kuru-kuro]] na inaasahan mo, anumang pinapayagang kasangkapan at ang format ng sagot. Kung gusto mong nagbibigay-kahulugan ang mga mag-aaral sa ebidensya, kailangang hilingin ng item ang interpretasyon, at ang pagdaragdag lamang ng salita sa isang tanong sa depinisyon ay hindi gumagawa nito. Ang mahabang senaryo ay maaari pa ring masagot sa pamamagitan ng isang pamilyar na pariralang naghahayag ng sagot.

Ang assessment blueprint ay isang talahanayan ng mga kinalabasan laban sa mga item, at ang halaga nito ay inilalantad nito ang mga puwang bago pa gawin ito ng mga mag-aaral. Ginagawa rin nitong nakikita ang trade-off: bawat item na ginawa mo mula sa pinakamadaling materyal ay isang item na hindi mo ginugol sa kinalabasang pinakamahalaga sa iyo.

## Suriin ang bawat item sa anim na dimensyon

Simulan sa key. Naiipagtanggol ba ito laban sa awtoritatibong nilalaman ng kurso, at nananatili ba ang paliwanag kapag sinuri mo ito nang independiyente? Ang key at ang paliwanag ay madalas nagmumula sa parehong may-depektong hakbang, kaya ang pagsuri sa isa ay hindi pagsuri sa isa pa.

Pagkatapos ay itanong kung ano talaga ang hinihiling ng pagsagot sa item na gawin ng mag-aaral sa pagitan ng pagbasa at pagpili. Dito pinakamadalas nabibigo ang mga ginawang item, at dito pinakamahina ang pagiging maaasahan ng label.

Susunod, suriin ang alignment: nagbibigay ba ng ebidensya ang pagsagot para sa inaasahang kinalabasan, o para sa isang bagay na katabi nito at mas madaling tasahin?

Basahin ang pananalita tulad ng pagbasa ng isang mag-aaral. Nariyan ba ang kailangang impormasyon, at natanggal na ba ang kalabuang walang kaugnayan sa iyong konstruk?

Tingnan ang mga opsyon at ang mga tuntunin sa pagmamarka nang magkasama. Kapani-paniwala at naiiba ba sa isa't isa at sa key ang mga distractor, at kinikilala ba ng key ang mga lehitimong alternatibong sagot na bibigyan ng marka ng iyong [[rubrics|rubric]]?

Panghuli, itanong kung sino ang ibinubukod ng item. Ang kargada sa pagbasa, kontekstong kultural, mga biswal at formatting ay maaaring magpataw ng mga hinihiling na walang kaugnayan sa kinalabasan. Para sa isang multilingual o may kapansanang mag-aaral, ang item na nagbibigay gantimpala sa mabilis na pagbasa ay sumusukat ng isang bagay na hindi mo intensyon, at ang [[differential-effects-across-learner-groups|performance ng subgroup]] ang lugar kung saan lumilitaw iyon.

Makatutulong ang isang pangalawang modelo upang makita mo ang mga problema, at ang pagkakasundo ng dalawang modelo ay hindi independiyenteng beripikasyon ng kawastuhan. Nagbabahagi sila ng training data at ng mga failure mode. Lutasin ang item, pagkatapos ay ipatingin sa isang kwalipikadong tao ang mga bibilangin.

Anim na dimensyong hinuhusgahan bawat item ay nakakaligtaan pa rin sa ginagawa ng buong set. Bilangin ang mga uri ng gawain sa buong batch — kung ano ang hinihiling ng pagsagot sa bawat item na gawin ng mag-aaral — at ihambing ang halo sa isang yunit na gawa ng tao sa parehong layunin. Laban sa 1,477 problemang pangkurikulum, gumawa ang anim na modelo ng mga set kung saan ang compute items ay humigit-kumulang 81% ng kabuuan kung saan ang set ng tao ay may 49%, ang compute at construct na magkasama ay humigit-kumulang 96%, at ang analyze at connect ay bumaba sa ibaba 1% ([[tan-llm-homogenization-teaching-2026|Tan et al., 2026]]). Hindi naaayos ng paghiling ng variety sa modelo ang halo: ibinaba ng dalawang pamamaraang diversity-prompting ang compute sa 64%, mataas pa rin sa rate ng tao, at iniwan ang mga bihirang uri kung saan sila naroon. Ang isang ginawang bank ng tanong ay maaaring tumpak, mahusay ang key at mahusay ang pagkakatugma, at tahimik pa ring naalis ang karamihan ng interpretibong gawain mula sa isang yunit.

## Huwag hayaang magpasya ang label ng kahirapan

Ang literatura sa [[automated-question-generation|pagbuo ng tanong]] ay mas kapaki-pakinabang sa kabiguan ng mga label kaysa sa tagumpay ng generation. Sinuri ng [[student-llm-use-ai-question-difficulty-data-science-2026|An at Wang (2026)]] ang 378 na akdang tanong sa mga kursong data science, kung saan 311 ang na-deploy sa 54 na mag-aaral sa 7,888 sagot. Ang madali, katamtaman at mahirap na label ng modelo ay may ugnayan sa sarili nitong co-generated na Bloom's levels sa ρ = 0.90 at sa empirikal na [[item-response-theory|kahirapan ng item]] sa ρ = 0.06. Humigit-kumulang 70% ng na-deploy na item ay nasagot nang tama ng bawat mag-aaral, na nag-iwan ng halos walang baryasyon na masusubaybayan ng isang label ng kahirapan kahit sa prinsipyo.

Dalawang aral ang sumusunod. Una, ang kahirapan ay katangian ng interaksyon sa pagitan ng isang item at isang populasyon, kaya walang label na ginawa bago pangasiwaan ang item ang mapagkakatiwalaan bilang sinusukat na halaga. Ikalawa, ang bangko ng mga item na sinasagot nang tama ng lahat ay hindi isang madaling pagtatasa, ito ay isang walang silbing pagtatasa: halos wala itong dalang impormasyon tungkol sa kung sino ang nakakaalam ng ano.

Ang positibong kaso ay mas makitid kaysa sa mga pag-aangkin ng vendor at sulit malaman nang tumpak. Bumuo ang [[assessing-quality-ai-generated-exams-field-2025|Isley et al. (2025)]] ng sampung-tanong na multiple-choice na pagsusulit para sa 71 klase sa kolehiyo, humigit-kumulang 1,200 mag-aaral, gamit ang isang loop na gumagawa, humahatol at nagbabago ng bawat item na nakakondisyon sa mga materyal na ibinigay mismo ng instruktor ng bawat kurso, pagkatapos ay ini-benchmark ang mga item laban sa mga pagsusulit na akda ng tao. Iyon ay isang workflow na may reviewer sa loob nito, pinapatakbo bawat kurso, hindi isang solong prompt sa generic na nilalaman. Ang suporta ay para sa workflow sa ilalim ng mga kondisyong iyon, at hindi ito umaabot sa anumang ginagawa ng parehong modelo mula sa isang paste ng hindi na-edit na mga tala.

## Patakbuhin ang siklo ng gumawa, suriin, i-pilot, baguhin

Gumawa laban sa isang blueprint, at hilingin ang inaasahang kinalabasan, ang key, isang maikling solusyon at ang maling kuru-kurong dapat mahuli ng bawat distractor. Ginagawang masusuri ng mga anotasyon ang disenyo. Hindi sila ebidensya na matibay ang disenyo.

Kumpunihin bago mag-ipon. Burahin ang mga walang suportang pag-aangkin, doble-dobleng item, aksidenteng pahiwatig sa stem, maraming maipagtatanggol na key at komplikasyong walang kaugnayan sa konstruk, at itala ang binago mo, dahil ang pattern ng mga pagkukumpuni ang nagsasabi sa iyo kung aling bahagi ng prompt ang aayusin.

I-pilot kung ang pilot ay angkop sa sukat ng pusta. Ang low-stakes na pagsasanay, o isang pinamamahalaang pilot sa loob ng pagtatasa, ay nagbibigay sa iyo ng data ng tugon. Sabihin sa mga mag-aaral kung paano iulat ang isang malabo o maling tanong at basahin ang mga ulat, dahil sila ang pinaka-nagbibigay-impormasyong senyales ng error na mayroon ka.

Pagkatapos ay suriin kung paano gumagana ang mga item: ang proporsyong sumasagot nang tama, aling mga distractor ang umaakit ng mga tugon, at kung ang tagumpay sa item ay sumasabay sa performance sa natitirang pagtatasa. Ang item kung saan nabibigo ang malalakas na mag-aaral at nagtagumpay ang mahihina ay isang depekto, hindi isang mahirap na tanong. Sa maliit na klase, hindi matatag ang mga estadistikang ito, kaya pagsamahin ang mga ito sa pagsusuri ng nilalaman at sa mga paliwanag ng mag-aaral sa halip na ituring ang isang porsyento bilang hatol.

Baguhin, at itago ang rekord: ang aprubadong bersyon, ang kinalabasang pinaglilingkuran nito, ang key, ang rationale, ang mga tala sa pagsusuri at ang kasaysayan ng administrasyon. Para sa malalaki o high-stakes na bangko, dito nababagay ang mga espesyalista sa pagtatasa at ang wastong psychometric na pamamaraan, at ang kadalubhasaan sa [[educational-measurement|pagsukat]] ay hindi kayang palitan ng isang maingat na pagbasa.

## Ganito ang hitsura nito sa isang kurso

Sa isang panimulang kurso sa sosyolohiya, ang kinalabasan ay maaaring ang pagkilala sa pagkakaiba ng isang paliwanag na struktural sa isang paliwanag na indibidwal. Ang mahinang item ay humihiling sa mga mag-aaral na tukuyin ang "struktural," na sumusukat sa pagkilala sa bokabularyo. Ang mas malakas na kandidato ay nagbibigay ng maikling senaryo tungkol sa isang pamilya at isang desisyon sa trabaho, pagkatapos ay itinatanong kung aling paliwanag ang pinakamahusay na tumutukoy sa isang hadlang na struktural, na may mga distractor na kumakatawan sa kapani-paniwala ngunit magkaibang interpretasyon.

Sinisuri ng instruktor na tunay na sinusuportahan ng senaryo ang key, na walang dalawang opsyon na nagsasabi ng parehong ideya, at na ang pagsagot ay hindi nakadepende sa terminolohiyang hindi kailanman ipinakilala ng kurso. Ang isang linyang follow-up, "aling detalye ang sumusuporta sa iyong pinili?", ay inilalabas ang pangangatwirang itinatago ng piniling opsyon. Ang adaptasyon ay hindi pa nasusubukan bilang isang format ng item, at mas makitid ang halaga nito: masasagot ang mga tanong sa pagsusuri sa itaas bago pa pangasiwaan ang isang item, at maaaring kumpunihin ang isang masamang key bago pa ito makita ng mga mag-aaral.

Kapag maramihan ang senyales ng pag-ayaw ng mga mag-aaral, may estruktura ang senyales. Sa isang pagsusuri ng 5,214,211 sesyon ng mga tanong sa pagsasanay na ipinakita sa loob ng isang plataporma ng aklat-aralin, ang thumbs-down ay dumating sa 2.00 kada 1,000 sesyon laban sa 3.31 thumbs-up at 22,844 lamang sa 809,848 tanong ang nakakuha kailanman ng rating ([[johnson-student-ratings-automatically-generated-questions-2025|Johnson et al., 2025]]). Ang pattern sa mga boto ay hindi random: ang mga tanong na humihingi ng sagot na adverb ay nakakuha ng 5.23 thumbs-down kada 1,000 laban sa 1.76 para sa sagot na adjective, at ang kahalagahan ng pangungusap (odds ratio 2.38) at ang pagkakatulad ng teksto ng sagot (1.64) ay gumalaw din sa rating. Ang tinimplang rule of thumb ng mga may-akda ay humigit-kumulang 1.62 na hindi-gusto kada 1,000 kapag naroroon ang parehong senyales ng kahalagahan. Ang praktikal na punto ay ang mga rating ng mag-aaral ay isang mabagal ngunit tunay na channel ng pagsukat: ang platapormang nagtatanggal ng paulit-ulit na hindi-gusto na mga tanong ay nagsasara ng loop, at ang instruktor na nag-pilot ng ilang item ay nakakakuha ng parehong senyales nang mas mabilis sa pamamagitan ng pagtatanong kung aling detalye ang pinagdudahan ng mag-aaral.

Para sa mga mag-aaral na gumagawa ng sarili nilang mga tanong sa pagsasanay, ang parehong tuntunin ay nalalapat sa kanilang antas: subukan ang item, suriin ang paliwanag laban sa mga pinagmulan ng kurso, at dalhin ang mga kasong hindi kayang lutasin sa isang taong nakakaalam ng paksa. Ang [[study-with-ai|pagsasanay sa pag-aaral]] na nagsasanay sa mga mag-aaral na tanggapin nang walang kritika ang mga ginawang key ay nagtuturo ng maling gawi.

## Ano ang mga sasabihin pabalik sa iyo

**"Nagbigay ito ng sagot at isang paliwanag."** Parehong maaaring ulitin ng dalawa ang isang pagkakamali, at ang paliwanag ay gumagawa ng kumpiyansa dahil mismo sa matatas ito. Beripikahin ang pangangatwiran laban sa iyong mga materyal, hindi laban sa sarili nitong muling pagsasalita.

**"Mga tanong sa pagsasanay lamang ito."** Nagtuturo ng maling kuru-kuro ang pagsasanay kapag hindi naitatama ang mga maling key, at kasing-aga ng pagsasaulo ng tamang sagot ng mga mag-aaral ang pagsasaulo ng error. Binabago ng mas mababang pusta kung gaano karaming pagsusuri ang angkop. Hindi nila binabago kung mahalaga ang kawastuhan.

**"Nagustuhan ng mga mag-aaral ang quiz."** Ang kasiyahan ay ebidensya tungkol sa karanasan. Ang madaling quiz na komportableng tinatapos ng lahat ay mukhang maganda at kakaunti ang sinusukat, at natuklasan ng data-science audit na ang pagiging sikat ng mga item ay hindi sinamahan ng anumang magagamit na senyales ng kahirapan.

**"Ipinapakita ng rubric o ng mga Bloom's tag na naaabot nito ang mga kinalabasan."** Ang mga Bloom's label na ibinigay ng parehong hakbang ng generation ay ang pinakamababa ang pagiging independiyenteng ebidensya na makukuha. Ang ρ = 0.90 laban sa mga label at ρ = 0.06 laban sa performance ng mag-aaral ay eksaktong hitsura nito kapag sinukat.

## Ano ang gawin ngayong linggo

**1.** Pumili ng isang kinalabasan at isulat ang ebidensyang ibibigay ng isang kasiya-siyang sagot. Pagkatapos ay gumawa ng limang item laban dito, na hinihingi ang key, solusyon at ang inaasahang maling kuru-kuro sa likod ng bawat distractor.

**2.** Lutasin ang lahat ng lima nang hindi tinitingnan ang mga key, at itala ang mga kasong hindi kayo magkasundo ng modelo.

**3.** Hilingin sa isang kasamahan na suriin ang dalawang pinakamalakas na kandidato para sa alignment at kalabuan, at burahin ang anumang hindi kayang ipagtanggol ng sinuman sa inyo.

**4.** I-pilot ang mga natira sa isang maikling follow-up na nagtatanong sa mga mag-aaral kung aling detalye ang sumusuporta sa kanilang pinili.

**5.** Itala ang binago mo at bakit, upang ang susunod na batch ay magsimula sa isang mas mahusay na prompt sa halip na sa parehong prompt.

## Saan pumunta susunod

Ang [[automated-question-generation|Automated question generation]] ay ang pahina ng konsepto para sa mga pamamaraan ng generation at sa sinusukat na kalidad ng mga ito, at ang [[educational-measurement|pagsukat pang-edukasyon]] ay sumasaklaw sa pagsusuri ng item, reliability at psychometrics na hinuhulaan lamang ng isang pilot. Pareho silang nasa ilalim ng [[assessment-validity|assessment validity]], na siyang pamantayang pinaglilingkuran ng buong siklo.

Ang bahagi ng paghatol sa parehong problema ay kabilang sa [[ai-grading-fairness-reliability|AI grading]], dahil ang magandang item na minarkahan nang masama ay hindi mas mabuti kaysa sa masamang item na minarkahan nang mahusay. Para sa mas malawak na tanong kung ano ang dapat katawanin ng isang marka kapag kayang gumamit ng AI ang mga mag-aaral, tingnan ang [[redesign-assessment-ai-era|pag-redesign ng pagtatasa sa panahon ng AI]].
