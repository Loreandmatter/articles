import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, 'articles');
const PATH_RE = /^articles\/(sr|en|de|es|fr|pt)\/(lore|lab)\/([a-z0-9-]+)\/([a-z0-9-]+)\.md$/;
const VALID_TOPICS = new Set([
  'gradnja-energija',
  'voda-sistemi',
  'poljoprivreda',
  'hrana-cuvanje',
  'dom-svakodnevica',
  'zanati-alati',
  'zdravlje-nega',
  'nauka-otkrica',
]);

function walkMarkdown(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMarkdown(full));
    else out.push(full);
  }
  return out;
}

if (!fs.existsSync(ARTICLES_DIR)) {
  console.log('No articles/ directory present yet.');
  process.exit(0);
}

const files = walkMarkdown(ARTICLES_DIR);
const errors = [];
let checked = 0;

for (const absPath of files) {
  const rel = path.relative(ROOT, absPath).replace(/\\/g, '/');
  const m = rel.match(PATH_RE);
  if (!m) {
    errors.push(`${rel}: unexpected file name or folder structure`);
    continue;
  }
  const [, dirLocale, dirEra, dirTopic, dirSlug] = m;

  const rawBuf = fs.readFileSync(absPath);
  if (rawBuf.subarray(0, 3).equals(Buffer.from([0xef, 0xbb, 0xbf]))) {
    errors.push(`${rel}: UTF-8 BOM is not allowed`);
    continue;
  }
  const text = rawBuf.toString('utf8');
  if (text.includes('\r')) {
    errors.push(`${rel}: CRLF line endings are not allowed; use LF`);
    continue;
  }
  if (!text.startsWith('---\n')) {
    errors.push(`${rel}: missing opening YAML frontmatter delimiter`);
    continue;
  }

  const endIdx = text.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    errors.push(`${rel}: missing closing YAML frontmatter delimiter`);
    continue;
  }

  const fmText = text.slice(4, endIdx);
  const body = text.slice(endIdx + 5).trim();

  let fm;
  try {
    fm = parse(fmText, { uniqueKeys: true });
  } catch (err) {
    errors.push(`${rel}: invalid YAML frontmatter (${err.message})`);
    continue;
  }

  if (!fm || typeof fm !== 'object' || Array.isArray(fm)) {
    errors.push(`${rel}: frontmatter must parse to a mapping`);
    continue;
  }

  for (const key of ['title', 'slug', 'conceptId', 'description', 'coverImage', 'language', 'era', 'topic', 'subcategory', 'legacyCategory']) {
    if (typeof fm[key] !== 'string' || !fm[key].trim()) {
      errors.push(`${rel}: missing or empty string field '${key}'`);
    }
  }

  if (fm.language !== dirLocale) errors.push(`${rel}: language '${fm.language}' does not match directory '${dirLocale}'`);
  if (fm.era !== dirEra) errors.push(`${rel}: era '${fm.era}' does not match directory '${dirEra}'`);
  if (fm.topic !== dirTopic || !VALID_TOPICS.has(fm.topic)) errors.push(`${rel}: invalid topic '${fm.topic}'`);
  if (fm.slug !== dirSlug) errors.push(`${rel}: slug '${fm.slug}' does not match filename '${dirSlug}'`);

  if (!Array.isArray(fm.tags) || fm.tags.length < 5 || fm.tags.length > 7) {
    errors.push(`${rel}: 'tags' must contain 5 to 7 entries`);
  }

  if (!Array.isArray(fm.sources)) {
    errors.push(`${rel}: 'sources' must be an array`);
  } else {
    for (const s of fm.sources) {
      if (!s || typeof s.title !== 'string' || !s.title.trim() || typeof s.url !== 'string' || !/^https?:\/\//.test(s.url)) {
        errors.push(`${rel}: each source entry requires non-empty title and http(s) url`);
        break;
      }
    }
  }

  if (!fm.dateCreated || Number.isNaN(Date.parse(String(fm.dateCreated)))) {
    errors.push(`${rel}: invalid dateCreated`);
  }
  if (!fm.dateUpdated || Number.isNaN(Date.parse(String(fm.dateUpdated)))) {
    errors.push(`${rel}: invalid dateUpdated`);
  }

  if (body.length < 200) {
    errors.push(`${rel}: article body appears empty or unexpectedly short`);
  }

  checked++;
}

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s) across ${checked} checked article(s):`);
  for (const e of errors.slice(0, 50)) console.error(` - ${e}`);
  if (errors.length > 50) console.error(` ... and ${errors.length - 50} more`);
  process.exit(1);
}

console.log(`Validated ${checked} Markdown article(s) cleanly.`);
