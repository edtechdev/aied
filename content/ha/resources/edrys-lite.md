---
title: "edrys-Lite"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/edrys-lite"
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: resource
summary: "Buɗaɗɗen aji na dakin gwaji na nesa da ke gudana a cikin burauza: ɗalibai suna shiga ta hanyar haɗi, suna raba kayan aiki na gaske a tasha, kuma suna aiki tare a cikin ɗakuna, tare da uwar garken ci gaba ta gida da ke ba wakilin AI damar gina dakin gwajin da wakilin mai ba da shawara ya amsa wa ɗalibai a lokacin."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---
*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

**edrys-Lite** aji ne na dakin gwaji na nesa da ke gudana gabaɗaya a cikin burauza. [[teacher-role|Malami]] yana rubuta aji a matsayin fayil ɗin `lab.yml` da ke ambaton ɗakunansa, tashoshinsa da modulolinsa; ɗalibai suna buɗe hanyar haɗi, kuma wanda ke riƙe da tashar yana raba kayan aiki na gaske — Arduino, mutum-mutumi, naʼurar serial — da kowa a cikin ɗakin ta hanyar haɗin peer-to-peer. Babu wani abu da za a shigar a uwar garke, babu ajiyar bayanai, kuma babu asusu: asalin mutum maɓalli ne da aka ƙirƙira a cikin burauza, kuma ana daidaita yanayin aji da CRDT don ɗalibai biyu da ke gyara lamba ɗaya kada su rinƙa shafe juna.

Inda cibiyar sadarwa ta toshe WebRTC, aji zai iya komawa zuwa hanyar watsawa ta WebSocket maimakon haka, wanda shi ne kawai ɓangaren kayan aiki da cibiya za ta iya buƙatar gudanarwa da kanta.

## Abin da za ka iya yi da shi

**Tasha** shafi ne na burauza da aka haɗa da kayan aiki. **Ɗaki** yana tara ɗalibai kuma ana iya motsa shi, raba shi zuwa rukunoni, ko kulle shi don malami kaɗai ke motsa mutane tsakaninsu. **Modul** fanni ne — edita, tasha, mai zana serial, filin bidiyo, tambaya — kuma moduloli suna magana da juna ta wata ƙaramar API ta lokaci ɗaya, don haka ana iya ganin awo daga tasha a cikin jadawalin ɗalibi kuma lambar ɗalibi za ta iya gudana a allon tashar. Aikin yana kawo ɗakin karatu na moduloli da samfuran dakin gwaji: tsarin da aka saka a ciki don kwas na TU Bergakademie Freiberg, mutum-mutumin ROS2, farkon web-serial, samfurin Arduino Alvik.

Wannan yana mai da shi [[virtual-labs|dakin gwaji na nesa]] ga ajujuwa waɗanda suke da kayan aiki na gaske amma ba su da isassunsu, maimakon [[simulation|naʼurar kwaikwayo]]. Naʼurar tana zama ta gaske; abin da ke ƙaura zuwa yanar gizo shi ne teburin aiki, layin jira da ɗakin.

### Wakilai biyu

Aikin ya ƙara wani fanni na AI a ƙarshen 2026, kuma wakilai biyu ɗin ba su daidaita da juna da gangan.

**Wakilin malami** yana gudana a cikin uwar garken ci gaba ta gida (`edrys-dev`) kuma shi ne wakilin rubutun lambar ka — Claude Code ko Copilot — wanda aka haɗa ta MCP. Yana gyara `lab.yml` da modulolinka daga fannin hira da aka ajiye kusa da aji mai gudana, kuma yana iya karanta aji mai gudana: ɗakuna, masu amfani, wane modul ya aika wace saƙo, da kurakurai daga lambarka ka. Maɓallin "Execute" da ba a haɗa da kowa yana bayyana a matsayin saƙon da bai isa ba, maimakon tsammani daga tsarin saitin.

**[[pedagogical-agent|Wakilin mai ba da shawara]]** ana ba da shi ga ɗalibai da maɓalli a cikin sandar aji. Yana amsa tambayoyi game da dakin gwaji a cikin harshen ɗalibin, yana ba da alamu maimakon mafita, yana karanta `lab.yml` na yanzu da duk abin da moduloli a ɗakin wannan ɗalibin suka raba. `tutor.md` da ke kusa da fayil ɗin dakin gwaji yana jagorantar shi — "aiki na 2 ya shafi ƙimar jinkiri ne, kada ka ba da lambobin" — kuma ɗalibai ba sa taɓa samun wannan fayil ɗin.

Kowace tambaya tana buɗe wani tsari dabam ba tare da kayan aiki ba, babu uwar garken MCP kuma babu wani daga cikin saitunan ka, a cikin babban fayil mara komai, don haka ɗalibi ba zai iya isa ga fayilolinka ko shell ɗinka ta hanyar mai ba da shawara ba. Ga wakilan da ba su da maɓallin "babu kayan aiki" guda ɗaya, uwar garken tana kashe kowane kayan aiki sannan ta watsar da duk amsar da ta yi amfani da ɗaya ko da haka. Iyakoki suna aiki ga kowane ɗalibi a kowace awa da ga kowane aji, ana ɓoye hirar tsakanin burauza da shafin malami, kuma ana gaya wa ɗalibai cewa AI ne ke amsawa kuma malami na iya karanta hirar.

## Waɗanda ya ke wa

Kwasa-kwasan da suka riga suka mallaki kayan aiki kuma ba za su iya zaunar da kowa a kansa ba: tsarin da aka saka a ciki, mutum-mutumi, sarrafawa da naʼurori, da kuma sigar makarantar wannan matsala inda Arduino ɗaya ke hidimar aji. Har ila yau, ya ke wa masu ƙirƙira waɗanda ke son gina modulolin dakin gwaji maimakon wani dandali — modulolin ɓangarorin yanar gizo ne na yau da kullum, kuma fayil ɗin aji ɗan gajeren takardar YAML ne.

## Bayanai da gargaɗi

Manhajar kyauta ce a ƙarƙashin Mozilla Public License 2.0. **Wakilan ba su da kyauta a wannan maʼana**: kowace tambaya tana kashe kuɗi a kan duk asusun da wakilin ya shiga, kuma amsa aji a kan tsarin Claude na mutum ko [[generative-ai|ChatGPT]] na iya karya sharuɗɗansa, don haka aji yana buƙatar maɓallin API. Mai ba da shawara yana buƙatar Node.js 20 ko sabo da kuma wakilin rubutun lamba na gida, wanda ke nufin naʼurar malami ɓangare ne na aji — dole shafin ya kasance a buɗe yayin da ɗalibai ke aiki.

Iyakokin gaskiya ne. Mai ba da shawara ba ya iya ganin allon ɗalibi ko tasharsa, don haka yana neman su liƙa fitarwa. `tutor.md` ba wurin ajiyar sirri ba ne, domin ɗalibi mai himma na iya rinjayar mai ba da shawara ya maimaita shi. Duk wakilan biyu suna yin kuskure, kuma aikin ya faɗi haka: gwada dakin gwaji a matsayin ɗalibi a wata burauza ta biyu da farko, karanta duk lambar da wakili ya rubuta kafin ta gudana a tasha, kuma lura da tambayoyi a lokacin zama na farko.

An bayyana dandalin kanta a cikin wani babi na taro — Dietrich, Zug, Aubel da Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, a cikin Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, shafuffuka 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Wannan babi ba ya buɗe ga kowa, don haka duk abin da ke sama ya fito ne daga takardun aikin kansa, rumbunan ajiya da bulogi; taƙaitaccen bayaninsa yana kwatanta wannan gine-gine ɗaya — WebRTC don jigilar bayanai, Yjs don yanayin da aka rarraba, ƙirar mara uwar garke da aka yi jayayya da ita a matsayin haɓaka da juriya, da raba moduloli a matsayin OER.

## Me ya sa ya ke kusa da dakunan gwaji na kama-da-wane da na nesa

Ya kasance aiwatarwa ta zahiri na tsarin da wallafe-wallafe ke ci gaba da kwatantawa kuma ba safai ake ginawa: kayan aiki na gaske, isa daga nesa, ɗalibai da yawa a kan naʼura ɗaya, babu uwar garken da za a kula. Yana kuma ɗaukar [[pedagogy]] kamar yadda teburin dakin gwaji yake yi — aikin ƙira yana cikin fayil ɗin aji da ayyukan, ba a cikin dandalin ba — wanda shi ne gibin da [[meta-analysis-systematic-review|bita na ƙayyadadden iyaka]] kan dakunan gwaji na nesa ya ambata. Kuma yana sanya taimakon [[llm|LLM]] a inda wallafe-wallafen suka fi rauni, cikin zaman dakin gwaji maimakon gefensa, tare da rabuwa bayyananne tsakanin wakilin da ke ginawa da wakilin da ke taimakawa.
