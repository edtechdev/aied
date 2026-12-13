# Proving an ingested page matches the source it cites

Ingestion writes two things: a claim-carrying page, and (sometimes) the preserved source. The page can be
fully green while nothing ever checked it against the source, because the check that does that verification
depends on the source files existing. These rules keep the verification from silently switching itself off.

## Preserve the source in the same pass that writes the page

For every ingested source, before or while writing the page:

```bash
cp <incoming>.pdf  pdf-sources/<slug>.pdf
cp <incoming>.txt  pdf-sources/<slug>.pdf.txt      # pdftotext -layout output
cp <incoming>.txt  raw/papers/<slug>.md            # what the grounding checker reads
```

Both directories are gitignored, so neither copy appears in `git status` and neither absence shows up in a
commit. That is exactly why this is easy to skip and hard to notice: the page commits clean, the gates pass,
and the only artifact that could have caught a misquoted number was never written.

## A dangling `sources:` path turns number grounding off, silently

`verify-number-grounding.py` resolves the page's `sources:` frontmatter to a file under `raw/papers/`. When
that file is absent it prints

```
<slug>: [no raw source found - cannot verify]
… 0 with numbers to review
```

and exits 0. A scoped gate run therefore reports green on a page whose every figure is unchecked. So after
any ingest: confirm the `sources:` path resolves on disk, and run the check in a mode that actually loads it.

The script's positional-file form reported "no raw source found" for pages whose raw file was present, so
do not conclude from a positional run that grounding is satisfied: use `--changed` (after the page is
unstaged, or it sees nothing) or the whole-corpus run, and read its per-article lines rather than its exit
code.

## Grounding treats invented arithmetic as an invented number

The checker looks for the literal numeric token in the source. A figure you computed by subtracting two
printed means is not in the source, so it is flagged:

```
<slug>: 1 numeric claim(s) not found in the raw source -> ['0.466']
```

Do not defend the arithmetic; rewrite the sentence to cite the values the source prints (`moved from 4.239 to
4.705`) instead of their difference. It reads better in prose anyway, and it survives a reader checking the
paper. A whole-corpus run will show a backlog of articles with ungrounded numbers that were there before you
arrived: report that backlog as pre-existing rather than absorbing it into your count.

Rounding is also a miss. The checker matches tokens, not values, so a table printing `3.96` fails a sentence
that says `3.9`. Quote the printed precision or drop the number — do not "tidy" a figure a source printed to
two decimals.

## Getting the full text when the publisher blocks curl

A bot-gated publisher answers HTTP 200 with a 3–5 KB `text/html` splash. `curl` exits 0 and writes a file, so
treat any download under ~100 KB or of type `text/html` as failed and delete the stub before it is mistaken
for a source. Signature: `exit=0 bytes=3038 type=text/html`.

Reach for the free venue of record rather than waiting for the user's PDF:

- **ASEE PEER** serves conference papers at `https://peer.asee.org/<title-slug>.pdf`. The landing page can be
  challenge-gated while the `.pdf` path is served directly, and the slug form works even when the page URL
  does not. A numeric id is not a stable handle — `peer.asee.org/<id>.pdf` can return an unrelated paper with
  no error — so confirm every download with `pdfinfo` and compare the printed `Title` before archiving.
- **WAC Clearinghouse** publishes article pages as HTML; a cookie-consent block precedes the body by several
  thousand characters, so search the extracted text for the article title rather than reading from the top.
- Institutional repositories and ERIC often hold an accepted manuscript when the version of record is closed.

A PDF whose `Author` metadata reads `ChatGPT Deep Research` (or another agent) is a generated report, not a
source: do not ingest it as a page. Mine its footnotes for DOIs, resolve each at `api.crossref.org/works/`,
dedupe against the corpus, and ingest the papers it cites. The report identifies which gap to fill; it does
not fill it.

## Facet values belong to one registry section, and the validator is the only authority

Facet fields are not free text and not interchangeable: each slug lives in exactly one section of
`concepts.registry.yaml`, and `validate-facets.py` accepts it only in that field. Guessing the section from
semantics fails in both directions, for example `trust` is an ethics value and `design-thinking` is a
foundations value, not a pedagogy one. The `audience` enum is a closed list of role nouns and rejects
profession words it does not carry ("teachers" is not in it; "instructors" is). The same holds for
`discipline`: it carries school subjects and fields ("engineering education", "writing education") and has no
member for an honest label like `communication` or `higher education`. When no member fits, write
`discipline: []` and carry the context in prose rather than coining a value the schema will reject.

Write your best guess, run the validator, and let it name the offending section — it reports
`pedagogy value 'x' is not a concept in that registry section`, which is enough to move the value without
further archaeology. Never hand-maintain a mental map of the sections; the validator is cheap and the map is
stale the moment the registry changes.

## One source in a batch is often already ingested

Before writing pages for a batch, check each source against the corpus. A paper's canonical URL, its arXiv
id, or its DOI appearing in an existing `source_url` means it is done, and translating a second page for it
duplicates the weave. Grep for the identifier across `content/en/articles/` and `raw/papers/`, and say which
source was already present when you report, so the batch is not read as "one of the four was skipped".
