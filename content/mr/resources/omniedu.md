---
title: "OmniEdu"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/omniedu"
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही."
type: resource
summary: "4B, 9B आणि 27B आकारांतील मुक्त K–12 पायाभूत मॉडेल्सचा संच — इन्स्ट्रक्शन मिश्रण, डेटा-प्रक्रिया, फाइन-ट्यूनिंग संरचना आणि मूल्यांकन टूलकिट यांसह प्रकाशित."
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
connected_videos: [omniedu-explained]
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---

*हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही.*

**OmniEdu** हे [[omniedu-open-educational-foundation-models-2026|OmniEdu शोधनिबंधाचे]] प्रकाशित रूप आहे: Qwen आधारांवरच्या 4B, 9B आणि 27B आकारांतील तीन K–12 मॉडेलांचा संच, जो 69,999 उदाहरणांच्या इन्स्ट्रक्शन मिश्रणासोबत, तो तयार करणारी सहा-टप्प्यांची प्रक्रिया, फाइन-ट्यूनिंग संरचना आणि मूल्यांकन टूलकिट यांच्यासोबत प्रकाशित झाला आहे. शोधनिबंध मॉडेलना किती गुण मिळतात ते सांगतो; रिपॉझिटरीमुळे एखाद्या प्रयोगशाळेला किंवा जिल्ह्याला ही मॉडेल स्वतःच्या सर्व्हरवर चालवता येतात आणि पुन्हा प्रशिक्षित करता येतात.

## त्याच्या मदतीने तुम्ही काय करू शकता

तीनही आकारांतील मॉडेल तुम्ही स्वतः चालवू शकता. safetensors स्वरूपातील BF16 वेट्स अनुक्रमे 8.46, 17.53 आणि 50.96 GiB आहेत, आणि FP8 आवृत्त्या डाउनलोड 37–44% ने कमी करतात (5.14, 11.09 आणि 28.30 GiB); नोव्हेंबर 2026 मधील Pro प्रकाशनाने स्थानिक इन्फरन्ससाठी GGUF आवृत्त्या जोडल्या. रिपॉझिटरीत OpenAI-सुसंगत endpoint साठी vLLM रेसिपी आहे — 32,768-token संदर्भ आणि thinking बंद, कारण प्रशिक्षणासाठी non-thinking टेम्पलेट वापरले होते. `omniedu` Python पॅकेज chat, प्रतिमा इनपुट, कार्यविशिष्ट अध्यापन सूचना, JSONL बॅच रन आणि बारा शैक्षणिक व सामान्य बेंचमार्कवर पसरलेला मूल्यांकन-संच यांना एकत्र बांधते, आणि मोकळ्या स्वरूपाच्या उत्तरांनाही गुण देते. इन्स्ट्रक्शन मिश्रण Hugging Face वरून `core_v6_full_system_prompted` म्हणून लोड होते, आणि `data_preparation/` व `training/` यांत पूर्ण-पॅरामीटर [[llm-training-and-fine-tuning|फाइन-ट्यूनिंग]] रनमागील प्रक्रिया व LLaMA-Factory संरचना आहे.

## हे कोणासाठी आहे

ज्यांना API कॉलऐवजी तपासता येईल अशी पुनरुत्पादनीय K–12 आधाररेषा हवी आहे असे शिक्षक व संशोधक; स्वतः होस्ट करत असलेल्या वेट्सवर [[intelligent-tutoring|बुद्धिमान शिकवणी]] किंवा [[scaffolding|आधार-रचना]] थर उभारणारे विकसक; आणि पर्यवेक्षण-रचनेचा अभ्यास करणारे गट — कारण मिश्रणातील प्रत्येक उदाहरण विषयानुसार किंवा स्रोतानुसार नव्हे, तर क्षमतेनुसार लेबल केलेले आहे.

## टिपा आणि मर्यादा

कोड Apache-2.0 आहे; वेट्स आणि प्रत्येक तृतीय-पक्ष डेटासेट व बेंचमार्क यांचे स्वतःचे परवाने आहेत, त्यामुळे व्यावसायिक तैनातीसाठी स्वतंत्र पुनरावलोकन आवश्यक आहे. लहान FP8 डाउनलोडने कमी सर्व्हिंग-मेमरीची हमी मिळत नाही — Transformers लोड करताना ब्लॉक-निहाय FP8 वेट्स डिकंप्रेस करू शकते, म्हणूनच रिपॉझिटरी त्या स्वरूपासाठी vLLM कडे निर्देश करते, आणि व्हिजन टॉवर क्वांटाइझ न केलेलाच राहतो. लेखक सांगतात की [[benchmark|बेंचमार्क]] गुण वर्गातील [[learning-gains|अध्ययन लाभ]] सिद्ध करत नाहीत आणि परिणामकारक वापरापूर्वी आउटपुटचे शिक्षकांकडून पुनरावलोकन आवश्यक आहे. त्यांचे स्वतःचे निकाल असमान आहेत: एक मालकी हक्काचे मॉडेल अजूनही आधार-रचनेच्या विजय-दरात आघाडीवर आहे, आणि ज्ञान-स्थितीचे निदान सुमारे 54% वरच थांबते.
