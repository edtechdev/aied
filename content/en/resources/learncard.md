---
title: "LearnCard"
created: "2026-12-13T09:35:00-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: resource
summary: "An open-source wallet, SDK and network for W3C Verifiable Credentials, with a CLI and agent skill for issuing badges and an MCP connector that lets Claude or ChatGPT read a learner's credentials and save session summaries back as verifiable records."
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
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

**LearnCard** is Learning Economy Foundation's open-source attempt at a [[learner-identity|portable learner record]] supporting [[lifelong-learning|lifelong learning]], one the learner holds rather than the institution: a wallet app on web, iOS and Android plus an SDK and network for issuing W3C Verifiable Credentials, usually Open Badges 3.0, so a badge claimed in one system can be verified in another without calling the issuer.

## What you can do with it

**Issue a credential to anyone with an email address.** The flow is issuer → credential → holder → verifier. `send()` delivers to a profile, a DID, or an email or phone through a Universal Inbox that hands the recipient a claim link; on claiming, the credential is stored encrypted under a DID the holder controls. The issuer can mark a credential's status but cannot reach into the holder's copy of the data.

**Give an AI assistant the learner's actual record.** The MCP connector at `https://mcp.learncard.ai/` lets Claude (Pro or higher) or ChatGPT (Plus or higher) read a learner's credentials with consent, so tutoring can build on what the person has demonstrably done — and save a session summary back as a verifiable credential. The learner approves access at connection and can disconnect.

**Build with it from an agent.** `npx @learncard/cli skill install` writes a LearnCard skill into a Claude Code, Cursor or Codex project, and the docs publish `llms.txt`, `llms-full.txt` and any page as `.md`. The CLI returns one JSON line per command, refuses writes without `--write`, and the agent guidance is unambiguous: stay on `--network staging`, never prompt, never print the seed.

**Use the [[open-source|open-source]] parts without the hosted ones.** The wallet, SDK and network components are in one MIT repository; the sibling platform, LearnCloud, is a hosted LER service.

## Who it is for

Registrars, program designers and [[edtech-platform|platform]] teams who want portable micro-credentials; developers building tutors or dashboards on learner records; learners who want one wallet across schools, clubs and employers.

## Notes and caveats

The AI-facing features rest on paid chat tiers, and the connector reads a wallet only if the learner grants it. Production issuing is a real-world action: the agent docs say a send can't be recalled, and the seed in a folder's `.env` is the issuer's whole authority, so the CLI's staging-first rule is not ceremony. Digital badges have a long history of low uptake, and a standard format solves verification, not whether anyone verifies.

The same foundation runs LearnCloud, ScoutPass (World Scouting's wallet, which it says issued over 70,000 badges in its first week), SuperSkills! with the LEGO Foundation, Metaversity, the Skills Bridge, and the Internet of Education.

## Connected Concepts

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
