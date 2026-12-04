---
title: "Clarity"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/clarity"
source_updated: "2026-09-24T05:29:55-04:00"
translation_note: "हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही."
type: resource
summary: "स्पष्ट लेखनासाठीच्या अठरा नियमांना गद्यासाठी मसुदा, पुनर्लेखन आणि पुनरावलोकन अशा तीन कार्यपद्धतींमध्ये रूपांतरित करणारे मुक्त-स्रोत Agent Skill आणि खाजगी ब्राउझर संपादक."
url: https://clarity.addy.ie/
source_code: https://github.com/addyosmani/clarity
author: "Addy Osmani"
author_url: https://addyosmani.com/
resource_type: [agent skill, application]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [ai-literacy, critical-thinking]
technology: [generative-ai, prompt-engineering, open-source]
assessment: [feedback]
discipline: [writing education]
audience: [instructors, learners, researchers, instructional designers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [education-agent-skills, id-toolbox]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [ai-literacy, critical-thinking, generative-ai, prompt-engineering, feedback, assessment, writing-education]
---

*हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही.*

**Clarity** एका Agent Skill ला ब्राउझर संपादकासोबत जोडते; दोन्हीही लेखनासाठीच्या अठरा नियमांभोवती उभारली आहेत — अशा लेखनासाठी जे "earns its reader" असते. हा स्किल Claude Code आणि Codex सारख्या कोडिंग एजंट्समध्ये `npx skills add addyosmani/clarity` या आदेशाने इन्स्टॉल होतो आणि नंतर तीन पद्धतींनी काम करतो: पुनरावलोकन पद्धत मसुद्याची समीक्षा करते व फाइल अशीच ठेवते, पुनर्लेखन पद्धत मसुदा जागेवरच संपादित करते, आणि मुलाखत पद्धत प्रथम लेखकाला प्रश्न विचारते व उत्तरांवरून सह-लेखन करते. लेखकाला मिळणारा [[feedback|अभिप्राय]] शैलीपेक्षा सारावर भर देतो. हे नियम असे विचारतात की लेख कोणासाठी आहे आणि त्या वाचकाला आधीच काय माहीत आहे, विषयांऐवजी विधानांवर आणि अमूर्ततेऐवजी ठोसपणावर भर देतात, आणि भरवलेला मजकूर हा शब्दसंग्रहाचा प्रश्न नसून लेख कोणासाठी आहे हे न कळण्याचा प्रश्न मानतात.

ब्राउझर संपादक पानातच स्थानिक पातळीवर चालतो आणि मसुदा अपलोड करत नाही. तो यंत्र-लिखित गद्याची ओळख देणारी चिन्हे, वाचनीयता आणि सारातील त्रुटी नोंदवतो, त्यामुळे [[generative-ai|उत्पादक AI]] ने तयार केलेला मजकूर वाचकांपर्यंत पोहोचण्यापूर्वी तपासण्यासाठी तो उपयुक्त ठरतो. प्रकल्प स्पष्ट सांगतो की लक्ष्य असे लेखन आहे जे ओळखीने लेखकाचेच राहते, [[ai-detection|AI शोध]] उत्तीर्ण होण्यासाठी घडवलेले गद्य नव्हे — AI-सहाय्यित [[writing-education|लेखन]] यावर धोरण ठरवताना शिक्षक हा फरक ओळखतील.

## स्वीकारण्यापूर्वी काय माहीत असावे

रिपॉझिटरी एक मूल्यांकन प्रोटोकॉल, `samples/` मधील आधी-नंतरचे नमुने आणि स्किलमागील संदर्भ फाइल्स प्रकाशित करते, त्यामुळे पुनरावलोककाला दावा विश्वासाने स्वीकारण्याऐवजी नियम कसे वागतात हे तपासता येते; येथील पान कोणताही मोजलेला निकाल पुन्हा मांडत नाही. लेखक Addy Osmani आहेत, परवाना MIT आहे, आणि हे काम कोणत्याही संस्थेचे उत्पादन नसून स्वतंत्र आहे. हे नवे व सक्रिय आहे: ऑगस्ट 2026 मध्ये तयार झाले, 54 commits, तीन releases — त्यांपैकी नवीनतम त्या सप्टेंबरमध्ये आवृत्ती 0.2.1, आणि सप्टेंबर 2026 मध्ये तपासताना सुमारे 250 stars. तीन योगदानकर्त्यांनी बदल दाखल केले आहेत. स्किलच्या सूचना वाचक आधीच चालवत असलेल्या एजंटमध्ये लोड होतात, त्यामुळे नेहमीचे [[prompt-engineering|prompt engineering]] इशारे लागू राहतात: परीक्षणाची गुणवत्ता त्याला दिलेल्या मसुद्यावर अवलंबून असते.
