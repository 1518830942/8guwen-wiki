const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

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

test('repository contains the required LLM wiki scaffold files', () => {
  for (const file of REQUIRED_FILES) {
    assert.ok(fs.existsSync(path.join(process.cwd(), file)), `${file} should exist`);
  }
});

test('index and log use stable headings that agents can parse', () => {
  const index = fs.readFileSync(path.join(process.cwd(), 'wiki/index.md'), 'utf8');
  const log = fs.readFileSync(path.join(process.cwd(), 'wiki/log.md'), 'utf8');

  assert.match(index, /^# Interview Wiki Index/m);
  assert.match(index, /^## Sources/m);
  assert.match(index, /^## Topics/m);
  assert.match(index, /^## Concepts/m);
  assert.match(index, /^## Questions/m);
  assert.match(log, /^# Wiki Log/m);
  assert.match(log, /^## \[\d{4}-\d{2}-\d{2}\] scaffold \| /m);
});

test('validator reports no diagnostics for the repository scaffold', async () => {
  const { validateWiki } = require('../scripts/validate-wiki.js');
  const diagnostics = await validateWiki(process.cwd());

  assert.deepEqual(diagnostics, []);
});

test('validator detects broken wiki links', async () => {
  const { validateWiki } = require('../scripts/validate-wiki.js');
  const root = makeFixture({
    'AGENTS.md': '# Rules\n',
    'README.md': '# Fixture\n',
    'raw/README.md': '# Raw\n',
    'wiki/index.md': '# Interview Wiki Index\n\n## Sources\n\n## Topics\n\n- [[missing-page]] - Broken.\n\n## Concepts\n\n## Questions\n',
    'wiki/log.md': '# Wiki Log\n\n## [2026-05-07] scaffold | Fixture\n\nCreated fixture.\n',
    'wiki/home.md': '# Home\n\nSee [[missing-page]].\n',
    'wiki/concepts/README.md': '# Concepts\n',
    'wiki/topics/README.md': '# Topics\n',
    'wiki/sources/README.md': '# Sources\n',
    'wiki/questions/README.md': '# Questions\n',
    'wiki/gaps.md': '# Gaps\n',
  });

  const diagnostics = await validateWiki(root);

  assert.ok(diagnostics.some((item) => item.code === 'broken-link'));
});

test('validator detects wiki pages missing from the index', async () => {
  const { validateWiki } = require('../scripts/validate-wiki.js');
  const root = makeFixture({
    'AGENTS.md': '# Rules\n',
    'README.md': '# Fixture\n',
    'raw/README.md': '# Raw\n',
    'wiki/index.md': '# Interview Wiki Index\n\n## Sources\n\n## Topics\n\n## Concepts\n\n## Questions\n',
    'wiki/log.md': '# Wiki Log\n\n## [2026-05-07] scaffold | Fixture\n\nCreated fixture.\n',
    'wiki/home.md': '# Home\n',
    'wiki/topics/java.md': '# Java\n',
    'wiki/concepts/README.md': '# Concepts\n',
    'wiki/topics/README.md': '# Topics\n',
    'wiki/sources/README.md': '# Sources\n',
    'wiki/questions/README.md': '# Questions\n',
    'wiki/gaps.md': '# Gaps\n',
  });

  const diagnostics = await validateWiki(root);

  assert.ok(diagnostics.some((item) => item.code === 'missing-index-entry'));
});

function makeFixture(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'llm-wiki-'));

  for (const [file, content] of Object.entries(files)) {
    const target = path.join(root, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }

  return root;
}
