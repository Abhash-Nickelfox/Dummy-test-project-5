/* eslint-disable */
/**
 * checklist.mjs — Print the gate checklist from .gates/config.json
 * Usage: node scripts/gates/checklist.mjs
 */
import { loadConfig, getEnabledGates } from './detect.mjs';
import { toolExists } from './run.mjs';

const config = loadConfig();
const gates = getEnabledGates();
const stack = config.stack || 'unknown';

const GATE_META = {
  // Pre-commit
  trailing_whitespace:  { name: 'Trailing whitespace + EOF newline', phase: 'pre-commit', tool: null },
  eof_newline:          { name: 'EOF newline enforcement',            phase: 'pre-commit', tool: null },
  large_file_blocker:   { name: 'Large file blocker (>10MB staged)', phase: 'pre-commit', tool: null },
  binary_detector:      { name: 'Binary file detector',              phase: 'pre-commit', tool: null },
  temp_junk_detector:   { name: 'Temp/junk file detector',           phase: 'pre-commit', tool: null },
  debug_detector:       { name: 'Debug statement detector',          phase: 'pre-commit', tool: null },
  secret_scanner:       { name: 'Secret scanner',                    phase: 'pre-commit', tool: 'gitleaks' },
  gitignore_validation: { name: 'Gitignore validation',              phase: 'pre-commit', tool: null },
  formatter:            { name: 'Code formatter',                    phase: 'pre-commit', tool: null },
  lint:                 { name: 'Linter',                            phase: 'pre-commit', tool: null },
  lockfile_required:    { name: 'Lockfile required with manifest',   phase: 'pre-commit', tool: null },
  // Pre-push
  branch_naming:        { name: 'Branch naming convention',          phase: 'pre-push',   tool: null },
  prevent_main_push:    { name: 'Prevent direct push to main/master',phase: 'pre-push',   tool: null },
  commit_msg_lint:      { name: 'Conventional commit message lint',  phase: 'pre-push',   tool: null },
  signed_commits:       { name: 'Signed commit verification',        phase: 'pre-push',   tool: 'gpg' },
  full_lint:            { name: 'Full lint check',                   phase: 'pre-push',   tool: null },
  typecheck:            { name: 'TypeScript type check',             phase: 'pre-push',   tool: null },
  unit_tests:           { name: 'Unit tests',                        phase: 'pre-push',   tool: null },
  cve_scan:             { name: 'Dependency CVE scan',               phase: 'pre-push',   tool: null },
  docker_scan:          { name: 'Docker image scan',                 phase: 'pre-push',   tool: 'trivy' },
  db_migration_check:   { name: 'DB migration required check',       phase: 'pre-push',   tool: null },
  api_schema_diff:      { name: 'API schema diff check',             phase: 'pre-push',   tool: null },
  contract_tests:       { name: 'Contract tests',                    phase: 'pre-push',   tool: null },
  integration_tests:    { name: 'Integration tests',                 phase: 'pre-push',   tool: null },
  smoke_load:           { name: 'Smoke / load tests',                phase: 'pre-push',   tool: null },
};

const RESET  = '\x1b[0m';
const RED    = '\x1b[31m';
const GREEN  = '\x1b[32m';
const YELLOW = '\x1b[33m';
const CYAN   = '\x1b[36m';
const BOLD   = '\x1b[1m';

console.log('');
console.log(`${BOLD}${CYAN}🔒 Git Quality Gates — Stack: ${stack}${RESET}`);
console.log('');

function printPhase(phase) {
  const phaseGates = Object.entries(GATE_META).filter(([, m]) => m.phase === phase);
  console.log(`${BOLD}${phase === 'pre-commit' ? 'Pre-commit checks:' : 'Pre-push checks:'}${RESET}`);
  for (const [key, meta] of phaseGates) {
    const status = gates[key];
    if (!status || status === 'not_applicable') {
      console.log(`  ${YELLOW}⚠ ${RESET} ${meta.name} ${YELLOW}(not applicable)${RESET}`);
    } else if (status === 'enabled') {
      const toolMissing = meta.tool && !toolExists(meta.tool);
      if (toolMissing) {
        console.log(`  ${RED}❌${RESET} ${meta.name} ${RED}(MISSING: ${meta.tool})${RESET}`);
      } else {
        console.log(`  ${GREEN}✅${RESET} ${meta.name}`);
      }
    }
  }
  console.log('');
}

printPhase('pre-commit');
printPhase('pre-push');

console.log(`${YELLOW}⚠  To bypass hooks (emergency only):${RESET} git commit --no-verify  |  git push --no-verify`);
console.log('');
