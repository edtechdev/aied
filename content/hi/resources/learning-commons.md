---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Mark Zuckerberg और Priscilla Chan की शिक्षा पहल से खुली एआई अधोसंरचना: मानकों, पाठ्यक्रमों और लर्निंग-साइंस डेटा का एक ज्ञान ग्राफ़, एलएलएम आउटपुट के आकलन हेतु इवैल्यूएटर, और शिक्षक कार्यप्रवाहों के लिए मॉडल-निरपेक्ष एजेंट कौशल।"
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-11-04"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-11-05T02:05:00-05:00"
translation_note: "यह अंग्रेज़ी पेज का ऑटोमैटिक अनुवाद है और इसकी अभी तक किसी मूल भाषी ने समीक्षा नहीं की है।"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*यह अंग्रेज़ी पेज का ऑटोमैटिक अनुवाद है और इसकी अभी तक किसी मूल भाषी ने समीक्षा नहीं की है।*

**Learning Commons** वास्तविक पाठ्यक्रम सामग्री पर AI विशेषताएँ जोड़ने के लिए तीन खुले उपकरण प्रकाशित करता है — अकादमिक मानकों, पाठ्यक्रमों और लर्निंग-साइंस शोध का एक **[[knowledge-graph|Knowledge Graph]]**, उत्पन्न पाठ के आकलन के लिए **Evaluators** का एक संग्रह, और शिक्षकों के सामान्य कार्यप्रवाहों के लिए मॉडल-निरपेक्ष **[[agentic-ai|Agent Skills]]** — और एक प्लेटफ़ॉर्म चलाता है जो [[edtech-platform|लर्निंग मैनेजमेंट सिस्टम]] में पाठ्यक्रम लोड करने के लिए Curriculum Sync जोड़ता है।

## इसका उपयोग आप क्या कर सकते हैं

**उत्पन्न सामग्री को किसी मानक से संरेखित करें।** Knowledge Graph मानकों, [[curriculum-design|पाठ्यक्रमों]] और शोध को एक साझा स्कीमा के अंतर्गत इकाइयों और संबंधों के रूप में मॉडल करता है। कोई उत्पाद यह देख सकता है कि किसी मद का लक्ष्य कौन-सा मानक होना चाहिए, पूर्वापेक्षा संबंधों से गुजर सकता है, या किसी ट्यूटर की सामग्री को उसी पाठ्यक्रम में आधारित कर सकता है जिसे उसे पढ़ाना है — अपनी डेटा पाइपलाइन बनाए और बनाए रखे बिना।

**छात्रों के देखने से पहले उत्पन्न आउटपुट को स्कोर करें।** **Evaluators** [[llm|LLM आउटपुट]] के गुण मापते हैं — पाठ की जटिलता, [[feedback|प्रतिक्रिया]], मानकों से संरेखण और टिकाऊ कौशल — और npm तथा PyPI पर Python और TypeScript SDK के रूप में आते हैं। व्यवहार में वे प्रॉम्प्ट या मॉडल बदलने पर एक रिग्रेशन-जाँच, प्रत्याशी मॉडलों के बीच तुलना, या उत्पन्न मदों और व्याख्याओं पर एक फ़िल्टर के रूप में काम करते हैं।

**शिक्षक कार्यप्रवाह को पैकेज करें।** **Agent Skills** निर्देश, संदर्भ और [[guardrails|गार्डरेल]] एक खुले, मॉडल-निरपेक्ष प्रारूप में बाँधते हैं: समझ की जाँच, स्तरीय पाठ-विभेदन, मानक-संरेखित पाठ योजना, और पाठ की तैयारी। इन्हें किसी एजेंट ढाँचे में डाला जा सकता है या ऐसे किए हुए टेम्पलेट के रूप में पढ़ा जा सकता है जो दिखाते हैं कि विश्वसनीय कक्षा-कार्यप्रवाह को कितनी संरचना चाहिए।

**पाठ्यक्रम को लर्निंग मैनेजमेंट सिस्टम में ले जाएँ।** Curriculum Sync वह प्लेटफ़ॉर्म-चरण है जो मानक-नक़्शे को ऐसी चीज़ बनाता है जिसका कोई पाठ्यक्रम LMS में वास्तव में उपयोग कर सके।

## यह किसके लिए है

वे डेवलपर जो पाठ्यक्रम और [[assessment|मूल्यांकन]] उत्पादों में AI विशेषताएँ बनाते हैं, और वे पाठ्यक्रम या मानक टीमें जो वह डेटा देती हैं जिससे वे उत्पाद संरेखित होते हैं। [[teacher-role|शिक्षक]] Agent Skills स्वयं भी उपयोग कर सकते हैं, पर रिपॉज़िटरी का अपना ढाँचा उन लोगों के लिए अधोसंरचना है जो उपकरण भेजते हैं।

## टिप्पणियाँ और चेतावनी

[[open-source|स्रोत]] में खुला होना डेटा को खुला नहीं बना देता। Knowledge Graph और Evaluator का कोड MIT है और Agent Skills Apache-2.0 है, जबकि हर डेटासेट अपना अलग अभिगम-लेबल रखता है — Open, Open + Gated, या Gated — और Gated सामग्री उन खुली लाइसेंसों के अंतर्गत नहीं आती जिनका रिपॉज़िटरी हवाला देता है, इसलिए पुनःउपयोग के अधिकार मान लेने से पहले डेटासेट कैटलॉग देख लें। Evaluator की प्रॉम्प्ट-सामग्री CC BY 4.0 है, पर जिन एनोटेटेड CLEAR और PERSUADE 2.0 कॉर्पस का वह उपयोग करता है वे CC BY-NC-SA 4.0 हैं। प्लेटफ़ॉर्म और उसके पीछे के डेटासेट के लिए खाता चाहिए।
