---
title: "Code Viva"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/code-viva"
source_updated: "2026-11-04T17:55:00-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: resource
summary: "Kayan aiki na burauza kyauta wanda ke gudanar da rubutaccen siga mai ƙayyadadden lokaci na kare lambar da baki ga kowane ɗalibi a kwas ɗin shirye-shirye, yana ba da shawarar maki tare da kawo hujja domin malami ya amince."
url: https://code-viva.hintwise.org/
author: "Code Viva"
author_url: https://code-viva.pisan.me/
resource_type: [assessment instrument, application]
access: [free]
last_verified: "2026-11-04"
foundations: [academic-integrity]
assessment: [oral-assessment, process-oriented-assessment]
discipline: [cs education]
audience: [instructors]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [oral-assessment, process-oriented-assessment, academic-integrity, cs-education]
---
*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

Code Viva yana gudanar da rubutaccen siga mai ƙayyadadden lokaci na [[oral-assessment|viva]] ga kowane ɗalibi a kwas ɗin shirye-shirye, kusan minti goma sha biyar zuwa ashirin kowanne, ba tare da malami a ɗakin ba. Yana karanta lambar da ɗalibi ya ƙaddamar da tarihin commit, yana rubuta tambayoyi huɗu zuwa shida game da ayyukan ɗalibin da kansa, sunaye da commit, sannan yana ba kowane ɗalibi hanyar haɗi ta sirri da zai amsa daga gare ta.

## Abin da za ka iya yi da shi

Ana samun abubuwan da aka ƙaddamar daga fitarwar Gradescope, zip ɗin sauke na Canvas, zip ɗin babban fayil ga kowane ɗalibi, ko GitHub Classroom tare da alamar karanta. Malami yana saita tsawon zama, adadin tambayoyi da ƙayyadadden lokaci, yana yi wa lokacin da aka ƙara alama daga 1.25x zuwa 3x, kuma yana karanta, gyara ko musanya tambayoyin da aka ƙirƙira kafin aika hanyoyin haɗi. Tambayoyin sun haɗa da tushen recursion, kariyar yanayin iyaka, zaɓin tsarin bayanai, sunayen masu canji da ba su bayyana ba, girma da bin diddigin aiwatarwa, jimloli daga takardar ƙayyadaddun aikin, da tsarin commit kamar commit ɗaya mai yawan fayiloli ko na tsakiyar dare. Amsoshi suna dawowa a matsayin lambar amsa, kuma allon dubawa yana nuna kowane rubutun amsa tare da shawarar maki 0 zuwa 3 da jimlolin da ta dogara a kansu, da jerin tuta da aka jera bisa yawan da tattaunawa ta zama dole. Ana fitar da sakamako zuwa CSV, kuma kwas ɗin demo goma sha ɗaya suna ba mai karatu damar gwada dukan tsarin a kan bayanan ƙirƙira.

## Waɗanda ya dace da su

Malaman kwas ɗin shirye-shirye waɗanda suke son shaida cewa ɗalibi zai iya bayyana lambarsa, kuma waɗanda suka fi son yin magana da jerin ɗalibai kaɗan fiye da dukansu; tambayoyin commit suna mai da shi wani nauʼi na [[process-oriented-assessment|kimantawa mai mayar da hankali kan tsari]].

## Bayanan lura da gargaɗi

Komai yana gudana a cikin burauza: kwas ɗin yana cikin ajiyar gida tare da fitarwa ta JSON, tambayoyi suna tafiya a ɓangaren hanyar haɗi da burauzoci ba sa aikawa ga sabar, kuma amsoshi suna dawowa ne kawai a matsayin lambobin da ɗalibai suka zaɓa su aika, don haka babu bayanan ɗalibi da ke isa ga wani ɓangare na uku. Mai ƙirƙirar tambayoyi yana dogara ne kan ƙaʼidoji maimakon kan samfuri. A bisa bayanin kayan aikin da kansa, mai karanta lambarsa na duba ne kawai ta hanyar hasashe, don haka tsari mai ban mamaki ko macros na iya ɓoye aiki, kuma maki na iya ba da lada ga sanin kalmomi maimakon fahimtar lambar, wanda shi ne dalilin da ya sa maki shawara ce da malami ke amincewa da ita, da kuma dalilin da ya sa yake ba da shawarar a ci gaba da sa maʼauni ya kasance maras nauyi. Ba a wallafa wata lasisi ko maʼajiyar tushe ba, kuma saboda hanyoyin haɗi suna ɗauke da tambayoyin suna kai ga ƙananan kilobytes, tsawon da zai iya naɗewa a cikin akwatin saƙon tsarin kula da koyo.
