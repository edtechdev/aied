---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Darasa la maabara ya mbali lenye chanzo huria linaloendeshwa kabisa kwenye kivinjari: wanafunzi hujiunga kwa kiungo, hushiriki vifaa halisi kwenye kituo, na kufanya kazi pamoja katika vyumba, pamoja na seva ya uendelezaji ya ndani inayomruhusu wakala wa AI kujenga maabara na wakala mkufunzi kuwajibu wanafunzi wakati wa maabara."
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
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa.*

**edrys-Lite** ni darasa la maabara ya mbali linaloendeshwa kabisa kwenye kivinjari. [[teacher-role|Mwalimu]] huandika darasa kama faili la `lab.yml` linalotaja vyumba, vituo na moduli zake; wanafunzi hufungua kiungo, na yeyote anayeshikilia kituo hushiriki vifaa halisi — Arduino, roboti, chombo cha mfululizo — na kila mtu ndani ya chumba kupitia muunganisho wa rika-kwa-rika. Hakuna cha kusakinisha kwenye seva, hakuna hifadhidata, na hakuna akaunti: utambulisho ni jozi ya funguo inayozalishwa kwenye kivinjari, na hali ya darasa husawazishwa kwa CRDT ili wanafunzi wawili wanaohariri msimbo mmoja wasiandikiane juu.

Pale mtandao unapozuia WebRTC, darasa linaweza kugeukia relay ya WebSocket badala yake, na hiyo ndiyo sehemu moja ya miundombinu ambayo taasisi inaweza kuhitaji kuiendesha yenyewe.

## Unachoweza kufanya nacho

**Kituo** ni kichupo cha kivinjari kilichounganishwa na maunzi. **Chumba** huweka wanafunzi katika makundi na kinaweza kuhamishwa, kugawanywa katika vikundi vidogo, au kufungwa ili mwalimu pekee awe anayeweza kuhamisha watu kati yao. **Moduli** ni kidirisha — kihariri, terminal, kichoro cha data ya mfululizo, uso wa video, jaribio — na moduli huzungumza na nyingine kupitia API ndogo ya wakati halisi, hivyo vipimo vya kituo vinaweza kuonekana kwenye chati ya mwanafunzi na msimbo wa mwanafunzi unaweza kuendeshwa kwenye bodi ya kituo. Mradi unatoa maktaba ya moduli na violezo vya maabara: mifumo iliyopachikwa kwa kozi ya TU Bergakademie Freiberg, robotiki ya ROS2, kianzio cha web-serial, na kiolezo cha Arduino Alvik.

Hii inakifanya kuwa [[virtual-labs|maabara ya mbali]] kwa madarasa ambayo kwa kweli yana maunzi lakini hayana ya kutosha, badala ya [[simulation|kiiga]]. Vyombo hubaki halisi; kinachohamia mtandaoni ni benchi, foleni na chumba.

### Mawakala wawili

Mradi uliongeza tabaka la AI mwishoni mwa 2026, na mawakala hao wawili wameundwa kwa makusudi kutofanana.

**Wakala mwalimu** huendeshwa kwenye seva ya uendelezaji ya ndani (`edrys-dev`) na ni wakala wako mwenyewe wa uandishi wa msimbo — Claude Code au Copilot — aliyeunganishwa kupitia MCP. Huhariri `lab.yml` na moduli zako kutoka paneli ya gumzo iliyowekwa kando ya darasa linaloendelea, na anaweza kusoma darasa linaloendesha: vyumba, watumiaji, moduli ipi ilituma ujumbe gani, na hitilafu kutoka msimbo wako mwenyewe. Kitufe cha “Execute” ambacho hakijaunganishwa na chochote huonekana kama ujumbe ambao haukufika kamwe, badala ya kubahatisha kutokana na usanidi.

**[[pedagogical-agent|Wakala mkufunzi]]** hutolewa kwa wanafunzi kwa kitufe kwenye upau wa darasa. Hujibu maswali kuhusu maabara kwa lugha ya mwanafunzi, akitoa vidokezo badala ya majibu, akisoma `lab.yml` ya sasa na chochote kinachoshirikiwa na moduli katika chumba cha mwanafunzi huyo. Faili la `tutor.md` kando ya faili la maabara humuelekeza — “zoezi la 2 linahusu thamani za ucheleweshaji, usitoa namba” — na wanafunzi hawapokei faili hilo kamwe.

Kila swali huanzisha mchakato tofauti usio na zana, usio na seva za MCP na usio na mipangilio yako yoyote, katika folda tupu, hivyo mwanafunzi hawezi kufikia faili zako au shell yako kupitia mkufunzi. Kwa mawakala wasio na kitufe kimoja cha “hakuna zana”, seva huzima kila zana na kutupa jibu lolote lililotumia zana hata hivyo. Mipaka ya kasi hutumika kwa kila mwanafunzi kwa saa na kwa kila darasa, gumzo husimbwa kwa siri kati ya kivinjari na kichupo cha mwalimu, na wanafunzi huambiwa kwamba AI ndiye anayejibu na kwamba mwalimu anaweza kusoma mazungumzo.

## Ni kwa nani

Kozi ambazo tayari zinamiliki vyombo na haziwezi kumkalisha kila mtu mbele yake: mifumo iliyopachikwa, robotiki, udhibiti na vipimo, na toleo la shule la tatizo hilo hilo ambapo Arduino moja huhudumia darasa zima. Ni kwa ajili ya watengenezaji wanaotaka kujenga moduli za maabara badala ya jukwaa pia — moduli ni komponenti za wavuti za kawaida, na faili la darasa ni hati fupi ya YAML.

## Vidokezo na tahadhari

Programu ni bure chini ya Mozilla Public License 2.0. **Mawakala si bure kwa maana hiyo hiyo**: kila swali hutumia mikopo kwenye akaunti yoyote ambayo wakala ameingia, na kujibu darasa kwa kifurushi cha kibinafsi cha Claude au [[generative-ai|ChatGPT]] kunaweza kuvunja masharti yake, hivyo darasa linahitaji ufunguo wa API. Mkufunzi anahitaji Node.js 20 au zaidi na wakala wa uandishi wa msimbo wa ndani, ambayo inamaanisha mashine ya mwalimu ni sehemu ya darasa — kichupo lazima kibaki wazi wakati wanafunzi wanafanya kazi.

Mipaka hii imeelezwa kwa uaminifu. Mkufunzi hawezi kuona skrini au terminal ya mwanafunzi, hivyo huwaomba kubandika matokeo. `tutor.md` si hifadhi ya siri, kwa sababu mwanafunzi mkaidi anaweza kumshawishi mkufunzi kuirudia. Mawakala wote wawili hufanya makosa, na mradi unasema hivyo: jaribu maabara kama mwanafunzi kwenye kivinjari cha pili kwanza, soma msimbo wowote ulioandikwa na wakala kabla haujaendeshwa kwenye kituo, na angalia maswali wakati wa vipindi vya kwanza.

Jukwaa lenyewe limeelezwa katika sura ya mkutano — Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, katika Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, kur. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Sura hiyo haipatikani kwa ufikiaji huria, hivyo yote yaliyo juu yanatoka kwenye hati, hazina na blogu za mradi wenyewe; muhtasari wake unaeleza usanifu huo huo — WebRTC kwa usafirishaji, Yjs kwa hali iliyosambazwa, usanifu usio na seva unaotolewa kama hoja ya upanuzi na ustahimilivu, na kushiriki moduli kama OER.

## Kwa nini inastahili kuwa kando ya maabara pepe na za mbali

Ni utekelezaji halisi wa mpangilio ambao fasihi huendelea kuueleza na mara chache kuujenga: vyombo halisi, ufikiaji wa mbali, wanafunzi kadhaa kwenye kifaa kimoja, na hakuna seva ya kuitunza. Pia hubeba [[pedagogy|ufundishaji]] kama benchi la maabara linavyofanya — kazi ya ubunifu iko kwenye faili la darasa na kwenye kazi, si kwenye jukwaa — na hilo ndilo pengo ambalo [[meta-analysis-systematic-review|mapitio ya upeo]] kuhusu maabara za mbali hulitaja. Na huweka msaada wa [[llm|LLM]] mahali fasihi ilipo nyembamba zaidi, ndani ya kipindi cha maabara badala ya kando yake, kwa mgawanyo wazi kati ya wakala anayejenga na wakala anayesaidia.
