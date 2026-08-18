# 8guwen Wiki

> LLM-maintained interview-prep wiki — compiles raw source material into a cross-linked Markdown knowledge base.

This repository implements the LLM Wiki pattern from `llm-wiki.md` for interview-prep knowledge. Raw source files go into `raw/`; the LLM maintains the compiled Markdown wiki under `wiki/`.

## How To Use

1. Add interview-prep source files to `raw/`.
2. Ask the LLM agent to ingest one source or a small batch.
3. Review generated pages in `wiki/`, especially `wiki/index.md` and `wiki/gaps.md`.
4. Run validation:

```bash
npm test
npm run validate
```

## Structure

- `raw/`: immutable source material supplied by you.
- `wiki/index.md`: catalog of wiki pages.
- `wiki/log.md`: append-only maintenance history.
- `wiki/topics/`: broad interview topics.
- `wiki/concepts/`: focused technical concepts.
- `wiki/questions/`: interview question and answer cards.
- `wiki/sources/`: source summaries and extraction notes.
- `wiki/gaps.md`: unresolved contradictions, missing citations, and source requests.
- `scripts/validate-wiki.js`: checks required files, wiki links, log shape, and index coverage.

## Agent Contract

The operating rules are in `AGENTS.md`. Future agents should read that file before changing source or wiki files.

