---
title: "Intelligent Textbooks: बुद्धिमान पाठ्यपुस्तके तयार करणे"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/intelligent-textbooks"
source_updated: "2026-10-10T11:10:00-04:00"
translation_note: "हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही."
type: resource
summary: "बुद्धिमान पाठ्यपुस्तके तयार करण्यासाठीचे Dan McCreary यांचे मुक्त-स्रोत मार्गदर्शन: शोध, नेव्हिगेशन, शब्दकोश, प्रश्नमंजुषा, संकल्पना आलेख व एम्बेड केलेली सिम्युलेशन्स असलेली ऑनलाइन पाठ्यपुस्तके, MkDocs Material आणि उत्पादक AI ने बांधलेली, सोबत AI-निर्मित संवादी MicroSims चे संग्रहालय."
url: https://dmccreary.github.io/intelligent-textbooks/
source_code: https://github.com/dmccreary/intelligent-textbooks
author: "Dan McCreary"
resource_type: [ebook or guide, collection of activities]
access: [free]
license: "MIT (site content); CC BY-SA for MicroSims"
last_verified: "2026-10-10"
foundations: [curriculum-design, learning-design, design-thinking, misconceptions]
pedagogy: [active-learning, constructivist, self-directed-learning]
technology: [generative-ai, simulation, knowledge-graph, open-source, vibe-coding]
ethics: [accessibility]
assessment: [formative-assessment]
audience: [instructors, faculty developers, administrators]
level: [higher ed, graduate]
confidence: high
connected_resources: [pedagogical-promptbook, id-toolbox, claw-ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [curriculum-design, learning-design, pedagogical-patterns, generative-ai, simulation, knowledge-graph, vibe-coding, open-source, design-thinking, educational-development]
---

*हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही.*

**Intelligent Textbooks** ही साइट Dan McCreary यांचे *बुद्धिमान पाठ्यपुस्तके* तयार करण्यासाठीचे टप्प्याटप्प्याने मार्गदर्शन आहे — स्थिर PDF पेक्षा पुढे जाणारी ऑनलाइन पाठ्यपुस्तके, जी शोध, साइट नेव्हिगेशन, पारिभाषिक शब्दांचा शब्दकोश, अनुक्रमणिका, प्रश्नमंजुषा व्यवस्थापन, रेंडर केलेली सूत्रे, सोशल-मीडिया पूर्वावलोकने, दुवा तपासणी, आणि अभ्यासक्रमातील सर्व संकल्पना व त्यांचे परस्परावलंबन दाखवणारा सहज दृश्यरूप देता येणारा **संकल्पना आलेख** जोडून स्थिरतेच्या पलीकडे जातात. अशा वैशिष्ट्यांसह उच्च-दर्जाच्या ऑनलाइन पाठ्यपुस्तकांचा आजच्या अनेक अभ्यासक्रमांना फायदा होऊ शकतो, असे हे मार्गदर्शन मांडते, आणि ती [MkDocs](http://mkdocs.com/) बिल्ड प्रणाली, Material थीम व उत्पादक AI च्या साथीने सामग्री तयार करून व सांभाळून कशी बांधावी हे दाखवते.

याचे वैशिष्ट्यपूर्ण पाऊल म्हणजे पाठ्यपुस्तक *Markdown मध्ये लिहिले जाते आणि AI ने तयार केले जाते* — हे [[vibe-coding|AI-सहाय्यित लेखन]] पद्धतीचे ठोस उदाहरण आहे, जी [[curriculum-design|अभ्यासक्रमाच्या सामग्री]]वर लागू केली जाते: मोठी साइट हाताने सांभाळण्याऐवजी तुम्ही अभ्यासक्रमाचे वर्णन करता आणि उत्पादक AI पाने तयार करते व सांभाळते, तर साधनसाखळी नेव्हिगेशन, शोध व संकल्पना आलेख हाताळते. [Claude Code Skills](https://dmccreary.github.io/ibook-skills/) नावाचा सहयोगी संग्रह अभ्यासक्रमाच्या वर्णनावरून स्तर-2 पाठ्यपुस्तक बांधण्यासाठी लागणाऱ्या 90% हून अधिक कामगिरी स्वयंचलित करत असल्याचा दावा करतो.

## एक सहयोगी संसाधन: MicroSims

या मार्गदर्शकाचे नैसर्गिक सहयोगी म्हणजे McCreary यांचे **MicroSims** संग्रहालय <https://dmccreary.github.io/microsims/> (स्रोत: [github.com/dmccreary/microsims](https://github.com/dmccreary/microsims)), जे बुद्धिमान पाठ्यपुस्तक एम्बेड करते ती संवादी सिम्युलेशन्स पुरवते. *MicroSim* (मायक्रो-सिम्युलेशन) म्हणजे शिक्षकांना एखादी संकल्पना समजावून सांगण्यास मदत करण्यासाठी AI ने तयार केलेले साधे संवादी सिम्युलेशन, आणि ते बुद्धिमान पाठ्यपुस्तकात किंवा `iframe` स्वीकारणाऱ्या कोणत्याही साइटमध्ये एम्बेड करता येते. MicroSims तीन कारणांनी वेगळे ठरतात: **AI-सहाय्यित निर्मिती** (प्रमाणित रचना-नमुने सिम्युलेशनच्या नैसर्गिक-भाषेतील वर्णनाचे सामायिक करण्यायोग्य ॲसेटमध्ये रूपांतर करतात), **सार्वत्रिक एम्बेडिंग** (एकच HTML `iframe` घटक ते कोणत्याही पानावर बसवतो), आणि **पारदर्शक, बदलण्यायोग्य कोड** (गुप्त बंदिस्त प्रणाली नाही — एका क्लिकने सिम वेब एडिटरमध्ये उघडते, आणि Creative Commons परवाना बहुतेक शिक्षकांना परवाना शुल्काशिवाय ते वापरू देतो). हा शब्दप्रयोग Valerie Lockhart यांनी 2023 मध्ये तयार केला, कारण शिक्षक व विद्यार्थी p5.js JavaScript लायब्ररीने अगदी कमी किंवा शून्य प्रशिक्षणात सिम्युलेशन्स बनवू शकतात असे त्यांना आढळले.

हा प्रकल्प MicroSim मेटाडेटासाठी JSON Schema देखील प्रकाशित करतो, जेणेकरून AI साधने शोधण्यायोग्य वर्णने तयार करू शकतात; बहुआयामी (faceted) MicroSim नोंदवही आराखड्यावर आहे. या फ्रेमवर्कचे वर्णन करणारा संशोधन-निबंध — *MicroSims: A Framework for AI-Generated, Scalable Educational Simulations with Universal Embedding and Adaptive Learning Support* — arXiv वर आहे ([2511.19864](https://arxiv.org/abs/2511.19864)). नमुना सिम्युलेशन्समध्ये Bouncing Ball, Projectile Motion, String Harmonics, Conway's Game of Life, Euler's Formula आणि शेअर-बाजार परताव्यांचा आलेख यांचा समावेश आहे; ते प्रत्येकी साइटवर प्रत्यक्ष चालतात.

## हे कुणासाठी आहे

ज्यांना अभ्यासक्रमाचे पाठ्यपुस्तक बांधायचे किंवा सांभाळायचे आहे असे शिक्षक व अनुदेशात्मक रचनाकार, विशेषतः उच्च शिक्षण व व्यावसायिक प्रशिक्षणात, तसेच अध्यापक-विकासक आणि उत्पादक AI वापरून शैक्षणिक सामग्री लिहिणारे कोणीही. Markdown-आणि-Git कार्यपद्धतीत सहज वावरणारे (किंवा ती शिकण्यास तयार असलेले) आणि साइटची तांत्रिक कामे — शोध, नेव्हिगेशन, संकल्पना आलेख — AI ने हाताळावीत, जेणेकरून आपण अध्यापन पद्धतीवर लक्ष केंद्रित करू शकावे, अशी इच्छा असलेल्या शिक्षकांना हे अनुकूल आहे.

## नोंदी आणि सावधानता

हे सरावकर्त्याचे मार्गदर्शन व साधनसाखळी आहे, समवयस्क-पुनरावलोकित अभ्यास नाही — ते कार्यपद्धती आणि तिची स्वतःची शैक्षणिक भूमिका ("बुद्धिमान पाठ्यपुस्तके विद्यार्थ्यांना ज्ञानाच्या शोधात संकल्पनांमधून मार्गदर्शन करतात") मांडते, अध्ययन-परिणामांचा पुरावा नाही. MicroSim संशोधन-निबंध हा आनुभविक आधाराच्या सर्वात जवळचा गोष्ट आहे, आणि तो arXiv वर स्वतः प्रकाशित आहे. दोन्ही प्रकल्प मुक्त-स्रोत आहेत (intelligent-textbooks रेपो MIT परवाना व 38 स्टार नोंदवतो; MicroSims Creative Commons परवाना व 13 स्टार नोंदवते) आणि सक्रियपणे सांभाळले जातात. संकल्पना आलेख व शब्दकोश-प्रथम रचना शोधक्षमतेसाठी खरोखर उपयुक्त आहेत, पण हे मार्गदर्शन बऱ्यापैकी तांत्रिक लेखन-कार्यपद्धती — MkDocs, Git व उत्पादक-AI साधने — गृहीत धरते, जी काही अध्यापकांसाठी अडथळा ठरू शकते. संग्रहणाच्या वेळी MicroSims ची नोंदवही अजूनही फक्त आराखड्यावर आहे, त्यामुळे एखादे विशिष्ट विद्यमान सिम्युलेशन शोधणे साइटच्या स्वतःच्या शोध व नेव्हिगेशनवर अवलंबून आहे.
