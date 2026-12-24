// Reads prompts/*.md and checks every entry. Used by build.js and the tests.
import fs from 'node:fs';
import path from 'node:path';

export const CATEGORIES = {
  'UX writing': '#F0C24F',
  'Research and personas': '#BCD2C4',
  'UI ideas': '#2D4BC8',
  'Design systems': '#DCE1E6',
  'Figma with AI': '#F1AEB9',
  'Case studies': '#1D4038',
  'Design review': '#E4643F',
};
const FIELDS = ['title', 'category', 'tool', 'model', 'tested', 'result', 'result_alt', 'when', 'tip', 'blanks'];
const IMAGE = /\.(png|jpe?g|webp|avif)$/i;
// A blank is lowercase words in square brackets: [audience], [hex values].
export const BLANK = /\[([a-z][a-z0-9 -]*)\]/g;
export const blanksIn = text => [...new Set([...text.matchAll(BLANK)].map(m => m[1]))];

export function parse(raw) {
  const text = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)([\s\S]*)$/);
  if (!m) return { errors: ['The file must start with a details block between two lines of ---'] };
  const data = { blanks: {} }, errors = [];
  let inBlanks = false;
  for (const line of m[1].split('\n')) {
    if (!line.trim()) continue;
    const kv = line.match(/^(\s*)([^:]+):\s*(.*)$/);
    if (!kv) { errors.push(`Can't read this line: "${line.trim()}". Write it as "name: value"`); continue; }
    const [, indent, key, rawValue] = kv, k = key.trim();
    const value = rawValue.trim().replace(/^"(.*)"$/, '$1');
    if (indent && inBlanks) { data.blanks[k] = value; continue; }
    inBlanks = k === 'blanks';
    if (!FIELDS.includes(k)) { errors.push(`"${k}" is not a known field. Use: ${FIELDS.join(', ')}`); continue; }
    if (!inBlanks) data[k] = value;
  }
  const body = m[2].match(/^## Prompt[ \t]*\n([\s\S]*?)(?:^## Result[ \t]*(?:\n([\s\S]*))?)?$(?![\s\S])/m);
  data.prompt = body ? body[1].trim() : '';
  data.resultText = body?.[2]?.trim() || '';
  if (!body) errors.push('Add a line "## Prompt" with the prompt under it');
  return { data, errors };
}

export function check(data, imagesDir) {
  const errors = [], missing = [];
  for (const f of ['title', 'when', 'tip']) if (!data[f]) errors.push(`"${f}" is empty`);
  if (!data.prompt) errors.push('The prompt text is empty');
  if (!data.category) errors.push('"category" is empty');
  else if (!CATEGORIES[data.category]) errors.push(`"${data.category}" is not a category. Use: ${Object.keys(CATEGORIES).join(', ')}`);

  const used = blanksIn(data.prompt || '');
  for (const b of used) if (!(b in data.blanks)) errors.push(`The prompt uses [${b}] but "blanks" does not list it`);
  for (const b of Object.keys(data.blanks)) if (!used.includes(b)) errors.push(`"blanks" lists "${b}" but the prompt never uses [${b}]`);

  if (data.result && data.resultText) errors.push('Use one result: an image in "result", or text under "## Result", not both');
  if (data.result) {
    if (!IMAGE.test(data.result)) errors.push(`"result" must be a .png, .jpg, .webp or .avif file. For a text result, put it under "## Result"`);
    else if (path.basename(data.result) !== data.result) errors.push('"result" is only the file name, for example my-image.png');
    else if (!fs.existsSync(path.join(imagesDir, data.result))) errors.push(`Can't find prompts/images/${data.result}`);
    if (!data.result_alt) missing.push('result_alt (one sentence saying what the image shows)');
  }
  for (const f of ['tool', 'model', 'tested']) if (!data[f]) missing.push(f);
  for (const b of used) if (b in data.blanks && !data.blanks[b]) missing.push(`the value you tested for [${b}]`);
  if (data.tested) {
    const d = new Date(data.tested + 'T00:00:00Z');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.tested) || isNaN(d) || d.toISOString().slice(0, 10) !== data.tested) errors.push(`"tested" must be a real date like 2026-12-24, not "${data.tested}"`);
    else if (d > Date.now() + 864e5) errors.push(`"tested" is in the future: ${data.tested}`);
  }
  const draft = !data.result && !data.resultText;
  if (draft) missing.unshift('a real result');
  else { errors.push(...missing.map(x => `Missing: ${x}`)); }
  return { errors, missing, draft };
}

export function load(dir) {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md') && !f.startsWith('_')).sort();
  return files.map(file => {
    const slug = file.slice(0, -3);
    const { data, errors } = parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.unshift('Name the file with lowercase letters, numbers and hyphens, like my-prompt.md');
    if (!data) return { file, slug, errors, missing: [], draft: false };
    const c = check(data, path.join(dir, 'images'));
    return { file, slug, ...data, errors: [...errors, ...c.errors], missing: c.missing, draft: c.draft };
  });
}
