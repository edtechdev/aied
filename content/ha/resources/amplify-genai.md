---
title: "Amplify GenAI"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/amplify-genai"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: resource
summary: "Ɗandalin AI mai ƙirƙira na kamfani daga Vanderbilt mai lasisin MIT, wanda ake girka a cikin asusun AWS na cibiyar kanta: mataimaka na musamman bisa takardun gida, amsoshi da aka ƙarfafa da dawo da bayanai, rabawa a faɗin ƙungiya, da lissafin kuɗi har zuwa matakin saƙo ɗaya."
url: https://www.amplifygenai.org/
source_code: https://github.com/gaiin-platform
author: "Vanderbilt University (gaiin-platform)"
author_url: https://www.vanderbilt.edu/agi/platforms/amplify/
resource_type: [developer tool, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source, rag]
audience: [administrators, instructors, faculty developers, educational technology developers]
level: [higher ed]
connected_resources: [mindrouter]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [rag, open-source, edtech-platform, governance]
---

*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

Amplify [[generative-ai|AI mai ƙirƙira (GenAI)]] shi ne kishiyar zaɓi ga lasisin dandali na kasuwanci a faɗin harabar: cibiyar ce ke gudanar da dandalin da kanta, a cikin asusun Amazon Web Services nata, kuma tana biyan abin da ta yi amfani da shi. Vanderbilt ta gina shi don alʼummarta, ta sake shi a ƙarƙashin MIT a cikin ajiya uku, kuma yanzu tana ba da shi ga wasu ƙungiyoyi a matsayin madadin kwangilolin kamfani na kowane kujera, bisa hujjar cewa ɓangaren da ya fi tsada ya kamata ya kasance models ne maimakon adadin kujeru.

## Abin da za ka iya yi da shi

Masu amfani suna gina mataimaka na musamman ta hanyar ɗora takardu ko haɗa tushen bayanai, kuma mataimakan suna amsa da [[rag|ƙirƙira da aka ƙarfafa da dawo da bayanai]] bisa wannan kayan maimakon daga horo na gama gari shi kaɗai. Ana iya raba mataimaka a faɗin ƙungiya, a haɗa su cikin tattaunawa ɗaya, a ba su samfuran prompt; dandalin kuma yana ƙirƙirar fayilolin PowerPoint da Word, zane-zane da [[visualization|kallon bayanai]]. Masu gudanarwa suna samun abin da hidima ta raba take buƙata: lissafin kuɗi har zuwa matakin saƙo, iyakoki ga kowane mai amfani, manyan fayiloli da wuraren aiki, da SSO, duk a cikin girke-girken da cibiyar ke sarrafawa.

Shawarar ƙira da ta fi muhimmanci ga [[higher-ed|kwaleji]] ita ce tsarin lissafin kuɗi. Vanderbilt ta ba da rahoton cewa da masu amfani 1,300 na gwaji, kuɗin kowane mai amfani ya kai kusan \$3 a wata haɗe da AWS, kuma rabin waɗannan masu amfani sun cinye ƙasa da \$1 a wata a cikin tokens. Jamiʼar tana gabatar da waɗannan alkaluma a matsayin nazarin lamari, ba maʼaunin da aka duba ba. Biyan kuɗi bisa amfani yana ba da lada ga harabar da tsiraru na masu amfani ke yin yawancin aikin, wanda shi ne sifar da aka saba na karɓar AI, kuma yana sa tambayar ofishin kuɗi ("nawa ne wannan ke kashewa ga kowane ɗalibi?") ta sami amsa daga rikodin maimakon daga kwangila.

## Ga wa aka yi shi

IT na tsakiya da ofisoshin CIO waɗanda suka riga suna gudanar da ayyuka a AWS kuma suna son madadin da alʼumma ke tallafa wa maimakon mataimakin kasuwanci; malamai waɗanda ke buƙatar mataimaka da suka dogara da kayan kwas ba tare da aika su zuwa samfurin mabukaci na mai siyarwa ba; da cibiyoyin da ke son wuri guda don ganin abin da mutane ke yi da models. Domin ana girka shi cikin asusun cibiyar kanta, tambayar wurin zama na bayanai tana samun amsa daga girke-girken maimakon daga alƙawarin mai siyarwa.

## Bayanai da gargadi

Kyauta ga lasisi, ba kyauta ga gudanarwa ba: cibiyar tana biyan AWS da masu ba da models. Zaɓin model yana bi ta Amazon Bedrock (Anthropic, Mistral) ko OpenAI da Microsoft Azure, kuma ba a aiwatar da gudanar da naka models na gida ba. Aikin ya bayyana sarai cewa ba zai iya tallafa wa girke-girken mutum ɗaya ba kuma yana mayar da ƙungiyoyi zuwa abokan kasuwanci, don haka kuɗin da ake tsammani ya haɗa da maʼaikata ko ɗan kwangila. Girke-girke ne na ajiya uku (gaba, baya, kayan aiki) mai taurari kaɗan maimakon dubbai, kuma kwatancen kuɗi da ke sama gogewar Vanderbilt ce kanta maimakon bincike mai sarrafawa. Cibiyoyin da suka fi son ajiye inference a kan kayan aikin da suka mallaka ya kamata su duba [MindRouter](/aied/resources/mindrouter/) kuma su karanta su biyun tare: Amplify matakin aikace-aikace ne a kan models na mai siyarwa, MindRouter kuwa ƙofa ce a kan GPU naka.
