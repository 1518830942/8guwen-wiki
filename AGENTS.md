# LLM Wiki Operating Rules

This repository is an LLM-maintained interview-prep wiki. Treat the raw source layer as source of truth and the wiki layer as the compiled knowledge base.

## Repository Layers

- `raw/`: human-curated source files. Do not rewrite, normalize, or delete source files unless the user explicitly asks.
- `wiki/`: LLM-maintained Markdown pages. Create, update, cross-reference, and reorganize these pages as knowledge accumulates.
- `wiki/index.md`: content catalog. Update it whenever wiki pages are added, removed, renamed, or materially changed.
- `wiki/log.md`: append-only chronological log. Add an entry for every ingest, query filed back into the wiki, lint pass, or structural maintenance pass.
- `docs/plans/`: implementation plans and design notes for repository changes.
- `scripts/`: local tools for maintaining the wiki.
- `test/`: tests for repository tooling and conventions.

## Domain Taxonomy

Use these buckets for interview knowledge unless a better local pattern emerges:

- `wiki/sources/`: one page per ingested source, with citation metadata and extraction notes.
- `wiki/topics/`: broad interview topics such as Java, JVM, databases, Redis, operating systems, networks, distributed systems, system design, and algorithms.
- `wiki/concepts/`: focused reusable concepts such as GC roots, MVCC, TCP three-way handshake, cache breakdown, or consistent hashing.
- `wiki/questions/`: interview questions and answer cards. Prefer one canonical page per question.
- `wiki/gaps.md`: open questions, contradictions, missing citations, and source requests.

## Page Conventions

- Use Markdown with Obsidian-style wiki links: `[[topics/java]]`, `[[concepts/mvcc]]`, `[[questions/java-hashmap-resize]]`.
- Prefer stable, lowercase, hyphenated filenames for generated pages.
- Add YAML frontmatter to substantive wiki pages:

```yaml
---
type: topic | concept | source | question | synthesis
status: seed | active | needs-review
created: YYYY-MM-DD
updated: YYYY-MM-DD
source_count: 0
---
```

- Every source-derived claim should cite a source page with a wiki link. If a claim lacks support, mark it in `wiki/gaps.md`.
- When new evidence contradicts existing content, keep both claims visible, note the conflict, cite both sources, and update affected topic/concept/question pages.
- Keep question answers concise enough for interview review, but link to deeper concept and topic pages.

## Ingest Workflow

When the user adds files under `raw/` and asks you to ingest them:

1. Read the new source file without modifying it.
2. Create or update one `wiki/sources/` page that summarizes the source and records metadata.
3. Extract durable concepts, interview questions, pitfalls, examples, and contradictions.
4. Update relevant `wiki/topics/`, `wiki/concepts/`, and `wiki/questions/` pages.
5. Update `wiki/index.md`.
6. Append an entry to `wiki/log.md` using this heading format:

```markdown
## [YYYY-MM-DD] ingest | Source Title
```

7. Run `npm run validate` before reporting completion.

## Query Workflow

When answering against the wiki:

1. Read `wiki/index.md` first.
2. Read the relevant wiki pages and source pages.
3. Answer with citations to wiki pages.
4. If the answer is a useful synthesis, offer to file it into `wiki/questions/` or another appropriate wiki page.

## Lint Workflow

Periodic lint passes should look for:

- broken wiki links;
- wiki pages missing from `wiki/index.md`;
- orphaned or underlinked pages;
- stale claims superseded by newer sources;
- duplicated questions;
- important concepts mentioned but lacking their own page;
- unsupported claims that should be moved to `wiki/gaps.md`.

Run `npm run validate` as the mechanical baseline, then do semantic checks by reading the affected pages.

