---
title: "OpenMAIC"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/openmaic"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही."
type: resource
summary: "MAIC चे मुक्त-स्रोत प्रकाशन: एक बहु-एजंट वर्गखोली जी एखादा विषय किंवा दस्तऐवज स्लाइड्स, क्विझ, परस्परक्रियात्मक सिम्युलेशन्स आणि प्रकल्प-आधारित उपक्रमांमध्ये रूपांतरित करते आणि ती AI शिक्षक व AI सहाध्यायी यांच्यामार्फत सादर करते."
url: https://github.com/THU-MAIC/OpenMAIC
author: "Tsinghua University MAIC team"
resource_type: [custom app builder, developer tool, collection of tools, agent skill]
access: [free]
license: "MIT"
last_verified: "2026-09-20"
foundations: [agentic-ai, learning-design]
pedagogy: [project-based-learning, online-teaching-and-learning]
technology: [generative-ai, llm, multimodal, conversational-ai]
assessment: [automated-question-generation]
level: [higher ed, k 12]
audience: [instructors, curriculum designers, instructional designers, learners, educational technology developers]
confidence: high
connected_resources: [deeptutor, lesson-md]
connected_videos: [openmaic-one-click-classroom]
connected_concepts: [agentic-ai, generative-ai, llm, open-source, project-based-learning, online-teaching-and-learning, personalized-learning, teacher-role, intelligent-tutoring, simulation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---

*हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही.*

**OpenMAIC** हे [[intelligent-tutoring|MAIC अभ्यासात]] वर्णन केलेल्या MAIC बहु-एजंट वर्गखोलीचे मुक्त-स्रोत प्रकाशन आहे: एखादा विषय सांगा किंवा तुमची स्वतःची सामग्री जोडा आणि ते संपूर्ण पाठ तयार करते — स्लाइड्स, क्विझ, परस्परक्रियात्मक HTML सिम्युलेशन्स आणि प्रकल्प-आधारित उपक्रम — आणि नंतर तो बोलणारे, व्हाइटबोर्डवर चित्रे काढणारे व चर्चेत सहभागी होणारे AI शिक्षक व AI सहाध्यायी यांच्यामार्फत सादर करते. हा अशा वर्गखोलीमागील कोड आहे जी केवळ वाचून पाहण्यापुरती नाही, तर प्रत्यक्ष चालवता येते.

## तुम्ही याच्या सहाय्याने काय करू शकता

एका क्लिकमधील निर्मिती एखाद्या prompt किंवा अपलोड केलेल्या दस्तऐवज, ऑडिओ किंवा व्हिडिओवरून काही मिनिटांत पाठ तयार करते. बहु-एजंट स्तर वर्गातील चर्चा जोडतो — ज्यात विद्यार्थी सहभागी होऊ शकतो किंवा त्याला बोलावले जाऊ शकते — व्हाइटबोर्डवरील चित्रांसह व्यक्तिरेखांमधील गोलमेज वादविवाद, आणि मुक्त स्वरूपातील प्रश्नोत्तरे, ज्यांमध्ये शिक्षक स्लाइड्स किंवा आकृत्यांसह उत्तर देतात. सत्रे स्लाइड डेक, क्विझ, परस्परक्रियात्मक सिम्युलेशन्स आणि PBL यांना समर्थन देतात, आणि संपादनयोग्य `.pptx` किंवा परस्परक्रियात्मक `.html` म्हणून निर्यात होतात. आवृत्ती 1.0.0 (ऑगस्ट 2026) मध्ये एजंट वर्कबेंच जोडले गेले: संपूर्ण अभ्यासक्रमांची योजना करणारे व सुधारणारे चॅट-प्रथम कार्यक्षेत्र, रद्द करता येणारी, पुन्हा सुरू करता येणारी किंवा नियंत्रित करता येणारी टिकाऊ सर्व्हर-आधारित सत्रे, आणि स्लाइड्स, क्विझ, परस्परक्रियात्मक घटक, प्रतिमा, व्हिडिओ व आवाज यांना समाविष्ट करणारी 24 अंगभूत कौशल्ये. `SKILL.md` पॅकेज एखाद्या एजंट हार्नेसला मेसेजिंग ॲपमधून वर्गखोल्या तयार करू देतो.

## हे कुणासाठी आहे

निर्माण झालेली सामग्री तरीही संपादित करता यावी अशी इच्छा असलेले शिक्षक व अभ्यासक्रम संघ, बहु-एजंट उपक्रमांचे प्रारूप तयार करणारे अध्यापन-अभिकल्पक, आणि होस्ट केलेल्या उत्पादनाऐवजी स्वतः-होस्ट करता येणारी वर्गखोली हवी असलेले विकसक. शाळा ते Vercel वर किंवा Docker सह तैनात करू शकतात, आणि प्रकल्प open.maic.chat वर होस्ट केलेला डेमो पुरवतो.

## टिपा

MIT अंतर्गत परवानाबद्ध, इंग्रजी व चिनी वापरकर्ता मार्गदर्शक आणि Discord व Feishu वरील सक्रिय समुदायासह. ते मॉडेल-तटस्थ आहे: तुम्ही कमीत कमी एक LLM पुरवठादार की पुरवता, आणि ऐच्छिक स्थानिक घटक (स्थानिक मॉडेल्ससाठी Lemonade, भाषण ओळखीसाठी FunASR) तुम्हाला स्टॅकचा मोठा भाग ऑफलाइन चालवू देतात — म्हणून “free” हे सॉफ्टवेअरचे वर्णन करते, इन्फरन्सच्या बिलाचे नाही. त्यामागील शोधनिबंध *Journal of Computer Science and Technology* मध्ये प्रकाशित झाला (2026, DOI 10.1007/s11390-025-6000-0), आणि सप्टेंबर 2026 पर्यंत रेपॉजिटरीला 38,000 हून अधिक स्टार्स होते.
