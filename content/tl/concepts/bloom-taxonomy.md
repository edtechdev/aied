---
title: "Taksonomiya ni Bloom (Bloom's Taxonomy)"
created: "2026-12-14T14:30:00-05:00"
updated: "2026-12-14T14:30:00-05:00"
source_updated: "2026-11-26T03:25:00-05:00"
translation_of: "concepts/bloom-taxonomy"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
type: concept
research_method: [literature review]
confidence: high
foundations: [theories-and-frameworks, learning-design, curriculum-design, critical-thinking]
pedagogy: [learning-theories, metacognition, icap-framework, mastery-learning, scaffolding, inquiry-based-learning]
assessment: [assessment, automated-question-generation, automated-assessment, educational-measurement, formative-assessment, assessment-validity]
technology: [generative-ai, llm, machine-learning, educational-nlp]
methods: [quantitative-research, qualitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [learning-theories, critical-thinking, metacognition, icap-framework, tpack, mastery-learning, scaffolding, inquiry-based-learning, automated-question-generation, automated-assessment, educational-measurement, assessment-validity, formative-assessment, generative-ai, llm, machine-learning, cognitive-offloading, higher-ed, k-12, curriculum-design]
connected_articles: [austin-bloom-taxonomy-generative-ai-2026, bloom-aligned-educational-control-llms, bloom-classifier-ai-assisted-questions-2026, bloom-taxonomy-llm-item-classification-2026, cross-dataset-bloom-question-classification, hamzah-reusable-skill-files-assessment-generation-2026, llm-educational-question-cognitive-depth, luo-ibl-patterns-llm-bloom-2026, stewart-tag-question-categorization-competency-2026, student-cognitive-offloading-ai-higher-ed-2026, student-llm-use-ai-question-difficulty-data-science-2026]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Sintesis:** Dalawang magkaibang trabaho ang ginagawa ng Taksonomiya ni Bloom sa [[ai-education|AI sa edukasyon]], at ang paghahalo sa mga ito ang pinagmumulan ng karamihan ng argumento ng larangan tungkol dito. Bilang **instrumento ng klasipikasyon**, kinokodigo nito ang kognitibong antas ng mga aytem at ng output ng makina, at ipinapakita ng dumaraming gawa na marupok ang mga kodigong iyon: bumabagsak ang mga classifier na sinanay sa mga item bank na inayos ng tao kapag pinatakbo sa mga tanong na nalikha ng AI, halos wala sa empirikal na kahirapan ng isang aytem ang naipapaliwanag ng nilalayong antas, at katamtaman sa pinakamainam ang pagsang-ayon ng AI at ng faculty. Bilang **balangkas ng disenyo at pagkakasunod-sunod**, inaayos nito ang kognitibong pangangailangan, at dito ang [[generative-ai|generatibong AI]] ay nagtulak ng rebisyon kaysa pagreretiro — artefakto-unang recursion, binaligtad na mga pagkakasunod-sunod, at mga balangkas na sumusukat kung nag-iskapolda o nag-uikli ng landas ang tulong. Mas mabuting ituring ang taksonomiya bilang pinagsasaluhang bokabularyo na kailangang patunayan ang mga label kaysa hagdan na hinuhulaan ng mga baitang ang pagkatuto.

## Mga Tanong na Dapat Isaalang-alang

- Kapag nilalagyan mo ng label na "analyze" o "evaluate" ang isang tanong, anong ebidensya ang mayroon ka na ang mag-aaral na sumasagot dito ay talagang gumagawa ng kognitibong gawaing iyon?
- Kung kayang i-tag ng isang classifier ang antas ng Bloom ng isang aytem, may sinasabi ba ito tungkol sa kung gaano ito kahirap, o tungkol lamang sa kung paano ito isinaad?
- Nagsumite ang isang mag-aaral ng matatas na sanaysay na ginawa gamit ang AI. Aling antas ng Bloom ang pinapatunayan ng artefakto, at alin ang pinapatunayan ng proseso?
- Palaging ba ang "higher-order thinking" ang target, o kailangan munang dumaan sa mas mababang baitang ang pundasyonal na katatasan?
- Sino ang nagche-check ng output ng AI laban sa antas na idinisenyo ang gawain upang ilabas — ang mag-aaral, ang instruktor, o ang sistema?

## Panimula

Ang Taksonomiya ni Bloom ang pinakamalawak na ginagamit na bokabularyo sa paglalarawan ng kognitibong pangangailangan ng mga gawain sa pagkatuto, at sa AI sa edukasyon bihira itong neutral. Lumilitaw ito bilang coding scheme para sa isang assessment bank, bilang target na dapat maabot ng isang [[scaffolding|iskapolda]], bilang sukatan ng kayang likhain ng isang [[llm|malaking modelo ng wika]], at bilang minanang istrukturang sinasabing sinira ng [[generative-ai|generatibong AI]]. Inayos ng 1956 na taksonomiya ang mga layuning pang-edukasyon mula Remember hanggang Evaluate; binago ng 2001 na rebisyon nina Anderson at Krathwohl ang mga pangalan at pagkakasunod-sunod sa anim na antas na karaniwang tinutukoy ngayon — Remember, Understand, Apply, Analyze, Evaluate, Create. Ang pamilyar na piramide ay isang mas huling maikling biswal na representasyon, hindi bahagi ng alinman sa dalawang bersyon.

Ang kahalagahan ng konstrukto sa larangang ito ay nagmumula sa pagiging isang *pinagsasaluhang bokabularyo*. Ang panganib nito ay nagmumula sa pagtrato dito bilang isang *pagsukat*. Inilalarawan ng isang label ng antas ang kognitibong operasyon na nilalayong ilabas ng isang gawain; hindi nito inilalarawan ang operasyon na isinasagawa ng isang mag-aaral, ang kahirapan ng aytem, o ang kalidad ng resulta. Karamihan sa literatura ng panahon ng AI ay argumento tungkol sa alin sa tatlong bagay na iyon ang kayang dalhin ng isang label ng Bloom.

## Dalawang trabaho: instrumento ng klasipikasyon at balangkas ng disenyo

Ang unang trabaho ay instrumental. Ginagamit ng mga mananaliksik at sistema ang taksonomiya upang i-code ang mga aytem at output sa malaking sukat: isang assessment bank na naka-tag ayon sa antas, mga tanong ng isang modelo na pinagsunod-sunod ayon sa antas na tila hinihingi ng mga ito, ang delegadong gawain ng isang mag-aaral na inuri ayon sa kognitibong operasyong isinuko. Ito ang trabahong pinakamahirap na sinubok, at ang mga resulta ay nagpapabigat ng loob.

Ang ikalawang trabaho ay arkitektural. Inaayos ng taksonomiya ang hinihiling sa mga mag-aaral na gawin, kaya hinuhubog nito ang [[curriculum-design|kurikulum]], pagkakasunod-sunod ng mga gawain at [[rubrics|mga rubrik]]. Dito ang tanong ay hindi kung tumpak ang mga label kundi kung tama ang pagkakasunod-sunod — at kung nananatili pa ito kapag kayang likhain ng makina ang artefakto sa tuktok ng pagkakasunod-sunod. Nagkakaiba ang pagkabigo ng dalawang trabaho: nabibigo ang isang instrumento ng klasipikasyon kapag hindi nakaligtas ang mga label nito sa pakikipagtagpo sa tunay na mga aytem; nabibigo ang isang balangkas ng disenyo kapag hindi na nito inilalarawan kung paano nangyayari ang pagkatuto.

## Si Bloom bilang instrumento ng klasipikasyon sa AIED

Ang awtomatikong klasipikasyon ng Bloom ay isang establisadong subfield na may buhay na problema sa heneralisasyon. Mahusay sa loob ng distribusyon ang mga modelong sinanay sa mga item bank na inayos at isinulat ng tao at mahina sa labas nito. Isang classifier na may macro F1 na 0.88 sa sarili nitong bank ang bumagsak sa 0.48 at 0.20 sa dalawang set ng tanong na nalikha ng AI. Inuugnay ng mga may-akda ang pagkawala sa halos kawalan ng tahasang Bloom trigger verb sa nalikhang teksto kaysa sa laki ng modelo: may average na mas maraming salita ang mga nalikhang aytem (18.2 laban sa 9.3) at nagbabahagi lamang ng median na 10.5% ng kanilang trigger verb sa curated na corpus ([[bloom-classifier-ai-assisted-questions-2026|Castanares et al., 2026]]). Ganoon din ang kuwento ng cross-dataset na gawa: malaki ang pagbaba ng mga modelong supervised machine-learning at deep-learning sa hindi pa nakikitang dataset, samantalang ang [[llm|mga LLM]] na binigyan ng in-context na halimbawa at kursong-espesipikong action verb ay nanatiling matatag ([[cross-dataset-bloom-question-classification|Cross-dataset Bloom classification, 2026]]).

Limitado rin ang pagsang-ayon sa mga tao. Isang kasangkapan sa pagmamapa ng kurikulum na inilapat sa 62 tanong sa pharmacotherapy ay umabot sa 59.7% na pagsang-ayon sa mga tag ng faculty sa Taksonomiya ni Bloom (Cohen's κ = 0.57) — ang pinakamalakas sa apat na competency framework na sinubok, at katamtaman pa rin ([[stewart-tag-question-categorization-competency-2026|Stewart et al., 2026]]). Isang LLM na nagklasipika ng 265 aytem sa matematika ay sumang-ayon sa mga ekspertong koder nang patas lamang (κ = .22) at hinila ang mga aytem patungo sa bandang Apply/Analyze ([[bloom-taxonomy-llm-item-classification-2026|Altaweel & Moussa, 2026]]).

## Ano ang hinuhulaan at hindi hinuhulaan ng isang label ng antas

Ang pinakamatalas na natuklasan ay halos walang sinasabi sa iyo ang nilalayong antas ng Bloom tungkol sa pag-uugali ng isang aytem. Sa 265 apat-na-opsyon na aytem sa matematika mula sa sentralisadong pagsusulit, ipinaliwanag ng nilalayong antas ang wala pang 5% ng baryans sa empirikal na kahirapan (ε² = .043) at wala sa baryans sa diskriminasyon, samantalang ang klasipikasyon ng isang LLM ay sumang-ayon sa mga eksperto nang patas lamang ([[bloom-taxonomy-llm-item-classification-2026|Altaweel & Moussa, 2026]]). Nauulit ang pattern sa panig ng henerasyon: sa isang 10-linggong pag-aaral sa silid-aralan ng data science, ang nalikhang label ng kahirapan ay nagkorelasyon nang halos perpekto sa sarili nitong kasamang nalikhang antas ng Bloom ngunit wala talaga sa empirikal na kahirapan ([[student-llm-use-ai-question-difficulty-data-science-2026|An & Wang, 2026]]). Sinusundan ng mga label ang pagkakasabi na hiniling sa isang modelo, hindi ang pag-iisip na dapat gawin ng isang mag-aaral.

Kaya nabibilang ang taksonomiya sa tabi ng [[educational-measurement|pagsukat pang-edukasyon]] at [[assessment-validity|bisa]] kaysa sa loob ng mga ito. Ang kodigong Bloom ay isang pag-aangkin tungkol sa nilalayong kognitibong pangangailangan; kung nananatili ang pag-aangkin ay tanong ng pagsukat, at sinasabi ng ebidensya na kadalasan ay hindi.

## Si Bloom bilang balangkas ng disenyo at pagkakasunod-sunod

Ang trabaho sa disenyo ang nagluwal ng mas mabigat na argumento ng panahon ng AI. Ipinapangatuwiran nina Austin, Gulya at Kassorla na pinuputol ng [[generative-ai|generatibong AI]] ang palagay na pinagbabatayan ng paggamit ng taksonomiya sa [[assessment|pagtatasa]] — na ang isang tapos na produkto ay nagpapatunay ng pag-iisip na gumawa dito ([[austin-bloom-taxonomy-generative-ai-2026|Austin et al., 2026]]). Historikal ang kanilang pagbasa kasing dami ng teknikal: ang piramide ay isang maling pagbasa ng isang taksonomiyang hierarkikal ang layunin ngunit kailanman ay hindi iginuhit nang ganoon, at ang imahe ng hagdan ang nagpatingin sa produkto na parang patunay. Pinananatili ng kanilang mga tugon ang anim na antas at binabago ang pagkakasunod-sunod o ang pasukan. Nagsisimula sa Create ang binaligtad na Bloom at pababa, kaya pinakamataas ang pag-asa sa kasangkapan kung saan pinakakaunti ang maiche-check ng mag-aaral laban dito; ginagawang pangkalahatan ng UnBlooms ang hakbang tungo sa artefakto-unang recursion, kung saan ang masusuri na ebidensya ay ang pagtatanong, pag-angkop at direksyong inilalapat ng mag-aaral sa isang draft na ginawa ng makina.

Isang parallel na linya ang sumusukat nang direkta sa tanong ng disenyo. Itinuturing ng isang Bloom-aligned na balangkas para sa [[llm|mga LLM]] ang "kontrol na pang-edukasyon" bilang kakayahang panatilihin ang instruksyonal na layunin ng isang gawain habang inililipat ang kognitibong pangangailangan nito patungo sa mas matataas na antas — isang sukatan kung nag-iskapolda o nag-uikli ng landas ang tulong ([[bloom-aligned-educational-control-llms|Bloom-aligned educational control, 2026]]). Ginagamit ng iba ang mga antas nang analitikal: isang exploratory na pag-aaral ng mga mag-aaral na gumagana sa mga LLM sa isang [[inquiry-based-learning|nakabatay sa pagsisiyasat]] na gawaing pagsulat sa data science ang tumukoy ng labing-apat na pattern ng interaksyon na nakakalat sa mga kognitibong antas ([[luo-ibl-patterns-llm-bloom-2026|Luo et al., 2026]]), at natuklasan ng isang anim-na-modelong ebalwasyon na mahusay na bumubuo ang mga sistema ng mga aytem sa pag-alala ng katotohanan at mahina sa higher-order na aytem ([[llm-educational-question-cognitive-depth|Wang et al., 2026]]).

## Mga implikasyon para sa praktika

- **Mga instruktor.** Lagyan ng label ang isang gawain ayon sa dapat gawin ng mga mag-aaral, pagkatapos ay suriin ang label laban sa aktwal nilang pagganap. Mas madalang magkasundo ang dalawa kaysa ipinahihiwatig ng bokabularyo.
- **Mga instruktor.** Kapag kayang gawin ng makina ang produkto, gradohan ang interogasyon: ano ang itinanong ng mag-aaral, ano ang binago nila, ano ang tinanggihan nila.
- **Mga taga-disenyo ng pagtatasa.** Subukan ang ilang aytem sa mga mag-aaral bago magtiwala sa isang nilalayong antas, at subukan ang anumang classifier sa mga aytem mula sa sarili mong kurso kaysa sa bank na pinagkabitan nito.
- **Mga namumuno sa programa.** Panatilihin ang anim na antas bilang bokabularyo para sa pagkakasunod-sunod at ituring ang order bilang desisyon sa disenyo: may katwiran ang pagsisimula sa Create kapag kayang likhain ng isang kasangkapan ang draft.
- **Mga mananaliksik.** Iulat ang pagganap sa labas ng distribusyon para sa anumang classifier na inilathala ninyo, at i-code ang delegadong gawain ayon sa antas bilang pag-uugali kaysa pagkatuto ([[student-cognitive-offloading-ai-higher-ed-2026|Piatnitckaia et al., 2026]]).

## Saan manipis ang ebidensya

- **Gumagamit ang mga pag-aaral ng classifier ng iisang item bank.** Malakas ang mga natuklasan sa paghina sa loob ng kanilang mga pag-aaral at hindi pa naulit sa maraming dominyo ng paksa.
- **Mula sa matematika ang natuklasan sa kahirapan.** Ang wala pang 5% ng baryans na naipaliwanag sa 265 apat-na-opsyon na aytem ay matalas na resulta mula sa isang sistema ng pagsusulit, hindi isang pangkalahatang batas tungkol sa bawat disiplina.
- **Wala pang design trial.** Ang mga binaligtad na order, artefakto-unang recursion at Bloom-aligned na kontrol ay pinagtatalunan o ipinapakita sa iisang kaso; wala sa mga ito ang inihambing sa isang kursong nakasunod sa kinaugaliang pagkakasunod-sunod.
- **Sinusukat ng mga pag-aaral ng pagsang-ayon ang mga hukom, hindi ang mga mag-aaral.** Ang katamtamang inter-rater agreement ay nagsasabi na pinagtatalunan ng mga eksperto ang mga label; wala itong sinasabi tungkol sa ginagawa ng mga mag-aaral sa gawain.

## Mga karaniwang maling kuru-kuro

**"Sinasabi sa iyo ng isang label ng Bloom kung gaano kahirap ang isang aytem."** Sa 265 aytem sa matematika, ipinaliwanag ng nilalayong antas ang wala pang 5% ng baryans sa kahirapan. Inilalarawan ng isang label ang nilalayong kognitibong pangangailangan, hindi ang empirikal na pag-uugali.

**"Ang taksonomiya ay isang piramide, at umaakyat ito sa pagkatuto."** Ang piramide ay isang mas huling maikling biswal na representasyon; wala sa 1956 na orihinal o sa 2001 na rebisyon ang iginuhit bilang isa, at ang argumento ng panahon ng AI ay tiyak na hindi na nagpapatunay ang isang tapos na produkto sa tuktok ng pag-akyat.

**"Kayang klasipikahin ng AI ang kognitibong antas nang maaasahan ngayon."** Hindi nakakaligtas ang pagganap ng classifier sa loob ng distribusyon kapag nagbago ang pinagmulan ng aytem, at katamtaman sa pinakamainam ang pagsang-ayon ng AI at faculty sa tunay na question bank (κ = 0.57 sa pinakamalakas na kaso).

**"Ginagawang lipas ng generatibong AI ang Taksonomiya ni Bloom."** Ginagawa nitong hindi mapanindigan ang isang *paggamit* dito — ang pagbasa sa produkto bilang patunay ng proseso. Bilang pinagsasaluhang bokabularyo para sa nilalayong pangangailangan, at bilang bagay na kailangang patunayan, ito pa rin ang karaniwang sanggunian ng larangan.
