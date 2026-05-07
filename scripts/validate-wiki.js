#!/usr/bin/env node

const fs = require('node:fs/promises');
const path = require('node:path');

const REQUIRED_FILES = [
  'AGENTS.md',
  'README.md',
  'raw/README.md',
  'wiki/index.md',
  'wiki/log.md',
  'wiki/home.md',
  'wiki/concepts/README.md',
  'wiki/topics/README.md',
  'wiki/sources/README.md',
  'wiki/questions/README.md',
  'wiki/gaps.md',
];

const WIKI_LINK_RE = /\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/g;
const LOG_HEADING_RE = /^## \[\d{4}-\d{2}-\d{2}\] (ingest|query|lint|scaffold|maintenance) \| .+/m;

async function validateWiki(root = process.cwd()) {
  const diagnostics = [];

  for (const file of REQUIRED_FILES) {
    if (!(await exists(path.join(root, file)))) {
      diagnostics.push({
        code: 'missing-required-file',
        file,
        message: `Required file is missing: ${file}`,
      });
    }
  }

  const wikiRoot = path.join(root, 'wiki');
  const wikiFiles = await listMarkdownFiles(wikiRoot);
  const wikiTargets = new Set(wikiFiles.map((file) => toWikiTarget(wikiRoot, file)));
  const indexPath = path.join(root, 'wiki/index.md');
  const indexText = await readIfExists(indexPath);
  const logText = await readIfExists(path.join(root, 'wiki/log.md'));

  if (indexText && !/^# Interview Wiki Index/m.test(indexText)) {
    diagnostics.push({
      code: 'invalid-index-heading',
      file: 'wiki/index.md',
      message: 'Index must start with "# Interview Wiki Index".',
    });
  }

  if (logText && !LOG_HEADING_RE.test(logText)) {
    diagnostics.push({
      code: 'invalid-log-heading',
      file: 'wiki/log.md',
      message: 'Log must contain at least one parseable operation heading.',
    });
  }

  for (const file of wikiFiles) {
    const relativeFile = path.relative(root, file).split(path.sep).join('/');
    const text = await fs.readFile(file, 'utf8');

    for (const target of extractWikiLinks(text)) {
      if (!wikiTargets.has(normalizeWikiTarget(target))) {
        diagnostics.push({
          code: 'broken-link',
          file: relativeFile,
          message: `Broken wiki link: [[${target}]]`,
        });
      }
    }
  }

  if (indexText) {
    const indexedTargets = new Set(extractWikiLinks(indexText).map(normalizeWikiTarget));

    for (const file of wikiFiles) {
      const target = toWikiTarget(wikiRoot, file);
      const relativeFile = path.relative(root, file).split(path.sep).join('/');

      if (isIndexCoverageExempt(relativeFile)) {
        continue;
      }

      if (!indexedTargets.has(target)) {
        diagnostics.push({
          code: 'missing-index-entry',
          file: relativeFile,
          message: `Wiki page is missing from wiki/index.md: [[${target}]]`,
        });
      }
    }
  }

  return diagnostics;
}

function extractWikiLinks(text) {
  const links = [];
  let match;

  while ((match = WIKI_LINK_RE.exec(text)) !== null) {
    links.push(match[1].trim());
  }

  return links;
}

function normalizeWikiTarget(target) {
  return target
    .replace(/\\/g, '/')
    .replace(/^wiki\//, '')
    .replace(/\.md$/, '')
    .replace(/\/index$/, '')
    .replace(/^\/+/, '')
    .trim();
}

function toWikiTarget(wikiRoot, file) {
  const relative = path.relative(wikiRoot, file).split(path.sep).join('/');
  return normalizeWikiTarget(relative);
}

function isIndexCoverageExempt(relativeFile) {
  return relativeFile === 'wiki/index.md' || relativeFile === 'wiki/log.md';
}

async function listMarkdownFiles(root) {
  if (!(await exists(root))) {
    return [];
  }

  const entries = await fs.readdir(root, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(root, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await listMarkdownFiles(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(fullPath);
    }
  }

  return files.sort();
}

async function readIfExists(file) {
  try {
    return await fs.readFile(file, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') {
      return '';
    }
    throw error;
  }
}

async function exists(file) {
  try {
    await fs.access(file);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') {
      return false;
    }
    throw error;
  }
}

async function main() {
  const diagnostics = await validateWiki(process.cwd());

  if (diagnostics.length === 0) {
    console.log('Wiki validation passed.');
    return;
  }

  for (const diagnostic of diagnostics) {
    console.error(`${diagnostic.code}: ${diagnostic.file}: ${diagnostic.message}`);
  }

  process.exitCode = 1;
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

module.exports = {
  validateWiki,
  extractWikiLinks,
  normalizeWikiTarget,
};
