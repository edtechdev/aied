---
title: "DeepTutor"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/deeptutor"
source_updated: "2026-09-20T17:30:00-04:00"
translation_note: "இந்தப் பக்கம் ஆங்கிலப் பக்கத்தின் இயந்திர மொழிபெயர்ப்பு; தாய்மொழி பேசுபவர்களால் இன்னும் சரிபார்க்கப்படவில்லை."
type: resource
summary: "DeepTutor முகவர் அடிப்படையிலான கற்பித்தல் சட்டகத்தின் திறந்த மூல வெளியீடு: கற்பித்தல், கேள்வி உருவாக்கம், தேர்ச்சிப் பயிற்சி, ஆய்வு மற்றும் காட்சிப்படுத்தல் ஆகியவற்றுக்கான ஒரே பணியிடம்; பரிசோதிக்கக்கூடிய கற்பவர் நினைவகத்துடன்."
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

*இந்தப் பக்கம் ஆங்கிலப் பக்கத்தின் இயந்திர மொழிபெயர்ப்பு; தாய்மொழி பேசுபவர்களால் இன்னும் சரிபார்க்கப்படவில்லை.*

**DeepTutor** என்பது [[intelligent-tutoring|DeepTutor ஆய்வில்]] மதிப்பிடப்பட்ட கற்பித்தல் சட்டகத்தின் திறந்த மூலச் செயலாக்கம்; அது அந்தக் கட்டுரையின் எல்லையைத் தாண்டி வளர்ந்து, பொதுவான முகவர் அடிப்படையிலான கற்றல் பணியிடமாக மாறியுள்ளது. கற்பித்தல், சிக்கல் தீர்த்தல், வினாடி வினா உருவாக்கம், தேர்ச்சிப் பயிற்சி, ஆய்வு மற்றும் காட்சிப்படுத்தல் ஆகியவை ஒரே திறன் இயக்கச் சூழலையும் ஒரே அமர்வுச் சூழலையும் பங்கிடுகின்றன; எனவே சிக்கல்களைத் தீர்க்கும்போது உருவாகும் கற்பவர் விவரக்குறிப்பு, அதைத் தொடர்ந்து வரும் விளக்கங்களையும் பயிற்சி உருப்படிகளையும் நிபந்தனைப்படுத்துகிறது.

## இதைக் கொண்டு நீங்கள் என்ன செய்யலாம்

பத்து முறைகள் — அரட்டை, கேள்வி கேட்டல், வினாடி வினா, ஆய்வு, காட்சிப்படுத்தல், தீர்த்தல், பாடநெறிப் பயில்வு, தேர்ச்சிப் பாதை, அமிழ்ந்த வாசிப்பு, அமிழ்ந்த பார்வை — ஒரே இயக்கச் சூழலில் இயங்கி, மீண்டும் பயன்படுத்தக்கூடிய அறிவுத் தளங்கள், புத்தகங்கள், வரைவுகள், நோட்டுப் புத்தகங்கள், கேள்வித் தொகுப்புகள் மற்றும் ஆளுமைகளைப் பயன்படுத்துகின்றன. தேடியெடுத்தல் வேண்டுமென்றே பல இயந்திரங்களில் இயங்குகிறது: LlamaIndex, PageIndex, GraphRAG, LightRAG அல்லது தொலை LightRAG சேவையகத்தின் மேல் பதிப்பு செய்யப்பட்ட RAG நூலகங்கள், மேலும் சுயமாக வழங்கப்படும் WeKnora தளம், Tencent IMA அல்லது MarginNote நூலகம், அல்லது இணைக்கப்பட்ட Obsidian vault. நினைவகம் மறைவானதல்ல, பரிசோதிக்கக்கூடியது: L1 தடயங்கள், L2 மேற்பரப்புச் சுருக்கங்கள் மற்றும் L3 தொகுப்பு ஆகியவை தெரியக்கூடியவையும் திருத்தக்கூடியவையும் ஆகும்; ஒவ்வொரு சுருக்கத்தையும் அதன் பின்னுள்ள சான்றுகளுடன் இணைக்கும் ஒரு Memory Graph உள்ளது. ஒரு `deeptutor` இயக்கக்கோப்பு முனைய REPL-ஐயும், தன்னை ஒரு கருவியாக இயக்க விரும்பும் எந்த முகவருக்கும் தொடர்ந்து அளிக்கும் NDJSON-ஐயும் தருகிறது; EduHub சமூகம் நிறுவக்கூடிய திறன்களைப் பகிர்ந்தளிக்கிறது.

## இது யாருக்கானது

கட்டுரை விவரிக்கும் சட்டகத்தின் பயன்படுத்தக்கூடிய பதிப்பை விரும்பும் உயர்கல்வி ஆசிரியர்கள் மற்றும் ஆய்வாளர்கள், செருகக்கூடிய இயக்கச் சூழலின் மேல் கட்டமைக்கும் உருவாக்குநர்கள், தங்கள் சொந்த நிகழ்வை இயக்கத் தயாராக உள்ள சுயமாக வழிநடத்தும் கற்பவர்கள் ஆகியோருக்கானது. ஆவணங்கள் deeptutor.info இல் உள்ளன.

## குறிப்புகள்

Apache 2.0 உரிமத்தின் கீழ் வழங்கப்படுகிறது; செப்டம்பர் 2026 நிலவரப்படி பதிப்பு 1.6.9, சுமார் 40,000 GitHub நட்சத்திரங்களுடன். இதன் பின்னுள்ள வெளியிடப்பட்ட மதிப்பீடு — வலுவான அடிப்படை மாதிரிகளை விட தனிப்பயனாக்கப்பட்ட அளவீடுகளில் சராசரியாக 10.8% முன்னேற்றம், மற்றும் TutorBench தரநிலையில் ஐந்து முதன்மை மாதிரிகளில் 29.4% வலுவான பொது முகவர் பகுத்தறிவு — [[zhao-deeptutor-agentic-personalized-tutoring-2026|கட்டுரைப் பக்கத்தில்]] சுருக்கப்பட்டுள்ளது; அதன் வரம்புகள் இங்கும் பொருந்தும். எந்தவொரு திறந்த மூல AI தொகுப்பையும் போலவே, மாதிரி வழங்குநர் விசைகளை நீங்களே வழங்க வேண்டும்; கணினி அல்லது சேவையக நிறுவலுக்கு Python 3.11 மற்றும் Node தேவை.
