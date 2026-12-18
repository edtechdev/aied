---
title: "Learning Commons"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "resources/learning-commons"
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही."
type: resource
summary: "शैक्षणिक उत्पादनांसाठी मुक्त AI पायाभूत सुविधा: मानके व पाठ्यक्रम यांचा ज्ञान-आलेख, LLM आउटपुटला गुण देणारे Evaluators, शिक्षकांच्या कार्यप्रवाहांसाठी मॉडेल-निरपेक्ष एजंट कौशल्ये, आणि पाठ्यक्रम अध्ययन व्यवस्थापन प्रणालीत भरण्यासाठी Curriculum Sync."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---
*हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही.*

**Learning Commons** खऱ्या पाठ्यक्रम-सामग्रीवर AI वैशिष्ट्ये बसवण्यासाठी तीन मुक्त साधने प्रकाशित करते — शैक्षणिक मानके, पाठ्यक्रम व अध्ययन-विज्ञान संशोधन यांचा **[[knowledge-graph|ज्ञान-आलेख]]**, निर्मित मजकुराचे मूल्यमापन करण्यासाठी **Evaluators** यांचा संग्रह, आणि शिक्षकांच्या नेहमीच्या कार्यप्रवाहांसाठी मॉडेल-निरपेक्ष **[[agentic-ai|Agent Skills]]** — आणि पाठ्यक्रम [[edtech-platform|अध्ययन व्यवस्थापन प्रणालीत]] भरण्यासाठी Curriculum Sync जोडणारे व्यासपीठ चालवते.

## याच्यासह तुम्ही काय करू शकता

**निर्मित मजकूर एखाद्या मानकाशी जुळवा.** Knowledge Graph मानके, [[curriculum-design|पाठ्यक्रम]] आणि संशोधन यांना एकाच सामायिक स्कीमाखाली घटके व संबंध म्हणून मॉडेल करते. एखादे उत्पादन आपल्या वस्तूला कोणते मानक लक्ष्य करायचे हे शोधू शकते, पूर्वअट-संबंधांतून प्रवास करू शकते, किंवा ज्या पाठ्यक्रमाचा बोध करायचा आहे त्यात ट्यूटरचा मजकूर रुजवू शकते — स्वतःची डेटा-पाइपलाइन बांधून सांभाळण्याची गरज न करता.

**विद्यार्थ्यांना दिसण्यापूर्वी निर्मित आउटपुटला गुण द्या.** **Evaluators** [[llm|LLM आउटपुट]] चे गुणधर्म — मजकुराची गुंतागुंत, [[feedback|अभिप्राय]], मानकांशी जुळणी आणि टिकाऊ कौशल्ये — मोजतात आणि npm व PyPI वर Python व TypeScript SDK म्हणून उपलब्ध होतात. प्रत्यक्षात ते prompt किंवा मॉडेल बदलल्यावर रीग्रेशन तपासणी म्हणून, उमेदवार मॉडेलांमधील तुलना म्हणून, किंवा निर्मित वस्तू व स्पष्टीकरणांवरील गाळणी म्हणून काम करतात.

**Agent Skills सह शिक्षकांचा कार्यप्रवाह पॅकेज करा.** Learning Commons [Agent Skills](https://github.com/learning-commons-org/agent-skills) प्रकाशित करते — मुक्त, मॉडेल-निरपेक्ष कौशल्ये, जी विशिष्ट शिक्षक-कार्यप्रवाहासाठी सूचना, संदर्भ आणि [[guardrails]] एकत्र बांधून मानकांशी जुळणारी K-12 शिकवण-सामग्री तयार करण्यास AI सहाय्यकांना मदत करतात. सध्याच्या संचात पाच कामे आहेत: समज-तपासणीसाठी छोटी गणिती चाचणी तयार करणे, विद्यमान पाठयोजना ती उद्धृत करते त्या मानकांविरुद्ध तपासून दुरुस्त करणे, पाठाचे स्तरानुसार (कमी/जुळते/जास्त प्रावीण्य) विभेदन करणे, मानकांशी जुळणारी पाठयोजना तयार करणे, आणि विद्यमान पाठात विद्यार्थ्यांना येणाऱ्या अडचणींची अपेक्षा करण्यास शिक्षकाला तयार करणे. ही कौशल्ये मुक्त Agent Skills स्वरूप वापरतात — `npx skills add learning-commons-org/agent-skills` ने स्थापित करता येतात आणि Claude Code, Cursor किंवा Codex मध्ये वापरता येतात — आणि पर्यायी MCP सर्व्हरमार्फत Knowledge Graph वरून माहिती घेऊ शकतात. रेपॉझिटरीत `evals/` मध्ये मूल्यमापन निकष आहेत, आणि [दस्तऐवज](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) या कौशल्यांची व वापर-प्रसंगांची माहिती देतो; सुरुवातीची कौशल्ये व निकष Anthropic सोबत मिळून विकसित केले होते.

**पाठ्यक्रम अध्ययन व्यवस्थापन प्रणालीत न्या.** Curriculum Sync हे व्यासपीठाचे ते पाऊल आहे जे मानक-नकाशाचे असे काहीतरी बनवते जे एखादा अभ्यासक्रम LMS मध्ये प्रत्यक्षात वापरू शकेल.

## हे कुणासाठी आहे

पाठ्यक्रम आणि [[assessment|मूल्यांकन]] उत्पादनांमध्ये AI वैशिष्ट्ये बांधणारे विकसक, आणि ती उत्पादने ज्या डेटाशी जुळतात तो डेटा पुरवणारे पाठ्यक्रम वा मानक संघ. [[teacher-role|शिक्षक]] Agent Skills स्वतःच वापरू शकतात, पण रेपॉझिटरीचे स्वतःचे चौकटीकरण असे आहे की ही साधने प्रकाशित करणाऱ्या लोकांसाठीची पायाभूत सुविधा आहे.

## नोंदी आणि सावधानता

[[open-source|मुक्त-स्रोत]] असणे म्हणजे डेटा मुक्त होत नाही. Knowledge Graph आणि Evaluator चा कोड MIT आहे आणि Agent Skills Apache-2.0 आहे, तर प्रत्येक डेटासेटवर स्वतःचे प्रवेश-लेबल असते — Open, Open + Gated किंवा Gated — आणि Gated सामग्री रेपॉझिटरी ज्या मुक्त परवान्यांचा उल्लेख करते त्यांच्यात येत नाही, त्यामुळे पुनर्वापराचे हक्क गृहीत धरण्यापूर्वी डेटासेट कॅटलॉग तपासा. Evaluator चा prompt मजकूर CC BY 4.0 आहे, पण तो वापरत असलेले annotated CLEAR आणि PERSUADE 2.0 कॉर्पोरा CC BY-NC-SA 4.0 आहेत. व्यासपीठाला आणि त्यामागील डेटासेटांना खाते लागते.
