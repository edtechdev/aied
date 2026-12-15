# Briefs that survive a translation wave

A wave is a set of children doing one locale each, and almost every failure in a wave traces to a sentence
missing from the brief rather than to a child's competence. Keep the brief to the six blocks below and make
every stop condition explicit.

## The six blocks

1. **Scope, per collection, with real paths.** List the concept chunks and the FAQ chunks separately, and say
   what an absent chunk means: *this locale has nothing stale in that collection, which is by design; do the
   collections that exist.* A brief that says "stop if a path is missing" will be read literally, and one
   locale will finish the wave with zero pages edited while every other locale reports green.
2. **Packet convention.** `packets/concepts__<slug>.txt`, double underscore, and the FAQ equivalent. State
   what the packet contains (`english_updated` plus the English diff) and that the diff is an upper bound:
   earlier waves have already ported its hunks, so the child greps for the study slug or the sentence and
   ports the residual gap.
3. **What may be touched.** Body prose and, at most, the two stamp fields. Facets, `title`,
   `translation_note`, the italic notice and `connected_*` stay put — with one named exception when the
   English `connected_articles` gained this article's slug, in which case the whole English line is copied
   verbatim rather than an entry appended by hand.
4. **The post-packet delta.** When English gained a block after the packets were cut, name it and say that
   the stamp for that page is the live English `updated`, not the packet's. A page that ports the block and
   stamps the packet value reports stale forever; a page that stamps the live value without porting hides a
   real gap.
5. **Verification, as a command the child runs.** `python3 tooling/scripts/check-translation-parity.py
   --page <bare slug> --locales <loc> --limit 20`, stamped only at 0 failing / 0 warnings. Add that a page
   left unstamped is an acceptable outcome and a page stamped without that run is not.
6. **Scratch and commit rules.** One scratch subdirectory per task, no heredocs (they block in unattended
   turns), no commits, no pushes, no edits to `content/en` or `tooling/`.

## Locale-specific lines worth adding

- **RTL locales (ar, fa, he, ur):** keep ZWNJ, bidi marks and the digit style exactly as the twin has them;
  never convert digits or add directional marks to satisfy a checker.
- **CJK (zh, zh-hant, ja, ko):** full-width punctuation as the twin uses; `zh-hant` keeps its own Taiwan/Hong
  Kong vocabulary and must not be reworded toward Simplified forms.
- **Thai:** no word spaces; never insert spaces between words to satisfy a length or token check.
- **Decimal-comma locales (de, es, fr, it, pt, ru, pl, nl, da, sv, no, fi, cs, sk, hr, sr, hu, ro, tr, el):**
  thousands and decimals follow the twin, and the gate does not check them, so a number that looks wrong in
  the diff is a translation defect you must read for.

## Parent-side closeout, in order

1. Re-run the gate over every modified file of every locale, split by collection. A child's table is a claim.
2. Read the shortfall count per locale; a locale with any nonzero `page(s) short` is unfinished, whatever its
   report says.
3. Run `run-gates.py --changed` once no children are writing, and treat cached gates as valid only when the
   log says the inputs are unchanged.
4. Recompute staleness (`check-translation-staleness.py` plus an independent `source_updated` vs English
   `updated` comparison) before dispatching the next batch; the queue files on disk describe the wave you
   already ran.
5. Commit per locale or per wave by explicit path, with the per-locale counts in the message and the pages
   left unstamped named as deferred work.
