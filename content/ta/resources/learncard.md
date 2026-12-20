---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "W3C Verifiable Credentials-க்கான திறந்த மூல wallet, SDK மற்றும் network — பதக்கங்களை வழங்குவதற்கான CLI மற்றும் agent skill, மேலும் Claude அல்லது ChatGPT ஒரு கற்பவரின் சான்றுகளைப் படித்து, அமர்வுச் சுருக்கங்களைச் சரிபார்க்கக்கூடிய பதிவுகளாகத் திரும்பச் சேமிக்க உதவும் MCP connector."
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
translation_note: "இந்தப் பக்கம் ஆங்கிலப் பக்கத்தின் இயந்திர மொழிபெயர்ப்பு; தாய்மொழி பேசுபவர்களால் இன்னும் சரிபார்க்கப்படவில்லை."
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

*இந்தப் பக்கம் ஆங்கிலப் பக்கத்தின் இயந்திர மொழிபெயர்ப்பு; தாய்மொழி பேசுபவர்களால் இன்னும் சரிபார்க்கப்படவில்லை.*

**LearnCard** என்பது Learning Economy Foundation-இன் திறந்த மூல முயற்சி: நிறுவனம் அல்ல, கற்பவரே வைத்திருக்கும் [[learner-identity|வாழ்நாள் கற்றல் பதிவு]] — [[lifelong-learning|வாழ்நாள் கற்றலை]] ஆதரிக்கும் — web, iOS மற்றும் Android-இல் ஒரு wallet செயலி, மேலும் W3C Verifiable Credentials (பொதுவாக Open Badges 3.0) வழங்குவதற்கான SDK மற்றும் network. இதனால் ஒரு அமைப்பில் பெறப்பட்ட பதக்கத்தை, வழங்கியவரை அழைக்காமலேயே இன்னொரு அமைப்பில் சரிபார்க்கலாம்.

## இதைக் கொண்டு நீங்கள் என்ன செய்யலாம்

**மின்னஞ்சல் முகவரி உள்ள எவருக்கும் ஒரு சான்றை வழங்குங்கள்.** ஓட்டம்: வழங்குபவர் → சான்று → வைத்திருப்பவர் → சரிபார்ப்பவர். `send()` ஒரு profile-க்கு, ஒரு DID-க்கு, அல்லது Universal Inbox வழியாக மின்னஞ்சல் அல்லது தொலைபேசிக்கு அனுப்பி, பெறுநருக்கு ஒரு claim link கொடுக்கும்; claim செய்ததும், சான்று வைத்திருப்பவர் கட்டுப்படுத்தும் DID-இன் கீழ் மறையாக்கப்பட்டு சேமிக்கப்படும். வழங்குபவர் ஒரு சான்றின் நிலையைக் குறிக்கலாம், ஆனால் வைத்திருப்பவரின் தரவு நகலுக்குள் செல்ல முடியாது.

**ஒரு AI உதவியாளருக்கு கற்பவரின் உண்மையான பதிவைக் கொடுங்கள்.** `https://mcp.learncard.ai/`-இல் உள்ள MCP connector, Claude (Pro அல்லது அதற்கு மேல்) அல்லது ChatGPT (Plus அல்லது அதற்கு மேல்) ஒரு கற்பவரின் சான்றுகளை ஒப்புதலுடன் படிக்க அனுமதிக்கிறது; எனவே tutoring, அந்த நபர் நிரூபணமாகச் செய்தவற்றின் மீது கட்டமைக்க முடியும் — மேலும் ஒரு அமர்வுச் சுருக்கத்தைச் சரிபார்க்கக்கூடிய சான்றாகத் திரும்பச் சேமிக்கலாம். இணைக்கும்போது கற்பவர் அணுகலை அனுமதிக்கிறார், மேலும் இணைப்பைத் துண்டிக்கலாம்.

**ஒரு agent-இலிருந்து இதைக் கொண்டு கட்டுங்கள்.** `npx @learncard/cli skill install` ஒரு Claude Code, Cursor அல்லது Codex திட்டத்தில் LearnCard skill ஒன்றை எழுதுகிறது; ஆவணங்கள் `llms.txt`, `llms-full.txt` மற்றும் எந்தப் பக்கத்தையும் `.md` ஆக வெளியிடுகின்றன. CLI ஒவ்வொரு கட்டளைக்கும் ஒரு JSON வரியைத் திருப்பித் தரும், `--write` இல்லாமல் எழுத மறுக்கும்; agent வழிகாட்டல் தெளிவானது: `--network staging`-இல் இருங்கள், ஒருபோதும் prompt செய்யாதீர்கள், seed-ஐ ஒருபோதும் print செய்யாதீர்கள்.

**Hosted பகுதிகள் இல்லாமல் [[open-source|திறந்த மூல]] பகுதிகளைப் பயன்படுத்துங்கள்.** wallet, SDK மற்றும் network கூறுகள் ஒரே MIT repository-யில் உள்ளன; அதன் துணைத் தளமான LearnCloud, ஒரு hosted LER சேவை.

## இது யாருக்கானது

எடுத்துச் செல்லக்கூடிய micro-credential-களை விரும்பும் பதிவாளர்கள், திட்ட வடிவமைப்பாளர்கள் மற்றும் [[edtech-platform|தளக்]] குழுக்கள்; கற்பவர் பதிவுகளின் மீது tutor-கள் அல்லது dashboard-களை உருவாக்கும் developer-கள்; பள்ளிகள், club-கள் மற்றும் வேலை வழங்குநர்கள் முழுவதும் ஒரே wallet-ஐ விரும்பும் கற்பவர்கள்.

## குறிப்புகளும் எச்சரிக்கைகளும்

AI-ஐ நோக்கிய அம்சங்கள் கட்டண அரட்டை நிலைகளில் தங்கியுள்ளன; கற்பவர் அனுமதித்தால் மட்டுமே connector ஒரு wallet-ஐப் படிக்கும். Production issuing என்பது நிஜ உலகச் செயல்: ஒரு send-ஐ திரும்பப் பெற முடியாது என்று agent ஆவணங்கள் கூறுகின்றன, ஒரு கோப்பகத்தின் `.env`-இல் உள்ள seed தான் வழங்குபவரின் முழு அதிகாரம்; எனவே CLI-இன் staging-first விதி வெறும் சடங்கு அல்ல. டிஜிட்டல் பதக்கங்களுக்கு குறைந்த ஏற்பு என்ற நீண்ட வரலாறு உண்டு; ஒரு நிலையான வடிவம் சரிபார்ப்பைத் தீர்க்கிறது, யாராவது சரிபார்ப்பார்களா என்பதை அல்ல.

அதே அறக்கட்டளை LearnCloud, ScoutPass (World Scouting-இன் wallet; முதல் வாரத்தில் 70,000-க்கும் மேற்பட்ட பதக்கங்களை வழங்கியதாகக் கூறுகிறது), LEGO Foundation-உடன் SuperSkills!, Metaversity, Skills Bridge மற்றும் Internet of Education ஆகியவற்றை நடத்துகிறது.

## இணைக்கப்பட்ட கருத்துகள்

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
