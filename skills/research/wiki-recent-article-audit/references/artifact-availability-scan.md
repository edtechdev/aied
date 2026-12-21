# Scanning a recent-article window for free artifacts

Use when the user asks which tools, benchmarks, models or libraries in a recent date window are freely available, rather than asking to repair page structure. Keep the scan read-only unless the user asks for resource pages or article edits.

## Enumerate and extract

1. Select the same date window as `wiki-recent-article-audit`: pages whose `created:` frontmatter is on or after the start date. Use the article slugs to resolve each saved source through `sources:` or `raw/papers/<slug>.md`.
2. Read the raw paper body before the reference list. Extract URLs from lines matching repository/dataset hosts plus availability clauses (`available at`, `we publicly release`, `code is available`, `dataset is available`, `open-source`). PDF extraction often wraps a URL after `https://github.com/`; collapse whitespace across line breaks before matching, or take a separate context pass around every host occurrence and capture the surrounding line.
3. Keep one candidate per artifact, not one per mention. Record the paper slug, artifact name, URL, and whether the paper says code, dataset, benchmark, model, or a general resource. Do not treat a URL that appears only in the reference list as the paper's own artifact.

## Verify availability

- **GitHub repositories:** resolve the repo from the URL, then read its README (`https://raw.githubusercontent.com/<owner>/<repo>/main/README.md`, fallback `master`). Query `https://api.github.com/repos/<owner>/<repo>/contents` to see whether the repository contains code/data or only `README.md`. A README saying assets will be added after acceptance is a placeholder; report it as not yet released, not as available.
- **Hugging Face:** fetch the dataset/model/space URL and record the HTTP status. A 401 on an anonymous fetch usually means gated or authentication-required access; a 404 means the link is dead. Check the repo's own README for the canonical dataset or model link rather than assuming every model mentioned by the paper is public.
- **Other hosts:** test OSF, Zenodo, GitLab, Figshare and Kaggle URLs with a redirect-following fetch. Record access terms or landing-page-only status; an HTTP 200 page can still be an abstract or access-request page.
- **Read all lines before concluding a paper has no artifact.** A PDF can split a repo URL across lines, hide it in a footnote, or place the release link only in the venue or project page. If a paper claims a benchmark/tool release but no URL survives extraction, search the paper title plus artifact name before falling back to 'paper claims it but link not found'.

## Reporting buckets

Report verified public artifacts first, with direct links and one-line scope notes. Then separate:

1. **Claimed but not usable:** README-only placeholders, 404 repositories, auth-gated model pages, data absent from a code repo.
2. **Public supporting resources:** existing datasets, course repositories or general model families the paper uses or cites — label them as existing resources, not releases from the paper.
3. **Availability caveats:** license missing or non-commercial; dataset page says access restricted; repository only links to a private/gated dataset.

Do not convert an artifact into a wiki resource page or add it to concepts during a read-only availability survey; report the links and let the user choose curation. If the survey is repeated, dedupe by repository URL and artifact name across the date window before answering.
