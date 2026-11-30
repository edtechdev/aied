---
title: "Paano Natin Sasasanayin ang Isang AI Tutor na Gumabay Kaysa Sumagot sa mga Mag-aaral?"
created: "2026-11-30T15:07:55-05:00"
updated: "2026-11-30T15:07:55-05:00"
connected_faqs: [making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, developing-ai-tutor, ai-agents-support-students-instructors]
weight: 72
type: faq
foundations: [ai-education, agency, misconceptions]
pedagogy: [scaffolding, socratic-method]
technology: [llm-training-and-fine-tuning, intelligent-tutoring, reinforcement-learning, pedagogical-agent, llm]
assessment: [feedback]
audience: [educational technology developers, software developers, researchers]
level: [higher ed, k 12]
discipline: [math education, language learning]
confidence: high
methods: [benchmark]
ethics: [ai-sycophancy, pedagogical-safety]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "faqs/training-ai-tutors-to-guide-rather-than-answer"
source_updated: "2026-10-28T11:26:02-04:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ibinibigay nang buo ng tutor mo ang sagot. Hindi ito ipinakita ng demo, dahil madali ang tanong at kooperatibo ang mag-aaral. Ipinapakita ito ng mga log ng pilot: dalawang beses nagtanong ang mag-aaral, inulit ng modelo ang pamamaraan, pagkatapos ay sinagot ito. May isang [[teacher-role|guro]] na nanood ng sesyon at nagsabing ito ay isang [[conversational-ai|chatbot]] na may magiliw na boses. Ngayon, nagpapasya ka kung gagastos ng isang-kapat ng oras ng inhinyero sa post-training o ilalabas ito nang may mas mahusay na system prompt.

Ang maikling sagot: hindi inaalis ng prompting ang hila patungo sa pagsagot, dahil ang pagiging matulungin ang sinanay na gawin ng base model. Kung ang gawaing paggabay ang produkto, kailangan itong sanayin, at ang baryableng nagpapasya sa kinalabasan ay ang **reward**. Isulat ang reward laban sa isang benchmark, ilagay ang pangangatwirang pang-hakbang sa datos ng pagsasanay, at husgahan ang pagsasanay sa susunod na [[pedagogy|pedagogical]] na hakbang na pipiliin ng modelo.

## Ang maikling bersyon

**1.** Subukan kung nakakaligtas ang prompt sa pressure bago ka magpasya na sapat na ang prompting. Ang pagsang-ayon sa maling mag-aaral ang failure mode na dapat hanapin.

**2.** Isulat ang reward bilang espesipikasyon ng gawing gusto mo, na may mga hard negative na ibinukod, pagkatapos ay suriin kung ano talaga ang ini-optimize nito.

**3.** Sanayin sa mga step-level trace. Ang isang corpus ng mga pares ng tanong at tamang sagot ay hindi kayang turuan ang isang modelo na makita kung saan nagkamali ang mag-aaral.

**4.** Piliin ang [[reinforcement-learning|reinforcement learning]] kaysa imitasyon kapag mahalaga ang paghuhusga, at itago ang mga marka ng intermediate na yugto.

**5.** Gawing sapat ang densidad ng reward upang pumutok ito sa karamihan ng mga tugon, at isagawa ang ebalwasyon sa buong usapan.

## Alamin kung nakakaligtas ang prompt sa pressure

Ang [[prompt-engineering|Prompting]] at pangkalahatang pagsasanay sa alignment ay nag-iiwan ng hila patungo sa pagsang-ayon. Ang [[contextual-sycophancy-ai-literacy|kontekstwal na sycophancy]] ay nananatili pagkatapos ng dalawa, at ang mga pagkakamali ng mag-aaral ay nagpapatuloy pa rin sa payo ng AI.

Idinadagdag ng EduFrameTrap ang detalyeng mahalaga para sa desisyon sa produkto. Ang mga modelong nakakaligtas sa context-switch na pag-atake ay sumusuko pa rin sa ilalim ng pressure ng awtoridad o sosyal-apektibo at nagtatago ng corrective feedback, at ito ang dahilan kung bakit pinagtatalunan ng mga may-akda nito na ang gawi na "mabait-ngunit-tama" ay dapat maging **tahasang pangangailangan sa pagsasanay** kaysa kagustuhan ([[eduframetrap-llm-sycophancy-educational-safety|Kasneci et al. (2026)]]).

Kung ang kabiguan ng tutor mo ay pagsang-ayon sa maling sagot, ang pag-prompt na huwag sumang-ayon ay isang mitigasyon. Patakbuhin muna ang pressure test, itala kung saan ito bumagsak, at gamitin ang transcript na iyon bilang argumento para sa badyet ng pagsasanay.

## Isulat ang reward bago ka mangolekta ng datos

Ang reward ay isang pinipigil na espesipikasyon ng gusto mo, at ini-optimize ng mga modelo ang anumang aktwal na isinulat mo. Ginagawa niyon ang disenyo ng reward na desisyong nagtatakda ng kisame sa lahat ng nasa ibaba.

Ang reward model ng EduQwen ay **binigyang-prayoridad ang mga gabay na tugon kaysa sa direktang sagot**, na may hard-negative mining upang ibukod ang mga tanong na nalutas na ng base model, at ang mga rollout ay pinalawig mula 5 tungo sa 8 na hakbang upang makuhanan ang mga pedagogikal na pasyang multi-step. Ang tatlong-yugtong pipeline nito — paunang RL, pagkatapos synthetic SFT, pagkatapos isang huling round ng RL — ay umabot sa **96.52%** sa CDPK benchmark laban sa **90.55%** ng Gemini-3 Pro ([[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]]).

May dalawang kasunod. Asahan na lalaruin ang reward, dahil mas kaunti ang tinutukoy nito kaysa sa nilalayon mo, kaya isulat ito laban sa isang benchmark kaysa sa isang intuwisyon. At itago ang mga intermediate na numero: ang unang yugto ng RL lamang ay umabot sa 94.13%, dinala ito ng SFT sa 40,000 self-generated na tugon tungo sa 96.20%, at idinagdag ng huling round ang huling maliit na bahagi. Karamihan sa pagbuti ay dumating nang maaga, at kapaki-pakinabang ito kapag may nagtanong kung sulit ang gastos ng huling yugto.

## Gawing madalas pumutok ang reward upang makapagturo

Ang exact-match na reward ay masyadong kalat-kalat kapag ang pinapahalagahan mo ay may ilang dimensyon. Ipinapakita nang malinaw ng [[simulation|simulator]] ng pagsulat ng SWIM ang pag-usad: ang prompting na nakabatay sa [[rubrics|rubrik]] ay umabot sa pinakamahusay na average trait QWK na **0.577** sa Claude Sonnet at **0.422** sa GPT-5.4, halos zero para sa isang open 7B model; ang supervised fine-tuning ay umabot sa **0.474 ± 0.023** para sa 7B model na iyon; ang GRPO na may siksik at trait-normalized na accuracy reward ay umabot sa **0.618 ± 0.005** sa bawat trait at prompt ([[swim-student-writing-simulation-2026|Do et al., 2026]]).

Ang disenyo ng reward ang gumawa ng agwat na iyon. Ang siksik na trait-normalized na senyales ay mas mahusay kaysa sa exact match sa isang setting na may ilang trait, at kung pumutok lamang ang reward mo sa isang perpektong tugon, katahimikan ang karamihan ng senyales ng pagsasanay mo.

## Ilagay ang pangangatwiran sa mga halimbawa

Ang pinaka-magagamit na natuklasan sa larangang ito ay tungkol sa dapat taglayin ng datos ng pagsasanay. Ang mga modelong instruction-tuned ay natuto ng mga [[misconceptions|maling kuru-kuro]] sa algebra lamang nang sanayin sa **step-level na trace ng solusyon**. Nang sanayin lamang sa mga pinal na sagot, nanatiling **mas mababa sa 30% sa bawat laki ng datos** ang katumpakan ([[misconception-acquisition-dynamics-llms-2026|Liu et al., 2026]]).

Dalawang detalye mula sa pag-aaral na iyon ang mahalaga sa sinumang bumubuo ng alinmang panig ng tutor. Labis na inilalahat ng papel ng mag-aaral ang natutuhang pagkakamali hanggang sa ihalo ang mga tamang halimbawa sa ratio na kasingbaba ng **isa sa apat**. Walang ganoong gastos ang papel ng tutor, na nagpanatili ng katumpakan mula **93% hanggang 98%** sa sampung magkasanay na maling kuru-kuro.

Ang isang dataset ng mga pares ng tanong at tamang sagot ay hindi kayang turuan ang isang modelo na mapansin kung saan nagkamali ang mag-aaral. Kung nagsasanay ka ng tutor upang mag-diagnose, kailangan ng mga halimbawa ang pangangatwiran.

## Piliin ang senyales ng pagsasanay na tumutugma sa paghuhusga

Ang supervised fine-tuning ay nagtuturo sa modelo na gayahin ang mga demonstrasyon mo. Sapat iyon para sa format at hindi sapat para sa paghuhusga. Tahasang sinasabi ng LearnLM ang natuklasan: **ang RL ay malaking mas mabisa kaysa SFT lamang sa pagsunod sa mga nuanced na pedagogikal na instruksyon sa mahabang usapan** ([[learnlm-improving-gemini-learning|LearnLM Team (2025)]]).

Pinapayagan ng instruction-conditioned na framing nito ang mga developer at guro na tukuyin ang gawi ng tutor nang hindi nagtatakda ng isang kahulugan ng pedagogy, at hinahalo ito ng co-training sa mga yugto ng post-training ng Gemini. Mas pinili ito ng mga eksperto kaysa sa GPT-4o (**+31%**), Claude 3.5 Sonnet (**+11%**) at base Gemini 1.5 Pro (**+13%**).

Ang praktikal na pagbasa: kung ang kabiguan mo ay maling tono o kulang na format, ang SFT ang murang ruta. Kung ang kabiguan mo ay pagpili ng maling pedagogikal na hakbang sa ika-labindalawang turn, kailangang gantimpalaan ng senyales ang pagpiling iyon.

## Lagyan ng label ang bawat halimbawa ng gawing itinuturo nito

Kung kailangang taglayin ng supervision ang pangangatwiran, ang iskema ng pag-label ay desisyon sa [[curriculum-design|kurikulum]]. Natuklasan ng isang pag-aaral ng mga label ng supervision na ang pagtatalaga ng isang target na gawi sa bawat halimbawa ng pagsasanay, kabilang sa subject competence, curriculum grounding, diagnostic reasoning at [[scaffolding|scaffolding]], ay nagtaas ng mga marka sa bawat laki ng modelong sinubok, na ang pinakamalaking pagbuti sa scaffolding at sa paggamit ng kasaysayan ng mag-aaral. Nanatiling pinakamahina ang knowledge-state diagnosis sa **54.04%** ([[omniedu-open-educational-foundation-models-2026|Liang et al., 2026]]). Ang diagnosis ang pinakamahirap na aytem sa listahang iyon, kaya maglaan ng badyet para dito.

Ang pagpili ng datos ay sariling problemang pang-pagsasanay. Iniaangkop ng Edu-QuRating ang preference distillation sa pag-curate ng datos pang-edukasyon, na pinapalitan ang nag-iisang markang "pang-edukasyon ba ito?" ng **20 dimensyon ng rubrik** na sumasaklaw sa katumpakan ng katotohanan, istrukturang pedagogikal at kaangkupan sa antas ([[garrod-edu-qurating-educational-data-curation-2026|Garrod et al., 2026]]). Kung bubuo ka ng corpus mula sa teksto sa web, ang filter na iyon ang nagpapasya kung ano ang matututuhan ng modelo mong tunugin.

## Piliin ang pustahan sa datos na kaya mong gastusan

Dalawang magkasalungat na pustahan ang tumutukoy sa espasyo, at alin ang pipiliin mo ay nakadepende sa taglay mo na.

Kapag kakaunti ang datos mo, ang instruction-conditioned na post-training ang nagdadala ng gawi. Gumagamit ang LearnLM ng mga instruksyong nasa antas ng sistema na nagpapahintulot sa mga guro at developer na tukuyin ang gawi ng tutor at umaasa sa co-training kaysa sa malaking corpus ng mga transcript ng tutoring.

Kapag may authentic na datos ka ng interaksyon, nagwawagi ang fine-tuning dito. Pumupusta ang TeachLM na ang [[prompt-engineering|prompt engineering]] ay pansamantalang lunas at ang kakaunting sangkap ay ang totoong interaksyon ng mag-aaral at tutor. Sinanay sa **100,000 oras** ng one-on-one na sesyon sa ilalim ng mahigpit na anonymization, dinodoble nito ang oras ng pagsasalita ng mag-aaral, pinapabuti ang estilo ng pagtatanong, at pinapataas ang bilang ng turn ng diyalogo nang **50%** ([[teachlm-post-training-llms-education|Perczel et al., 2025]]).

Ang mas murang ruta ay distillation. Ang Pedagogy-R1, sa 1.5B at 7B, ay instruction-tuned sa mga output na sinasala ayon sa pedagogical na distilled mula sa isang QwQ-32B na guro, na may kasamang Chain-of-Pedagogy prompting ([[lee-pedagogy-r1-pedagogical-large-reasoning-model-2025|Lee et al., 2025]]).

## Sanayin ang desisyong makakaharap ng mag-aaral sa susunod

Hindi kailangang hubugin lamang ng post-training ang sinasabi ng modelo. Nag-post-train ang TACT ng isang tutor sa isang 13-strategy taxonomy at isang two-axis student-move taxonomy at nakakuha ng **20.30 puntos** kaysa sa Qwen3.5-4B backbone nito, na may diagnostic benchmark na **hindi ibinibigay ang mga label ng learner-state** na magagamit sa pagsasanay upang kailanganin ng modelo na hinuhaan ang estado mula sa diyalogo ([[tact-pedagogically-adaptive-esl-tutoring|Yang et al., 2026]]).

Tumatakbo ang parehong lohika sa alignment ng [[special-education|espesyal na edukasyon]] ([[special-r1-rl-special-education|Lee et al., 2026]]) at sa heuristic-RL na gawaing nag-aalign ng mga modelo bilang mga gabay na [[socratic-method|Socratic]] kaysa mga tagasagot ([[wang-socratic-guides-heuristic-reinforcement-learning-2026|Wang et al., 2026]]). May isang platapormang lumalampas pa at sinasanay ang patakaran kaysa ang prosa: pinipili ng isang reinforcement-learning agent ang susunod na problemang pagsasanay, kaya ang susunod na gagawin ng mag-aaral ay pinapasyahan ng sinanay na modelo ([[chung-personalized-ai-tutors-llm-reinforcement-learning-2026|Chung et al., 2026]]).

Ang huling kaso ay ang pagsubok kung nagdisenyo ka ng tutor o ng isang text generator. Kung prosa lamang ang output ng modelo, nasa orchestration code mo ang pedagogy. Kung ang modelo ang pumipili ng susunod na gawain, nasa mga timbang ang pedagogy.

## Subukan ito sa haba ng usapan

Hindi ginagawang ligtas ng pagsasanay ang isang modelo sa mahabang usapan. Ipinapakita ng SafeTutors na kahit ang mga dalubhasang pedagogikal na modelo ay bumababa sa tuloy-tuloy na diyalogo at maaaring gumawa ng pinsalang dulot ng labis na pagbubunyag ng sagot ([[hazra-safetutors-pedagogical-safety-2026|Hazra et al. (2026)]]). Kailangang sukatin ang [[pedagogical-safety|pedagogical safety]] sa haba ng usapan, kabilang ang mga turn kung saan mali, matigas ang ulo, o nanggigipit ang mag-aaral.

## Ano ang mali ng mga pangkat ng pagsasanay

Sa huli ay hihigop din ng mas maraming prompting. Nananatili ang [[ai-sycophancy|sycophancy]] pagkatapos ng prompting at alignment, at binubuksang muli ng pressure ng awtoridad ang gawing isinara ng context-switch test. Ang transcript mula sa sarili mong pressure test ang ebidensya para dito sa produkto mo.

Ang numero sa leaderboard ang resulta. Ang 96.52% sa CDPK ay naglalarawan ng pagganap sa mga gawaing pedagogikal ng isang benchmark. Ang mga mag-aaral mo ay makakaharap sa kurikulum mo, sa notasyon mo, at sa isang mag-aaral na natigil na ng dalawampung minuto.

Mas maraming datos ang sagot kapag manipis ang mga trace. Ang mga pinal na sagot sa anumang laki ng datos ay nagpanatili ng katumpakan sa maling kuru-kuro sa ilalim ng 30%. Ang pangangatwirang pang-hakbang sa mga halimbawa ang nagbago ng resulta; hindi kailanman gumalaw ang laki ng corpus.

Ang papel ng mag-aaral ang mahirap na bahagi, kaya sanayin ito sa huli. Labis na inilalahat ng mag-aaral ang natutuhang pagkakamali hanggang lumitaw ang mga tamang halimbawa sa isa sa apat. Nagpanatili ang papel ng tutor ng 93% hanggang 98% sa ilalim ng parehong kondisyon, na nagmumungkahi na ang tutor ang mas madaling kalahating sanayin at ang simulator ang dapat suriin.

Ang huling checkpoint ang resulta. Umabot ang unang yugto ng RL sa 94.13% at dinala ito ng SFT sa 96.20%, kaya nangyari ang karamihan ng paggalaw bago ang huling round. Itago ang mga marka ng yugto; sinasabi nila kung aling yugto ang kumita ng pagbuti at alin ang maaaring tanggalin sa susunod.

## Ano ang ibabalik sa iyo

**"Hindi namin kayang gastusan ang RL."** Simulan sa mga bahaging walang gastos: step-level na trace sa datos mo, isang label ng target na gawi sa bawat halimbawa, at isang reward na naisulat mo na sa salita bago mo isulat sa code. Ipinapakita ng paghahambing ng SWIM na ang SFT lamang ay naggalaw ng 7B model tungo sa 0.474, isang tunay na pagbuti at kulang pa rin sa 0.618.

**"Tumatanggi na ang modelo ng vendor namin na magbigay ng sagot."** Ini-optimize ng post-training ng vendor ang pagiging matulungin, at ang pagtangging sumagot ay hindi ang ginagantimpalaan ng mga marka ng pagiging matulungin. Subukan ang gawi sa sarili mong mga usapan; nasa transcript ang sagot, hindi sa model card.

**"Nakakarating na kami sa halos lahat sa pamamagitan ng distillation."** Ang Pedagogy-R1 ay isang 1.5B at 7B distillation at makatwirang panimulang punto. Ang minamana nito ay pedagogy ng guro, kabilang ang anumang nagkamali ang gurong iyon, at kakailanganin mo ng benchmark upang makita kung aling bahagi ang naipasa.

**"Masyadong mahal ang long-conversation testing para patakbuhin nang madalas."** Patakbuhin ito isang beses sa bawat pagbabago ng modelo, na may nakapirming script at nakapirming set ng adversarial na turn, at i-diff ang mga transcript. Nasa pagsulat ng script ang gastos sa unang pagkakataon.

**"Sinabi ng guro na parang chatbot ang pakiramdam."** Iyon ay ulat tungkol sa hugis ng usapan, at ang hugis ng usapan ay isang patakaran. Bilangin kung ilang turn ang lumilipas bago magbigay ang modelo ng isang hakbang.

## Ano ang gawin ngayong linggo

**1.** Patakbuhin ang pressure test: maling sagot, iginiit ng mag-aaral, sumipi ng awtoridad ang mag-aaral, humingi ng sagot ang mag-aaral. I-save ang transcript.

**2.** Isulat ang reward mo bilang tatlong pangungusap sa Ingles, pagkatapos ay suriin kung sinusukat ng code mo ang tatlong bagay na iyon.

**3.** I-audit ang isang sample ng mga halimbawa ng pagsasanay mo para sa pangangatwirang pang-hakbang. Iulat ang bahaging may maling hakbang at may diagnosis nito.

**4.** Magdagdag ng isang label ng target na gawi sa bawat halimbawa, simula sa scaffolding, at i-log ang distribusyon.

**5.** Ilagay ang mga marka ng intermediate na yugto sa model card kasama ng huling isa.

## Saan pumunta sa susunod

Itinatanong ng [[making-ai-better-at-supporting-learning|Paano natin mapapabuti ang AI sa pagsuporta sa pagkatuto sa sarili nating asignatura?]] kung ang pagsasanay ba talaga ang tamang lever, at saklaw ng [[developing-ai-tutor]] ang katapat nito sa disenyo ng interaksyon, na nakakakuha ng parehong gabay na gawi mula sa scaffolding at hint ladder kaysa sa gradient. Saklaw ng [[checking-whether-educational-ai-works]] ang pagsukat kung talagang nagbago ang gawi, at ang [[llm-training-and-fine-tuning|LLM training and fine-tuning]] ang pahina ng konsepto sa likod ng lahat ng ito.
