---
name: newsletter-site-notes
description: "Use when writing or revising newsletter site notes."
version: 1.0.0
author: AI agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [newsletter, site-notes, editing, locales, publishing]
    related_skills: [newsletter-editorial-quality, newsletter-publishing, newsletter-editorial-quality]
---

# Newsletter site notes

The site-notes section is a short factual changelog of what readers can see on the site. It is not an
editorial, a roadmap, or a place for the agent's judgment about the week's work. Keep it concise even
when the locale list makes the section long.

## What goes in

- Lead with reader-visible changes: new article, concept, FAQ and resource counts; significant structure
  or link passes; rebuilt offline editions; new repository links. Leave internal plumbing to the linked
  commit history.
- Name temporary free models by exact id, for example `tencent/hy4-flash:free` and
  `meituan/longcat-2.5:free`, and say they were used temporarily. One sentence is enough.
- State only the coming changes the user named. Do not invent roadmap items such as “a clearer note on
  what is coming up.”
- Keep commentary out: no judgments about review capacity, which change is largest, or translations being
  behind.
- **Link the build-on guide, not only the platform.** When a site note says a protocol or platform is in
  development and others can build on it, link the practical developer guide the user names beside the
  platform name; the reader who wants to build needs the how, not the standard's home page.

## Locale list

When translated versions changed, write exactly one short lead sentence:

> Several translated versions of the site were updated. Each language links to its site and, where
> available, its EPUB and PDF.

Then list every configured locale, including English, in the established order. Use the native name with
 the English name in parentheses:

`- [Español (Spanish)](https://edtechdev.github.io/aied/es/): [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.es.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.es.pdf)`

For a language with no book, end with `: site only`. Read the locale set from `content/*/` and the
edition set from `public/aied.*.epub`; never infer that an edition exists from the site route alone.
Keep the list complete even if only several locales changed this week.

## Page-level closeout

- Keep the developer name out of the issue body. Use the `{{editor.name}}` token in the footer;
  `check-push-safety.py` rejects the literal name even when naming the developer is authorized.
- A new issue footer with a literal name fails the push gate; fix the token and rebuild before pushing.
- When the site notes claim a translation or offline edition changed, verify at least one live site route
  and one release download rather than relying on the commit message.
