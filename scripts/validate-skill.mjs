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
const setupText = read(join(ROOT, 'AI-SETUP.md'));
const readmeText = read(join(ROOT, 'README.md'));
for (const t of topics) {
  if (!skillText.includes(`\`${t}\``)) fail(`SKILL.md router does not mention ${t}`);
  if (!setupText.includes(`\`${t}\``)) fail(`AI-SETUP.md does not list ${t}`);
  if (!readmeText.includes(`\`${t}\``)) fail(`README.md table does not list ${t}`);
  const text = read(join(SKILL, t));
  if (!text.replace(/\s*\n>?\s*/g, ' ').includes('Developer overrides')) fail(`${t} does not point to the Developer overrides section`);
}

for (const m of skillText.matchAll(/`([a-z][a-z-]*\.md)`/g)) {
  if (!existsSync(join(SKILL, m[1]))) fail(`SKILL.md names a missing file: ${m[1]}`);
}

// Links between topic files, like `testing.md`, must resolve; ../developer/ links are optional companions.
for (const t of topics) {
  const text = read(join(SKILL, t));
  for (const m of text.matchAll(/`([a-z][a-z-]*\.md)`/g)) {
    if (!existsSync(join(SKILL, m[1]))) fail(`${t} cites a missing file: ${m[1]}`);
  }
}

const version = read(join(SKILL, 'VERSION')).trim();
if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`mobile/VERSION is not semver: "${version}"`);
const changelog = read(join(ROOT, 'CHANGELOG.md'));
const top = /^## \[(\d+\.\d+\.\d+)\]/m.exec(changelog);
if (!top) fail('CHANGELOG.md has no released version heading');
else if (top[1] !== version) fail(`VERSION is ${version} but the newest CHANGELOG entry is ${top[1]}`);
if (!/^## \[Unreleased\]/m.test(changelog)) fail('CHANGELOG.md needs an "## [Unreleased]" heading');

for (const f of ['README.md', 'AI-SETUP.md', 'AGENTS.md', 'CONTRIBUTING.md', 'mobile/SKILL.md', ...topics.map((t) => `mobile/${t}`)]) {
  if (/AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|ghp_[A-Za-z0-9]{30,}/.test(read(join(ROOT, f)))) fail(`${f} looks like it contains a secret`);
}

done();

function done() {
  if (errors.length) {
    console.error(`validate-skill: ${errors.length} problem(s)`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`validate-skill: ok (version ${read(join(SKILL, 'VERSION')).trim()}, ${topics.length} topic files)`);
}
