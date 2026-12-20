---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "W3C Verifiable Credentials के लिए एक ओपन-सोर्स वॉलेट, SDK और नेटवर्क, साथ में बैज जारी करने के लिए CLI और एजेंट स्किल, और एक MCP कनेक्टर जो Claude या ChatGPT को शिक्षार्थी के क्रेडेंशियल पढ़ने और सत्र-सारांश को सत्यापन-योग्य रिकॉर्ड के रूप में वापस सहेजने देता है।"
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "यह अंग्रेज़ी पेज का ऑटोमैटिक अनुवाद है और इसकी अभी तक किसी मूल भाषी ने समीक्षा नहीं की है।"
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*यह अंग्रेज़ी पेज का ऑटोमैटिक अनुवाद है और इसकी अभी तक किसी मूल भाषी ने समीक्षा नहीं की है।*

**LearnCard** Learning Economy Foundation का [[learner-identity|आजीवन अधिगम रिकॉर्ड]] बनाने का ओपन-सोर्स प्रयास है, जिसे संस्था के बजाय शिक्षार्थी स्वयं रखता है और जो [[lifelong-learning|आजीवन अधिगम]] को सक्षम करता है: वेब, iOS और Android पर एक वॉलेट ऐप, साथ में W3C Verifiable Credentials जारी करने के लिए एक SDK और नेटवर्क, आम तौर पर Open Badges 3.0, ताकि एक सिस्टम में दावा किया गया बैज जारीकर्ता को कॉल किए बिना दूसरे में सत्यापित हो सके।

## इसके साथ आप क्या कर सकते हैं

**जिसके पास ईमेल पता है उसे क्रेडेंशियल जारी करें।** प्रवाह है जारीकर्ता → क्रेडेंशियल → धारक → सत्यापनकर्ता। `send()` किसी प्रोफ़ाइल, DID, या Universal Inbox के ज़रिए ईमेल या फ़ोन पर पहुँचाता है, जो प्राप्तकर्ता को दावा-लिंक देता है; दावा करने पर क्रेडेंशियल उस DID के अंतर्गत एन्क्रिप्ट होकर रखा जाता है जिसे धारक नियंत्रित करता है। जारीकर्ता क्रेडेंशियल की स्थिति चिह्नित कर सकता है पर धारक के पास मौजूद डेटा की प्रति तक नहीं पहुँच सकता।

**AI सहायक को शिक्षार्थी का असली रिकॉर्ड दें।** `https://mcp.learncard.ai/` पर MCP कनेक्टर Claude (Pro या इससे ऊपर) या ChatGPT (Plus या इससे ऊपर) को सहमति से शिक्षार्थी के क्रेडेंशियल पढ़ने देता है, इसलिए ट्यूशन उस बात पर बन सकता है जो व्यक्ति ने प्रमाणित रूप से किया है — और सत्र-सारांश को सत्यापन-योग्य क्रेडेंशियल के रूप में वापस सहेज सकता है। शिक्षार्थी जुड़ते समय पहुँच स्वीकृत करता है और डिस्कनेक्ट कर सकता है।

**किसी एजेंट से इसके साथ बनाएँ।** `npx @learncard/cli skill install` Claude Code, Cursor या Codex परियोजना में एक LearnCard स्किल लिखता है, और दस्तावेज़ `llms.txt`, `llms-full.txt` तथा हर पेज को `.md` के रूप में प्रकाशित करते हैं। CLI हर कमांड पर एक JSON पंक्ति लौटाता है, `--write` के बिना लेखन से मना करता है, और एजेंट के लिए मार्गदर्शन स्पष्ट है: `--network staging` पर रहें, कभी प्रॉम्प्ट न करें, कभी seed प्रिंट न करें।

**होस्ट किए गए हिस्सों के बिना [[open-source|ओपन-सोर्स]] हिस्सों का उपयोग करें।** वॉलेट, SDK और नेटवर्क के घटक एक ही MIT रिपॉज़िटरी में हैं; सहोदर प्लेटफ़ॉर्म, LearnCloud, एक होस्ट किया गया LER सेवा है।

## यह किसके लिए है

पंजीयक, कार्यक्रम डिज़ाइनर और [[edtech-platform|प्लेटफ़ॉर्म]] टीमें जो साथ ले जाने योग्य सूक्ष्म-क्रेडेंशियल चाहती हैं; शिक्षार्थी-रिकॉर्ड पर ट्यूटर या डैशबोर्ड बनाने वाले डेवलपर; वे शिक्षार्थी जो स्कूलों, क्लबों और नियोक्ताओं में एक ही वॉलेट चाहते हैं।

## टिप्पणियाँ और चेतावनियाँ

AI-उन्मुख सुविधाएँ सशुल्क चैट श्रेणियों पर टिकी हैं, और कनेक्टर वॉलेट तभी पढ़ता है जब शिक्षार्थी अनुमति दे। उत्पादन में जारी करना वास्तविक दुनिया की कार्रवाई है: एजेंट दस्तावेज़ कहते हैं कि भेजा गया क्रेडेंशियल वापस नहीं लिया जा सकता, और किसी फ़ोल्डर की `.env` में मौजूद seed ही जारीकर्ता का पूरा अधिकार है, इसलिए CLI का staging-पहले नियम दिखावा नहीं है। डिजिटल बैजों का कम अपनाए जाने का लंबा इतिहास रहा है, और मानक प्रारूप सत्यापन हल करता है, यह नहीं कि कोई सत्यापित करता भी है या नहीं।

यही फ़ाउंडेशन LearnCloud, ScoutPass (World Scouting का वॉलेट, जो इसके अनुसार अपने पहले सप्ताह में 70,000 से अधिक बैज जारी कर चुका), LEGO Foundation के साथ SuperSkills!, Metaversity, Skills Bridge और Internet of Education चलाता है।

## संबंधित अवधारणाएँ

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
