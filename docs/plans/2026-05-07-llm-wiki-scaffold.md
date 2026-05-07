# Interview Wiki Scaffold Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a lightweight LLM-maintained Markdown wiki scaffold for future interview-prep source files.

**Architecture:** Keep raw source files immutable under `raw/`, generated wiki pages under `wiki/`, and agent operating rules in `AGENTS.md`. Add a small Node validation CLI that checks required files, append-only log shape, wiki links, and index coverage without requiring a site framework.

**Tech Stack:** Markdown, Obsidian-style wiki links, Node.js built-in modules, `node:test`.

---

### Task 1: Repository Conventions

**Files:**
- Create: `AGENTS.md`
- Create: `README.md`
- Create: `raw/README.md`
- Create: `wiki/index.md`
- Create: `wiki/log.md`
- Create: `wiki/home.md`
- Create: `wiki/concepts/README.md`
- Create: `wiki/topics/README.md`
- Create: `wiki/sources/README.md`
- Create: `wiki/questions/README.md`
- Create: `wiki/gaps.md`

**Step 1: Write the failing test**

Create `test/wiki-structure.test.js` with assertions that required files exist and that the index/log have parseable headings.

**Step 2: Run test to verify it fails**

Run: `node --test test/wiki-structure.test.js`

Expected: FAIL because the required files and validator do not exist yet.

**Step 3: Write minimal implementation**

Create the directory skeleton, Markdown starter pages, and agent instructions that define raw sources, wiki pages, ingestion, query filing, linting, link conventions, citations, and interview-prep taxonomy.

**Step 4: Run test to verify it passes**

Run: `node --test test/wiki-structure.test.js`

Expected: PASS.

### Task 2: Validation CLI

**Files:**
- Create: `scripts/validate-wiki.js`
- Create: `package.json`
- Modify: `test/wiki-structure.test.js`

**Step 1: Write the failing test**

Add tests for `validateWiki()` that verify required-file checks, broken wiki-link detection, and index coverage.

**Step 2: Run test to verify it fails**

Run: `npm test`

Expected: FAIL because `scripts/validate-wiki.js` is missing.

**Step 3: Write minimal implementation**

Implement a dependency-free Node module exporting `validateWiki(root)` and a CLI that prints diagnostics and exits non-zero on errors.

**Step 4: Run test to verify it passes**

Run: `npm test`

Expected: PASS.

### Task 3: Version Control And Publishing

**Files:**
- Modify: `.gitignore`

**Step 1: Verify repository state**

Run: `git status --short --branch`

Expected: repository initialized with only intended scaffold files.

**Step 2: Run full verification**

Run: `npm test && npm run validate`

Expected: both commands exit 0.

**Step 3: Commit**

Run:

```bash
git add .
git commit -m "feat: scaffold llm-maintained interview wiki"
```

**Step 4: Push**

If GitHub CLI authentication is available and no remote exists, create a private GitHub repository named `8guwen-wiki` and push `main`. If a remote already exists, push to that remote.
