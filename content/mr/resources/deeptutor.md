---
title: "DeepTutor"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/deeptutor"
source_updated: "2026-09-20T17:30:00-04:00"
translation_note: "हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही."
type: resource
summary: "DeepTutor एजंटिक ट्यूटरिंग आराखड्याचे मुक्त-स्रोत प्रकाशन: अध्यापन, प्रश्ननिर्मिती, प्रभुत्व-सराव, संशोधन आणि दृश्यीकरण यासाठी एकच कार्यक्षेत्र, तपासण्यायोग्य विद्यार्थी-स्मरणासह."
url: https://deeptutor.info/
source_code: https://github.com/HKUDS/DeepTutor
author: "HKU Data Intelligence Lab (HKUDS)"
resource_type: [ai tutor, developer tool, collection of tools, agent skill]
access: [free]
license: "Apache 2.0"
last_verified: "2026-12-20"
foundations: [agentic-ai, ai-literacy]
pedagogy: [mastery-learning, self-regulated-learning, scaffolding]
technology: [intelligent-tutoring, personalized-learning, rag, llm]
assessment: [automated-question-generation]
level: [higher ed]
audience: [instructors, learners, researchers, instructional designers, educational technology developers]
confidence: high
connected_resources: [openmaic]
connected_videos: [deeptutor-ollama-lifelong-tutoring]
connected_articles: [zhao-deeptutor-agentic-personalized-tutoring-2026]
connected_concepts: [agentic-ai, intelligent-tutoring, personalized-learning, rag, open-source, mastery-learning, knowledge-tracing, automated-question-generation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---
*हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही.*

**DeepTutor** हे [[intelligent-tutoring|DeepTutor अभ्यासात]] मूल्यांकन केलेल्या अध्यापन आराखड्याची मुक्त-स्रोत अंमलबजावणी आहे, आणि ते त्या शोधनिबंधाच्या व्याप्तीच्या पुढे जाऊन एका सर्वसाधारण एजंट-केंद्रित अध्ययन कार्यक्षेत्रात विस्तारले आहे. अध्यापन, समस्या सोडवणे, क्विझ निर्मिती, प्रभुत्व-सराव, संशोधन आणि दृश्यीकरण हे एकच क्षमता-रनटाइम आणि एकच सत्र-संदर्भ वापरतात, त्यामुळे समस्या सोडवताना तयार होणारे विद्यार्थी-प्रोफाइल त्यानंतर येणाऱ्या स्पष्टीकरणांना आणि सराव-प्रश्नांना आकार देते.

## यासह तुम्ही काय करू शकता

दहा मोड — Chat, Ask Questions, Quiz, Research, Visualize, Solve, Course Study, Mastery Path, Immersive Reading आणि Immersive Watching — एकाच रनटाइमवर चालतात आणि पुनर्वापरयोग्य ज्ञानकोश, पुस्तके, मसुदे, नोटबुक, प्रश्नसंच आणि व्यक्तिरेखा यांचा वापर करतात. पुनर्प्राप्ती जाणीवपूर्वक बहु-इंजिन आहे: LlamaIndex, PageIndex, GraphRAG, LightRAG किंवा दूरस्थ LightRAG सर्व्हरवरील आवृत्तीबद्ध RAG लायब्ररी, तसेच स्वतः-होस्ट केलेला WeKnora ज्ञानकोश, Tencent IMA किंवा MarginNote लायब्ररी, किंवा जोडलेला Obsidian व्हॉल्ट. स्मरण अभेद्य नसून तपासण्यायोग्य आहे: L1 ट्रेस, L2 पृष्ठभाग-सारांश आणि L3 संश्लेषण दृश्यमान व संपादनयोग्य आहेत, आणि प्रत्येक सारांश त्यामागील पुराव्याशी जोडणारा Memory Graph आहे. एक `deeptutor` बायनरी टर्मिनल REPL देते आणि ते साधन म्हणून चालवू इच्छिणाऱ्या कोणत्याही एजंटसाठी NDJSON प्रवाहित करते, आणि EduHub समुदाय स्थापित करण्यायोग्य कौशल्ये वितरित करतो.

## हे कुणासाठी आहे

शोधनिबंध ज्या आराखड्याचा अहवाल देतो त्याची तैनात करण्यायोग्य आवृत्ती हवी असलेले उच्चशिक्षणातील शिक्षक व संशोधक, प्लग करता येण्याजोग्या रनटाइमवर काम करणारे विकसक, आणि स्वतःची प्रत चालवण्यास तयार असलेले स्वयं-निर्देशित विद्यार्थी. माहितीपत्रक deeptutor.info वर आहे.

## टिपा

Apache 2.0 अंतर्गत परवानाबद्ध, सप्टेंबर 2026 पर्यंत आवृत्ती 1.6.9 वर आणि सुमारे 40,000 GitHub स्टार्ससह. त्यामागील प्रकाशित मूल्यांकन — TutorBench निकषावर, मजबूत आधाररेषांच्या तुलनेत वैयक्तिकृत मेट्रिक्सवर सरासरी 10.8% सुधारणा आणि पाच आधारभूत मॉडेल्समध्ये 29.4% अधिक मजबूत सर्वसाधारण एजंटिक तर्क — [[zhao-deeptutor-agentic-personalized-tutoring-2026|लेख पानावर]] सारांशित केले आहे, आणि त्याच्या मर्यादा येथेही लागू होतात. कोणत्याही मुक्त-स्रोत AI संचाप्रमाणे, मॉडेल पुरवठादाराच्या की तुम्ही पुरवायच्या आहेत, आणि डेस्कटॉप किंवा सर्व्हर तैनातीसाठी Python 3.11 आणि Node अपेक्षित आहेत.
