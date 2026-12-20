---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "W3C Verifiable Credentials साठी मुक्त-स्रोत वॉलेट, SDK आणि नेटवर्क, बॅज वितरित करण्यासाठी CLI व एजंट स्किलसह, आणि असा MCP कनेक्टर जो Claude किंवा ChatGPT ला शिकणाऱ्याची प्रमाणपत्रे वाचू देतो व सत्र-सारांश पुन्हा सत्यापनीय नोंदी म्हणून जतन करू देतो."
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
translation_note: "हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही."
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

*हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही.*

**LearnCard** हा Learning Economy Foundation चा [[learner-identity|आजीवन शिक्षण-नोंद]] संस्थेकडे नव्हे, तर शिकणाऱ्याकडे राहील असा मुक्त-स्रोत प्रयत्न आहे आणि तो [[lifelong-learning|आजीवन शिक्षणाला]] पाठिंबा देतो: वेब, iOS आणि Android वरील वॉलेट ॲप, शिवाय W3C Verifiable Credentials — सामान्यतः Open Badges 3.0 — वितरित करण्यासाठी SDK व नेटवर्क, त्यामुळे एका प्रणालीत घेतलेला बॅज वितरकाशी संपर्क न करता दुसऱ्या प्रणालीत सत्यापित होऊ शकतो.

## याच्यासह तुम्ही काय करू शकता

**ईमेल पत्ता असलेल्या कोणालाही प्रमाणपत्र द्या.** प्रवाह असा: issuer → credential → holder → verifier. `send()` प्रोफाइल, DID, किंवा ईमेल अथवा फोनवर Universal Inbox मार्फत पोहोचवते, जे प्राप्तकर्त्याला क्लेम दुवा देते; क्लेम केल्यावर प्रमाणपत्र धारकाच्या नियंत्रणातील DID अंतर्गत एन्क्रिप्टेड स्वरूपात साठवले जाते. वितरक प्रमाणपत्राची स्थिती चिन्हांकित करू शकतो, पण धारकाच्या प्रतीतील डेटापर्यंत पोहोचू शकत नाही.

**AI सहाय्यकाला शिकणाऱ्याची खरी नोंद द्या.** `https://mcp.learncard.ai/` वरील MCP कनेक्टर Claude (Pro किंवा उच्च) किंवा ChatGPT (Plus किंवा उच्च) ला संमतीने शिकणाऱ्याची प्रमाणपत्रे वाचू देतो, त्यामुळे शिकवणी व्यक्तीने दाखवून दिलेल्या कामावर उभी राहू शकते — आणि सत्र-सारांश पुन्हा सत्यापनीय प्रमाणपत्र म्हणून जतन करू शकते. शिकणारा जोडणीच्या वेळी प्रवेश मंजूर करतो आणि जोडणी तोडू शकतो.

**एजंटमधून त्याच्यासह तयार करा.** `npx @learncard/cli skill install` हे Claude Code, Cursor किंवा Codex प्रकल्पात LearnCard स्किल लिहिते, आणि दस्तऐवज `llms.txt`, `llms-full.txt` व कोणतेही पान `.md` म्हणून प्रकाशित करतात. CLI प्रत्येक आदेशासाठी एक JSON ओळ परत करते, `--write` शिवाय लेखन नाकारते, आणि एजंटसाठीचे मार्गदर्शन संदिग्ध नाही: `--network staging` वर रहा, कधीही विचारू नका, सीड कधीही छापू नका.

**होस्ट केलेल्या भागांशिवाय [[open-source|मुक्त-स्रोत]] भाग वापरा.** वॉलेट, SDK आणि नेटवर्क घटक एकाच MIT रेपॉझिटरीत आहेत; सह-व्यासपीठ LearnCloud ही होस्ट केलेली LER सेवा आहे.

## हे कुणासाठी आहे

सुवाह्य सूक्ष्म-प्रमाणपत्रे हवी असलेले नोंदणी अधिकारी, कार्यक्रम रचनाकार आणि [[edtech-platform|व्यासपीठ]] संघ; शिकणाऱ्यांच्या नोंदींवर शिकवणी किंवा डॅशबोर्ड तयार करणारे विकसक; शाळा, क्लब आणि नियोक्त्यांमध्ये एकच वॉलेट हवा असलेले शिकणारे.

## टिपा आणि सावधानता

AI-कडे तोंड करणारी वैशिष्ट्ये सशुल्क चॅट स्तरांवर अवलंबून आहेत, आणि शिकणाऱ्याने परवानगी दिली तरच कनेक्टर वॉलेट वाचतो. प्रत्यक्ष उत्पादनात प्रमाणपत्र वितरित करणे ही खऱ्या जगातील कृती आहे: एजंट दस्तऐवज सांगतात की पाठवलेले परत घेता येत नाही, आणि फोल्डरच्या `.env` मधील सीड ही वितरकाची संपूर्ण सत्ता आहे, त्यामुळे CLI चा स्टेजिंग-प्रथम नियम औपचारिकता नाही. डिजिटल बॅजेसना स्वीकार कमी मिळाल्याचा मोठा इतिहास आहे, आणि प्रमाणित स्वरूप सत्यापन सोडवते, कोणी सत्यापित करते का हे नाही.

हेच फाउंडेशन LearnCloud, ScoutPass (World Scouting चे वॉलेट, ज्याने पहिल्याच आठवड्यात 70,000 हून अधिक बॅज वितरित केल्याचे ते सांगते), LEGO Foundation सोबतचे SuperSkills!, Metaversity, Skills Bridge आणि Internet of Education चालवते.

## जोडलेल्या संकल्पना

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
