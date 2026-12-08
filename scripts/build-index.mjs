import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const BRIEFS_DIR = path.join(ROOT_DIR, 'briefs');
const INDEX_PATH = path.join(BRIEFS_DIR, 'index.json');
const DATE_FILE_RE = /^(\d{4}-\d{2}-\d{2})\.md$/;

/**
 * Strip basic markdown syntax for plain-text summaries.
 * @param {string} text
 * @returns {string}
 */
function stripMarkdown(text) {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/^>\s*/gm, '')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extract metadata from a single brief markdown file.
 * @param {string} date
 * @param {string} rawContent
 */
function parseBriefMeta(date, rawContent) {
  const content = rawContent.replace(/^\uFEFF/, '');
  const lines = content.split(/\r?\n/);

  let title = `${date} 早报`;
  const sections = [];
  const summaryCandidates = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (line.startsWith('# ') && title === `${date} 早报`) {
      title = stripMarkdown(line.slice(2)) || title;
      continue;
    }

    if (line.startsWith('## ')) {
      const sectionName = stripMarkdown(line.slice(3));
      if (sectionName) sections.push(sectionName);
      continue;
    }

    if (
      !line.startsWith('#') &&
      !line.startsWith('|') &&
      !line.startsWith('---') &&
      !line.startsWith('```') &&
      summaryCandidates.length < 3
    ) {
      const cleaned = stripMarkdown(line);
      if (cleaned) summaryCandidates.push(cleaned);
    }
  }

  let summary = summaryCandidates.join(' ').trim();
  if (summary.length > 130) {
    summary = `${summary.slice(0, 127).trim()}...`;
  }

  return {
    date,
    title,
    summary,
    sections,
    path: `briefs/${date}.md`,
  };
}

function buildIndex() {
  if (!fs.existsSync(BRIEFS_DIR)) {
    fs.mkdirSync(BRIEFS_DIR, { recursive: true });
  }

  const entries = fs.readdirSync(BRIEFS_DIR, { withFileTypes: true });
  const briefs = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const match = entry.name.match(DATE_FILE_RE);
    if (!match) continue;

    const date = match[1];
    const filePath = path.join(BRIEFS_DIR, entry.name);
    const rawContent = fs.readFileSync(filePath, 'utf8');
    briefs.push(parseBriefMeta(date, rawContent));
  }

  // Sort newest date first
  briefs.sort((a, b) => b.date.localeCompare(a.date));

  const payload = {
    generatedAt: new Date().toISOString(),
    count: briefs.length,
    latest: briefs.length > 0 ? briefs[0].date : null,
    briefs,
  };

  fs.writeFileSync(INDEX_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`Generated briefs/index.json with ${briefs.length} brief(s). Latest: ${payload.latest ?? 'none'}`);
}

buildIndex();
