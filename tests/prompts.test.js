import test from 'node:test';
import assert from 'node:assert/strict';
import { parse, check, load, blanksIn } from '../lib/prompts.js';

const file = (over = {}, body = '## Prompt\n\nWrite for [audience].\n\n## Result\n\n## Heading\nHello') => {
  const f = { title: 'T', category: 'UX writing', tool: 'Claude', model: 'M', tested: '2026-01-02', when: 'W', tip: 'Ti: p', ...over };
  return '---\n' + Object.entries(f).map(([k, v]) => `${k}: ${v}`).join('\n') + '\nblanks:\n  audience: new users\n---\n\n' + body;
};
const run = raw => { const p = parse(raw); return { ...p, c: check(p.data, '/nowhere') }; };

test('a complete entry is live, and headings inside the result survive', () => {
  const { data, errors, c } = run(file());
  assert.deepEqual([...errors, ...c.errors], []);
  assert.equal(c.draft, false);
  assert.equal(data.prompt, 'Write for [audience].');
  assert.equal(data.resultText, '## Heading\nHello');
  assert.equal(data.tip, 'Ti: p');
});
test('no result means draft, not error', () => {
  const { c } = run(file({ tool: '' }, '## Prompt\nWrite for [audience].'));
  assert.equal(c.draft, true); assert.deepEqual(c.errors, []);
  assert.ok(c.missing.includes('a real result') && c.missing.includes('tool'));
});
test('an empty Result heading is still a draft', () => assert.equal(run(file({}, '## Prompt\nWrite for [audience].\n\n## Result\n')).c.draft, true));
test('a result without a model is an error', () => assert.match(run(file({ model: '' })).c.errors.join(), /Missing: model/));
test('bad category, date, field, blank and image are named', () => {
  assert.match(run(file({ category: 'Nope' })).c.errors.join(), /"Nope" is not a category/);
  assert.match(run(file({ tested: '2026-02-31' })).c.errors.join(), /real date/);
  assert.match(run(file({ tools: 'x' })).errors.join(), /"tools" is not a known field/);
  assert.match(run(file({}, '## Prompt\nFor [person].\n## Result\nx')).c.errors.join(), /uses \[person\].*lists "audience"/);
  assert.match(run(file({ result: 'a.png' }, '## Prompt\nFor [audience].')).c.errors.join(), /Can't find prompts\/images\/a.png/);
});
test('blanks are lowercase words only', () => assert.deepEqual(blanksIn('[a b] [X] [1] [a b] [c]'), ['a b', 'c']));
test('every file in prompts/ passes the check', () => {
  for (const p of load(new URL('../prompts', import.meta.url).pathname)) assert.deepEqual(p.errors, [], p.file);
});
