# Journal-archive search

Use this when the user points at a journal issue, archive, or "past year" request and expects the
relevant AI-in-education research articles ingested.

## Volume restarts and archive links

A journal that restarts volume numbering can have an archive page with a colliding link. A link such as
`/volume-1/issue-1` may resolve to an old volume (for example a 2018 issue) while the archive heading says a
later year. Do not infer issue contents from the URL or heading.

- Open the site's **current-issue** page for the relaunched issue when it exists.
- Open each article page and read `citation_volume`, `citation_issue`, `citation_firstpage`,
  `citation_lastpage`, `citation_publication_date`, `citation_title`, and `citation_author` metadata.
- If the current-issue page lists only one article, search the site or inspect the article's issue link and
  page span to confirm whether it is the whole issue.
- Download the PDF from the article page, not from a guessed archive path.

## Rolling-window and inclusion checks

- Filter by article `citation_publication_date` (and the PDF's available-online date), not by volume year.
  A volume-year page can carry an older online date, and a relaunched volume can appear in the future.
- When an included archive item is older than the requested window, say so explicitly in the report; do not
  let the volume year imply recency or silently add it.
- Read abstracts and page spans before classifying. Exclude short editorial/front-matter pieces and
  bibliometric studies of another field. Ingest research articles and reviews that meet the user's bar; list
  accessible but excluded pieces separately with links.
- Use the PDF's printed byline for authors when it differs from the article-page metadata, but keep the
  article-page title and publication metadata as the canonical citation record.
