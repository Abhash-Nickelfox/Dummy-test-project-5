/* eslint-disable */
/**
 * detect.mjs — Load feature flags from .gates/config.json
 */
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

const configPath = join(process.cwd(), '.gates', 'config.json');

let _config = null;

export function loadConfig() {
  if (_config) return _config;
  if (!existsSync(configPath)) {
    console.warn('⚠  .gates/config.json not found. Run NFXinit governance setup.');
    return { stack: 'unknown', features: {}, enabledGates: {} };
  }
  try {
    _config = JSON.parse(readFileSync(configPath, 'utf8'));
    return _config;
  } catch (e) {
    console.error('❌ Failed to parse .gates/config.json:', e.message);
    process.exit(1);
  }
}

export function getFeatures() {
  return loadConfig().features || {};
}

export function getEnabledGates() {
  return loadConfig().enabledGates || {};
}

export function getStack() {
  return loadConfig().stack || 'unknown';
}

export function isGateEnabled(gateName) {
  const gates = getEnabledGates();
  return gates[gateName] === 'enabled';
}

export function isGateApplicable(gateName) {
  const gates = getEnabledGates();
  return gates[gateName] !== 'not_applicable';
}
