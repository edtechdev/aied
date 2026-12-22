---
title: "Pananaliksik sa Usability (Usability Research)"
created: "2026-12-14T14:39:04-05:00"
updated: "2026-12-14T14:39:04-05:00"
type: concept
connected_faqs: [designing-educational-ai-software]
research_method: [system development, user study, interviews]
page_kind: [evaluation]
confidence: high
methods: [usability-research]
connected_concepts: [research-methods-aied, qualitative-research, human-ai-collaboration, student-experience, ai-ed-evaluation, learning-design, design-thinking, intelligent-tutoring]
connected_articles: [icub-humanoid-storytelling-llm-hri-2025, rhaimi-productivemath-2025, supplynet-visual-exploratory-learning, anvil-ai-educational-animations, code-anchor-multi-view-visualization, learn-framework-responsible-genai-pbl-2026, feedback-futures-genai, llm-chatbots-cs-multiple-choice, conversational-ai-agents-umbrella-review-2026, aref-designed-to-fail-agent-usability-typology-2026, woollaston-tammy-usability-effectiveness-translation-practice-2026]
translation_of: "concepts/usability-research"
source_updated: "2026-12-05T05:43:16-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Pananaliksik sa usability** — ang empirikal na pag-aaral kung paano nakikipag-ugnayan ang mga gumagamit sa isang sistema ng software, at ng usability, kapakinabangan, at karanasan ng gumagamit (UX) nito. Hinango sa interaksyon ng tao at kompyuter (HCI), tinatasa ng pananaliksik sa usability kung magagamit, matututuhan, mahusay, at kasiya-siya ang isang kasangkapang pang-edukasyong AI — ang mga katangiang nagtatakda kung talagang iaadop at pakikinabangan ito ng mga mag-aaral. Naiiba ito sa [[qualitative-research|kuwalitatibong pagsisiyasat]] sa mga penomenon ng pagkatuto at sa [[quantitative-research|kuwantitatibong episyensya]], ngunit komplementaryo sa mga ito: nakatuon ang pananaliksik sa usability sa *interaksyon ng tao at sistema*, hindi sa mga kinalabasan ng pagkatuto mismo.

## Mga Tanong na Dapat Isaalang-alang

- Naaalala mo ba ang isang kasangkapang software — pang-edukasyon man o hindi — na matibay sa pedagohiya o tunay na makapangyarihan, ngunit tinigilan mo ang paggamit dahil nakakalito o nakakayamot ito? Ang kabiguan na iyon mismo ang sinusubukang ipaliwanag ng pananaliksik sa usability bago pa ito magkaroon ng gastos sa pagkatuto.
- Karaniwang palagay na mahuhusgahan ang bisa pang-edukasyon ng isang kasangkapan sa pamamagitan ng kung bumubuti ang mga pagtatamo sa pagkatuto. Ngunit kayang maging hindi magagamit ang isang kasangkapan at tila pa ring 'gumana' sa isang pagsubok, o magagamit ngunit nabibigong magturo. Bakit maaaring makaligtaan pa rin ng isang pag-aaral na nagpapakita ng mga pagtatamo sa pagkatuto na mahirap gamitin ang kasangkapan sa praktika?
- Bago basahin ang mga pamamaraan, paano mo malalaman kung nakakalito, nakakayamot, o madaling magkamali ang isang [[intelligent-tutoring|AI tutor]] para sa mga mag-aaral? Ano ang aktwal mong gagawin o papansinin — at ano ang mapapalampas ng sariling ulat ng kasiyahan ng gumagamit na mahuhuli ng maingat na obserbasyon?
- Ang think-aloud ay isang pangunahing pamamaraan: binibigkas ng mga gumagamit ang kanilang mga iniisip habang nagtatrabaho, na naglalantad ng pagkalito at mga mental model sa real time. Kung ikaw ay isang mag-aaral na gumagamit ng kasangkapang AI, ano ang kaya mong bigkasin tungkol sa iyong pagkalito na hindi kailanman mahuhuli ng simpleng sarbey na 'nagustuhan mo ba ito?'
- Kayang lumihis ng kasiyahang [[self-report-measures|iniulat ng sarili]] mula sa obhetibong pagganap — kayang sabihin ng mga tao na gusto nila ang isang kasangkapang palihim naman silang pinapabagal, o kulangin ang pagtataya sa isang kasangkapang tunay na nakakatulong. Saan mo nakita ang agwat na iyon sa pagitan ng sinasabi ng mga tao at ng ipinapakita ng kanilang pag-uugali?
- Sinasabi sa iyo ng pananaliksik sa usability kung magagamit ang isang kasangkapan, hindi kung nagtuturo ito. Kung tinatasa mo ang isang kasangkapang pangkatuto na AI, paano mo pagsasamahin ang ebidensya ng usability at ebidensya ng pagkatuto — at ano ang maaaring mabigong makamit ng isang kasangkapang pumasa sa pareho?

## Panimula

Sinasagot ng pananaliksik sa usability at UX ang mga tanong gaya ng: Naiisip ba ng mga mag-aaral kung paano gamitin ang AI tutor na ito? Nakakalito, nakakayamot, o madaling magkamali ba ang kasangkapang AI? Umaangkop ba ito sa workflow ng mga guro o mag-aaral? Ang mga tanong na ito ay paunang kailangan para sa — at kung minsan ang nakatagong dahilan ng — mga [[learning-gains|pagtatamo sa pagkatuto]] (o kawalan nito) na sinusukat sa mga pag-aaral ng episyensya. Ang isang kasangkapang AI na matibay sa pedagohiya ngunit hindi magagamit ay mabibigo sa praktika; ipinapaliwanag ng ebidensya ng usability kung bakit.

## Mga pangunahing pamamaraan

- **Mga think-aloud protocol.** Binibigkas ng mga gumagamit ang kanilang mga iniisip habang ginagawa ang mga gawain, na naglalantad ng pag-unawa, pagkalito, at mga mental model sa real time. Gumagamit ang [[code-anchor-multi-view-visualization|isang pag-aaral ng multi-view na biswalisasyon ng code]] at ang [[learn-framework-responsible-genai-pbl-2026|balangkas na LEARN]] ng think-aloud upang maunawaan kung paano binibigyang-kahulugan ng mga mag-aaral ang mga kasangkapang tinulungan ng AI; sinusuri ng [[feedback-futures-genai|hinaharap ng feedback]] kung paano pinoproseso ng mga mag-aaral ang feedback na nilikha ng AI.
- **Mga pag-aaral ng gumagamit.** Sinusukat ng estrukturadong pagsusuring batay sa gawain ang kahusayan, mga rate ng error, kasiyahan, at pagkumpleto. Tinatasa ng [[rhaimi-productivemath-2025|ProductiveMath]] ang usability ng isang app na [[generative-ai|generative AI]] sa pagsuporta sa pagtuturo ng [[productive-failure|produktibong kabiguan]]; nagsasagawa ang [[supplynet-visual-exploratory-learning|SupplyNet]] ng pag-aaral ng gumagamit sa isang kasangkapang biswal na exploratory learning; tinatasa ng [[llm-chatbots-cs-multiple-choice|mga LLM chatbot para sa multiple-choice sa CS]] ang kalidad ng interaksyon.
- **Mga panayam at obserbasyon.** Nakukuha ng kuwalitatibong panayam sa usability at obserbasyon ang karanasan ng gumagamit, mga preperensya, at mga pain point. Gumagamit ang [[icub-humanoid-storytelling-llm-hri-2025|isang pag-aaral sa usability ng isang humanoid na robot na nagkukuwento]] ng estrukturadong ebalwasyon upang itanong kung papayagan ng [[parents-and-families|mga magulang]] ang robot na makipag-ugnayan sa isang bata; pinagmamasdan at kinakapanayam ng [[genai-architectural-design-studios|AI sa mga design studio]] ang mga mag-aaral na gumagamit ng AI sa tunay na gawaing disenyo.
- **Sistematikong ebalwasyon ng usability.** Sistematikong tinatasa ng heuristic evaluation, cognitive walkthrough, at mga panukat ng UX na batay sa questionnaire (hal., SUS) ang usability laban sa mga matatag nang pamantayan.

## Paano lumilitaw ang pananaliksik sa usability sa literatura

- **Ebalwasyon ng kasangkapang pangkatuto na AI.** Tinatasa ang [[rhaimi-productivemath-2025|ProductiveMath]], [[supplynet-visual-exploratory-learning|SupplyNet]], at [[anvil-ai-educational-animations|mga animasyong pang-edukasyon]] para sa usability at UX.
- **Interaksyon ng tao at robot at ng [[conversational-ai|konbersasyonal na AI]].** Ang [[icub-humanoid-storytelling-llm-hri-2025|pag-aaral sa humanoid na pagkukuwento]] ay isang tahasang pag-aaral sa usability ng interaksyong pinapagana ng [[llm|LLM]]; tinutukoy ng [[conversational-ai-agents-umbrella-review-2026|isang umbrella review ng mga konbersasyonal na AI agent]] ang usability at kalidad ng interaksyon bilang paulit-ulit na tema.
- **Disenyo at pagpapino.** Pinapakain ng mga natuklasan sa usability ang umuulit na disenyo (tingnan ang [[design-thinking|design thinking]] at [[learning-design|disenyo ng pagkatuto]]), na nagpapabuti sa mga kasangkapan bago o kasabay ng pagsubok sa episyensya.
- **Mga katangian ng usability bilang diyagnosis ng kabiguan sa disenyo.** Itinutuon muli ni [[aref-designed-to-fail-agent-usability-typology-2026|Aref (2026)]] ang limang katangian ni Nielsen — learnability, kahusayan, memorability, error, at kasiyahan — sa mga ahenteng pang-edukasyong AI. Sinasabi niya na ang agwat sa alinman sa mga ito ay isang kabiguan sa pagkatuto na nakapaloob sa artefakto, hindi maling paggamit ng mag-aaral dito. Konseptwal ang tipolohiya at walang inaalok na mga panukat.
- **Isang instrumento sa mga konteksto, at ang kisame na naglilimita rito.** Hinawakan nina [[mendonca-llm-feedback-perceived-usefulness-programming-2026|Mendonça et al. (2026)]] na pare-pareho ang domain, gawain, at instrumento habang iba-iba ang antas pang-edukasyon, kaya ang mga rating ng 144 mag-aaral sa 893 sagot sa feedback at 237 ulat ay naghahambing ng mga konteksto kaysa mga disiplina — at tanging ang pinaghihinalaang katumpakan ang nagkaiba sa mga antas. Pinangalanan din ng pag-aaral ang limitasyon ng ganitong uri ng ebalwasyon ng gumagamit: 72.2 hanggang 86.4 porsiyento ng mga mag-aaral ang may average na hindi bababa sa 4 sa 5, at sinasabi ng mga may-akda na ang kanilang mga hindi makabuluhang pagkakaiba ay hindi nagtatatag ng pagkakapareho dahil walang margin na itinakda nang maaga.
- **Ang disenyo ng rater ay iniuulat bilang bahagi ng natuklasan.** Sa [[bespoke-industry-personalized-lecture-videos-2026|Puech et al. (2026)]], pinaghusgahan ng 25 ekspertong tugma sa domain ang 92 muling nilikhang lektura laban sa isang [[rubrics|rubrik]] na nakaangkla sa "kalidad ng isang karaniwang lektura sa [[online-teaching-and-learning|MOOC]]," na nagtatalaga sa bawat video sa isang reviewer (k = 1) upang maikalat ang panel sa mas marami sa set ng lektura kaysa mangolekta ng paulit-ulit na rating. Ini-modelo kaysa itinago ang trade-off: iniuukol ng isang random-intercept na modelo ang humigit-kumulang 35 porsiyento ng natitirang baryans sa reviewer (ICC = 0.35) at ang mga interval ay naka-cluster sa reviewer, kung paano makapag-ulat ang isang panel ng eksperto ng "87 porsiyento sa o higit sa pamantayan" na may matapat na saklaw.

## Kaugnayan sa ibang pamilya ng pananaliksik

Nakabahagi ang pananaliksik sa usability ng mga pamamaraan sa pagkolekta ng datos sa [[qualitative-research|kuwalitatibong pananaliksik]] (mga panayam, obserbasyon, think-aloud) ngunit naiiba sa *layunin*: binibigyang-kahulugan ng kuwalitatibong pananaliksik ang kahulugan at karanasan upang bumuo ng pag-unawa at teorya, samantalang tinatasa ng pananaliksik sa usability ang isang artefakto laban sa mga pamantayan ng usability/UX. Nagsasapawan din ito sa [[ai-ed-evaluation|AI ed evaluation]] (pagtatasa kung gumagana ang isang sistema) at sa [[educational-measurement|pagsukat]] (pagsukat ng mga konstrukto ng usability). Itinuturing ang usability bilang isang natatangi ngunit konektadong hiblang metodolohikal — may kaugnayan sa [[human-ai-collaboration|kolaborasyon ng tao at AI]], [[student-experience|karanasan ng mag-aaral]], at disenyo ng mabisang kasangkapang pangkatuto na AI. Tingnan ang [[research-methods-aied|mga pamamaraan ng pananaliksik]] para sa kung paano ito umaangkop sa mas malawak na tanawin ng pamamaraan.

## Mga kalakasan at limitasyon

- **Mga kalakasan:** direktang tinutukoy ang mga hadlang sa usability na humaharang sa adopsyon at pagkatuto; gumagawa ng magagamit na gabay sa disenyo; komplementaryo sa pananaliksik sa episyensya at kuwalitatibong pananaliksik sa pamamagitan ng pagpapaliwanag *kung bakit* gumagana o nabibigo ang isang kasangkapan sa paggamit; medyo mabilis at mura kumpara sa malalaking eksperimento.
- **Mga limitasyon:** hindi nagtatatag ng mga epekto sa pagkatuto ang mga natuklasan sa usability (kayang mabigong magturo ng isang magagamit na kasangkapan); nililimita ng maliliit na sample at partikular-sa-gawain na setting ang generalizability; kayang lumihis ng kasiyahang iniulat ng sarili mula sa obhetibong pagganap; pagdepende sa mananaliksik at sa disenyo ng gawain.

## Mga karaniwang maling kuru-kuro

**"Magandang sistemang pang-edukasyon ang isang magagamit na sistema."** Tinutugunan ng pananaliksik sa usability ang interaksyon ng tao at sistema, hindi ang mga kinalabasan ng pagkatuto, at naghihiwalay ang dalawa sa parehong direksyon: kayang iwanan ang isang makapangyarihan sa pedagohiya na kasangkapan dahil nakakayamot ito, at walang kayang ituro ang isang walang-friction na kasangkapan. Paunang kundisyon para sa paggamit ang kagaanan, hindi ebidensya na sulit ang paggamit.

**"Gawaing pagpapakintab ang usability sa dulo ng development."** Isang pamilya ito ng mga pamamaraan na may pangunahing teknik — obserbasyon, task analysis, think-aloud, heuristic review — na humuhubog sa disenyo kaysa tumatapos dito. Ang pagtuklas ng friction pagkatapos maayos ang [[pedagogy|pedagohiya]] ay kadalasang nagbubunga ng alinman sa muling pagdidisenyo ng interface sa paligid ng problema o pag-abandona sa kasangkapan.

**"Kulang sa motibasyon ang mga mag-aaral na umabandona sa isang kasangkapan."** Kadalasan, ang pag-abandona ay ang tamang pagbasa ng gumagamit sa isang gastos sa interaksyon na hindi kailanman sinukat ng taga-disenyo. Dahil walang epekto ang kasangkapang walang gumagamit, ang rate ng pag-abandona ay isang kinalabasang pang-edukasyon sa sarili nitong karapatan.

**"Pareho ang usability testing at pagsukat ng pagkatuto."** Iba't ibang tanong ang sinasagot nila at walang isa ang kapalit ng isa; ang mode ng kabiguan ay ituring ang alinman sa kanila bilang sapat para sa adopsyon.
