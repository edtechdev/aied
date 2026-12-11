---
title: "OmniEdu"
created: "2026-11-29T11:25:55-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "K–12 के ओपन फ़ाउंडेशन मॉडल 4B, 9B और 27B पर, जो निर्देश-मिश्रण, डेटा पाइपलाइन, सूक्ष्म-अनुकूलन कॉन्फ़िगरेशन और एक मूल्यांकन टूलकिट के साथ जारी किए गए हैं।"
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "यह अंग्रेज़ी पेज का ऑटोमैटिक अनुवाद है और इसकी अभी तक किसी मूल भाषी ने समीक्षा नहीं की है।"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*यह अंग्रेज़ी पेज का ऑटोमैटिक अनुवाद है और इसकी अभी तक किसी मूल भाषी ने समीक्षा नहीं की है।*

**OmniEdu** [[omniedu-open-educational-foundation-models-2026|OmniEdu शोधपत्र]] का जारी पक्ष है: Qwen बैकबोन पर 4B, 9B और 27B के तीन K–12 मॉडल, जो 69,999 उदाहरणों वाले निर्देश-मिश्रण, उसे बनाने वाली छह-चरणीय पाइपलाइन, सूक्ष्म-अनुकूलन कॉन्फ़िगरेशन और एक मूल्यांकन टूलकिट के साथ प्रकाशित हुए हैं। शोधपत्र बताता है कि मॉडल क्या अंक लाते हैं; रिपॉज़िटरी वह है जिससे कोई प्रयोगशाला या ज़िला उन्हें होस्ट और दोबारा प्रशिक्षित कर सकता है।

## इसके साथ आप क्या कर सकते हैं

तीनों में से कोई भी स्केल खुद चलाइए। safetensors के रूप में BF16 वेट कुल 8.46, 17.53 और 50.96 GiB हैं, और FP8 बिल्ड डाउनलोड को 37–44% घटा देते हैं (5.14, 11.09 और 28.30 GiB), साथ ही नवंबर 2026 का Pro रिलीज़ लोकल इन्फ़रेंस के लिए GGUF बिल्ड जोड़ता है। रिपॉज़िटरी 32,768-टोकन संदर्भ पर, thinking बंद रखते हुए, OpenAI-संगत एंडपॉइंट के लिए एक vLLM रेसिपी देती है, क्योंकि प्रशिक्षण में नॉन-थिंकिंग टेम्पलेट उपयोग हुआ था। एक `omniedu` Python पैकेज चैट, इमेज इनपुट, कार्य-विशिष्ट शिक्षण निर्देश, JSONL बैच रन और बारह शैक्षिक तथा सामान्य बेंचमार्क पर फैले मूल्यांकन सूट को लपेटता है, जिसमें खुले-अंत उत्तरों के लिए स्कोरिंग भी है। निर्देश-मिश्रण Hugging Face से `core_v6_full_system_prompted` के रूप में लोड होता है, और `data_preparation/` तथा `training/` में पूर्ण-पैरामीटर [[llm-training-and-fine-tuning|LLM प्रशिक्षण और सूक्ष्म-अनुकूलन]] रन के पीछे की पाइपलाइन और LLaMA-Factory कॉन्फ़िगरेशन हैं।

## यह किसके लिए है

वे शिक्षक और शोधकर्ता जो API कॉल के बजाय एक पुनरुत्पादनीय K–12 आधार चाहते हैं जिसे वे जाँच सकें; वे डेवलपर जो अपने होस्ट किए वेट पर [[intelligent-tutoring|इंटेलिजेंट ट्यूटरिंग]] या [[scaffolding|स्कैफ़ोल्डिंग]] परत बनाते हैं; और वे समूह जो निरीक्षण-डिज़ाइन का अध्ययन करते हैं, क्योंकि मिश्रण का हर उदाहरण विषय या स्रोत के बजाय क्षमता के आधार पर लेबल किया गया है।

## टिप्पणियाँ और सतर्कताएँ

कोड Apache-2.0 है; वेट और हर तीसरे पक्ष का डेटासेट तथा बेंचमार्क अपने-अपने लाइसेंस रखते हैं, इसलिए व्यावसायिक परिनियोजन के लिए अलग समीक्षा चाहिए। छोटा FP8 डाउनलोड कम सर्विंग मेमोरी की गारंटी नहीं देता — Transformers लोड करते समय ब्लॉक-वार FP8 वेट डीकंप्रेस कर सकता है, इसीलिए रिपॉज़िटरी उस फ़ॉर्मैट के लिए vLLM की ओर इशारा करती है, और विज़न टावर अनक्वांटाइज़्ड रहता है। लेखक कहते हैं कि [[benchmark|बेंचमार्क]] अंक कक्षा में [[learning-gains|सीखने के लाभ]] स्थापित नहीं करते और परिणाम-भारी उपयोग से पहले आउटपुट की शिक्षक-समीक्षा चाहिए। उनके अपने परिणाम असमान हैं: एक प्रोप्राइटरी मॉडल अब भी स्कैफ़ोल्ड जीत दर में आगे है, और ज्ञान-स्थिति निदान लगभग 54% पर सिमट जाता है।
