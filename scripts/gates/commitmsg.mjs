/* eslint-disable */
/**
 * commitmsg.mjs — NFXinit commit-msg gate runner
 * Validates conventional commit format.
 * Usage: node commitmsg.mjs <commit-msg-file>
 */
import { readFileSync } from 'fs';
import { ok, fail } from './run.mjs';

const msgFile = process.argv[2];
if (!msgFile) {
  console.error('Usage: node commitmsg.mjs <commit-msg-file>');
  process.exit(1);
}

let message;
try {
  message = readFileSync(msgFile, 'utf8').trim();
} catch (e) {
  console.error('❌ Could not read commit message file:', e.message);
  process.exit(1);
}

// Strip comments (lines starting with #)
const cleanMessage = message.split('\n').filter(l => !l.startsWith('#')).join('\n').trim();

if (!cleanMessage) {
  console.error('❌ Commit message is empty.');
  process.exit(1);
}

// Conventional commits pattern
// type(scope)!: description
const pattern = /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9._\-/]+\))?(!)?:\s.{1,100}$/m;

if (!pattern.test(cleanMessage)) {
  console.error('');
  console.error('\x1b[31m\x1b[1m❌ Commit message does not follow Conventional Commits format.\x1b[0m');
  console.error('');
  console.error('  Your message:');
  console.error('  ' + cleanMessage.split('\n')[0]);
  console.error('');
  console.error('  Required format:');
  console.error('  \x1b[33mtype(scope): description\x1b[0m');
  console.error('');
  console.error('  Valid types: feat | fix | docs | style | refactor | perf | test | build | ci | chore | revert');
  console.error('');
  console.error('  Examples:');
  console.error('  \x1b[32mfeat(auth): add JWT authentication\x1b[0m');
  console.error('  \x1b[32mfix: resolve null pointer in user service\x1b[0m');
  console.error('  \x1b[32mchore(deps): update dependencies\x1b[0m');
  console.error('  \x1b[32mfeat!: breaking change in API\x1b[0m');
  console.error('');
  process.exit(1);
}

// Check subject line length (max 100 chars)
const subject = cleanMessage.split('\n')[0];
if (subject.length > 100) {
  console.error(`❌ Commit subject too long: ${subject.length} chars (max 100).`);
  process.exit(1);
}

ok(`Commit message: "${subject}"`);
