#!/usr/bin/env node
// Checks that the skill files are consistent. No dependencies. Exit code 1 on any error.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKILL = join(ROOT, 'mobile');
const errors = [];
const fail = (msg) => errors.push(msg);
const read = (p) => readFileSync(p, 'utf8');

const REQUIRED = ['README.md', 'LICENSE', 'CHANGELOG.md', 'AI-SETUP.md', 'AGENTS.md', 'SECURITY.md',
  'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', '.gitignore', 'mobile/SKILL.md', 'mobile/VERSION'];
for (const f of REQUIRED) if (!existsSync(join(ROOT, f))) fail(`missing required file: ${f}`);
if (errors.length) done();

const skillText = read(join(SKILL, 'SKILL.md'));
const fm = /^---\n([\s\S]*?)\n---/.exec(skillText);
if (!fm) fail('mobile/SKILL.md has no frontmatter');
else {
  if (!/^name:\s*mobile\s*$/m.test(fm[1])) fail('SKILL.md frontmatter needs "name: mobile"');
  if (!/^description:\s*\S/m.test(fm[1])) fail('SKILL.md frontmatter needs a description');
}

const topics = readdirSync(SKILL).filter((f) => f.endsWith('.md') && f !== 'SKILL.md');
const core = readdirSync(join(SKILL, 'core')).filter((f) => f.endsWith('.md')).map((f) => `core/${f}`);
const setupText = read(join(ROOT, 'AI-SETUP.md'));
const readmeText = read(join(ROOT, 'README.md'));
for (const t of topics) {
  if (!skillText.includes(`\`${t}\``)) fail(`SKILL.md router does not mention ${t}`);
  if (!setupText.includes(`\`${t}\``)) fail(`AI-SETUP.md does not list ${t}`);
  if (!readmeText.includes(`\`${t}\``)) fail(`README.md table does not list ${t}`);
  const text = read(join(SKILL, t));
  if (!text.replace(/\s*\n>?\s*/g, ' ').includes('Developer overrides')) fail(`${t} does not point to the Developer overrides section`);
}

for (const c of core) {
  if (!skillText.includes(`\`${c}\``)) fail(`SKILL.md router does not mention ${c}`);
  if (!setupText.includes(`\`${c}\``)) fail(`AI-SETUP.md does not list ${c}`);
  if (!readmeText.includes(`\`${c}\``)) fail(`README.md table does not list ${c}`);
  if (!read(join(SKILL, c)).replace(/\s*\n>?\s*/g, ' ').includes('Developer overrides')) fail(`${c} does not point to the Developer overrides section`);
}

for (const m of skillText.matchAll(/`((?:core\/)?[a-z][a-z-]*\.md)`/g)) {
  if (!existsSync(join(SKILL, m[1]))) fail(`SKILL.md names a missing file: ${m[1]}`);
}

// Links between topic files, like `testing.md`, must resolve; links into the separate developer skill are not allowed.
for (const t of [...topics, ...core]) {
  const text = read(join(SKILL, t));
  const dir = t.startsWith('core/') ? join(SKILL, 'core') : SKILL;
  for (const m of text.matchAll(/`((?:\.\.\/|core\/)?[a-z][a-z-]*\.md)`/g)) {
    if (m[1] === 'SKILL.md' || m[1] === '../SKILL.md') continue;
    if (!existsSync(join(dir, m[1]))) fail(`${t} cites a missing file: ${m[1]}`);
  }
  if (/\.\.\/developer\//.test(text)) fail(`${t} still points to the separate developer skill`);
}

// A quoted section after a file name, like `ui-design.md` "Motion", must be a heading in that file.
for (const t of ['SKILL.md', ...topics, ...core]) {
  const text = read(join(SKILL, t));
  const dir = t.startsWith('core/') ? join(SKILL, 'core') : SKILL;
  for (const m of text.matchAll(/`((?:\.\.\/|core\/)?[A-Za-z][A-Za-z-]*\.md)`,?\s+\(?"([^"]+)"/g)) {
    const target = join(dir, m[1]);
    if (!existsSync(target)) continue;
    const headings = [...read(target).matchAll(/^#+\s+(?:\d+[A-Z]?\.\s+)?(.+)$/gm)].map((h) => h[1].trim());
    if (!headings.includes(m[2].replace(/\s+/g, ' '))) fail(`${t} cites a missing section: ${m[1]} "${m[2]}"`);
  }
}

const MAX_SKILL_BYTES = 12 * 1024;
if (Buffer.byteLength(skillText) > MAX_SKILL_BYTES) fail(`SKILL.md is over ${MAX_SKILL_BYTES} bytes; move detail into a topic file`);

const version = read(join(SKILL, 'VERSION')).trim();
if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`mobile/VERSION is not semver: "${version}"`);
if (!readmeText.includes(`badge/version-${version}-`)) fail(`README.md version badge does not show ${version}`);
const changelog = read(join(ROOT, 'CHANGELOG.md'));
const top = /^## \[(\d+\.\d+\.\d+)\]/m.exec(changelog);
if (!top) fail('CHANGELOG.md has no released version heading');
else if (top[1] !== version) fail(`VERSION is ${version} but the newest CHANGELOG entry is ${top[1]}`);
if (!/^## \[Unreleased\]/m.test(changelog)) fail('CHANGELOG.md needs an "## [Unreleased]" heading');

for (const f of ['README.md', 'AI-SETUP.md', 'AGENTS.md', 'CONTRIBUTING.md', 'mobile/SKILL.md', ...topics.map((t) => `mobile/${t}`), ...core.map((c) => `mobile/${c}`)]) {
  if (/AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|ghp_[A-Za-z0-9]{30,}/.test(read(join(ROOT, f)))) fail(`${f} looks like it contains a secret`);
}

done();

function done() {
  if (errors.length) {
    console.error(`validate-skill: ${errors.length} problem(s)`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`validate-skill: ok (version ${read(join(SKILL, 'VERSION')).trim()}, ${topics.length} topic files, ${core.length} core files)`);
}
