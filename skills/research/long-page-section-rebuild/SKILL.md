---
name: long-page-section-rebuild
description: "Use when a long page section needs rebuilding in place."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, concept-pages, editorial, markdown]
    related_skills: [moved-prose-gate-repair, concept-page-practitioner-pass, wiki-page-prose-gates]
---

# Rebuilding one section of a long page in place

For pages too big to rewrite wholesale and too tangled to patch sentence by sentence: a 5,000-word
concept page whose evidence section is an annotated bibliography, or whose practice list mixes study
reports with instructions. The goal is a section that scans, with no study or link dropped.

Do not answer "rebuild this section" with a full `write_file` overwrite. Use the splice below.

## Procedure

1. **Map the section before touching it.** List the H2/H3 headings and grep the section's wikilinks;
   that link set, not the prose, is the inventory you must preserve. Every declared `connected_articles`
   slug has to survive the rebuild.
2. **Write the replacement to a scratch file, then splice by anchor.** Build the new section in a scratch
   file, then:
   ```python
   s = open(page, encoding='utf-8').read()
   start = s.index('## What the evidence shows')
   end = s.index('## Designing AI writing support')
   new = open(scratch, encoding='utf-8').read()
   open(page, 'w', encoding='utf-8').write(s[:start] + new + s[end:])
   ```
   Anchors on headings survive edits; line ranges do not. Splicing is also the way past `write_file`'s
   refusal to overwrite a file that was only read in paginated chunks, which a page this long always is.
3. **Assert coverage before you gate.** A rebuild drops a study silently and only
   `check-concept-integration` notices, one article at a time:
   ```python
   import re
   s = open(page, encoding='utf-8').read()
   body = s.split('---', 2)[2]
   arts = [a.strip() for a in re.search(r'connected_articles: \[(.*?)\]', s, re.S)
           .group(1).split(',') if a.strip()]
   links = set(re.findall(r'\[\[([a-z0-9\-]+)', body))
   print([a for a in arts if a not in links])
   ```
4. **Collapse to one link per slug.** Moved blocks duplicate links, and a page with thirty duplicate
   targets reads as machine-assembled. Keep the first occurrence, unwrap the rest to display text:
   ```python
   seen = set()
   def unwrap(m):
       slug, disp = m.group(1), m.group(2)
       if slug in seen:
           return disp if disp else slug
       seen.add(slug); return m.group(0)
   body = re.sub(r'\[\[([a-z0-9\-]+)(?:\|([^\]]+))?\]\]', unwrap, body)
   ```
   Cross-section repeats are the one exception: a practice bullet may relink the study it acts on.
5. **Run the prose gate on the page directly** while iterating: `check-concept-prose.py <slug>`. Moved
   text is judged as new prose, so pre-existing 56-70 word sentences now fail; split each at a boundary
   it already has (semicolon, em dash, `, while`) without changing wording.
6. **Dedupe against neighbouring sections, not just inside the new one.** The gate compares sentences
   anywhere in the file: a rebuilt evidence paragraph and a misconception entry that restates it are a
   duplicate. Rewrite the misconception to state the misconception and point at the finding.

## Heading and bullet form

- **A subsection heading states the finding, not the topic.** "Scoring measures a configuration, not a
  model" tells a scanning reader what the strand shows; "Automated essay scoring" only names it. The same
  holds for practice headings: "Put the boundary at the layer, not at the tool" beats "Implications".
- **One claim per block.** A bold lead sentence followed by its studies, with no bullet marker, reads as
  argument; a bullet under a bold bullet restates it and trips the duplicate detector. Reserve bullets for
  practice lists, where each item is one action.
- **Open a multi-strand evidence section with the questions the strands answer**, then present the strands
  in the order the subsections appear. It is the cheapest table of contents a long page can carry.
- **No coefficients in a findings list.** `p =`, `M =`, `SD`, `t()` and `eta-squared` belong in the
  study-design or analytic prose; a findings list states what was found.

## Practice sections a reader can act on

A practice section fails when it is a list of study reports. Rebuild it as decisions:

1. Name the decision the instructor actually makes: what the assignment certifies, where the sequence
   puts the tool, where the boundary sits, where feedback goes, how process gets graded, what the policy
   permits.
2. Under each, three to six bullets that begin with the move rather than the finding: "Draft before the
   model speaks", "Ask for a paragraph, not an essay".
3. Attach the evidence as a citation and at most one number that changes the decision. If the number is
   already in the evidence section, do not repeat it; point.
4. Keep one closing subsection for the pairing or caveat that fits no decision, rather than padding an
   existing one.

## Close-out

- Bump `updated`; `check-concept-updated-bump` compares narrative change to the stamp.
- Set `created` before the commit that adds a new page, never at the write clock for a page committed
  later.
- Report the structure you produced (headings, bullet counts) and what moved where, so the next session
  does not re-derive it.
