#!/usr/bin/env node
/**
 * Writes the iOS Salesforce settings for the active environment in
 * config/environments.json (see config/README.md):
 *   - ios/Tsign/bootconfig.plist (consumer key, redirect URI)
 *   - SFDCOAuthLoginHost in ios/Tsign/Info.plist
 *
 * Runs automatically as the "Sync Salesforce config" build phase in Xcode.
 * Android reads the same file in android/app/build.gradle.
 *
 * Usage: node scripts/sync-salesforce-config.js [--check]
 *   --check  exit 1 if the iOS files are out of date, without writing them.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const configRelative = path.join('config', 'environments.json');
const configPath = path.join(root, configRelative);
const bootconfigPath = path.join(root, 'ios', 'Tsign', 'bootconfig.plist');
const infoPlistPath = path.join(root, 'ios', 'Tsign', 'Info.plist');
const check = process.argv.includes('--check');

// false: the app shows its own LoginScreen and starts login itself.
// true:  the SDK shows the Salesforce login before React Native loads.
const SHOULD_AUTHENTICATE = false;

const fail = msg => {
  console.error(`error: ${msg}`);
  process.exit(1);
};

if (!fs.existsSync(configPath)) {
  fail(`${configRelative} not found.`);
}

let config;
try {
  config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
} catch (e) {
  fail(`${configRelative} is not valid JSON: ${e.message}`);
}

const envName = config.activeEnv;
const selected = config.environments && config.environments[envName];
if (!selected) {
  fail(`${configRelative}: activeEnv "${envName}" is not defined in "environments"`);
}

const env = {};
for (const key of ['SF_CONSUMER_KEY', 'SF_REDIRECT_URI', 'SF_LOGIN_HOST']) {
  env[key] = typeof selected[key] === 'string' ? selected[key].trim() : '';
  if (!env[key]) {
    fail(`${configRelative}: ${key} is empty for environment "${envName}"`);
  }
}
if (/^https?:\/\//.test(env.SF_LOGIN_HOST)) {
  fail(`${configRelative}: SF_LOGIN_HOST must not include http:// or https:// (environment "${envName}")`);
}

const xml = s =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const bootconfig = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<!-- Generated from config/environments.json by scripts/sync-salesforce-config.js. Do not edit. -->
<plist version="1.0">
<dict>
	<key>remoteAccessConsumerKey</key>
	<string>${xml(env.SF_CONSUMER_KEY)}</string>
	<key>oauthRedirectURI</key>
	<string>${xml(env.SF_REDIRECT_URI)}</string>
	<key>shouldAuthenticate</key>
	<${SHOULD_AUTHENTICATE}/>
</dict>
</plist>
`;

const infoPlist = fs.readFileSync(infoPlistPath, 'utf8');
const hostPattern =
  /(<key>SFDCOAuthLoginHost<\/key>\s*<string>)[^<]*(<\/string>)/;
if (!hostPattern.test(infoPlist)) {
  fail('SFDCOAuthLoginHost not found in ios/Tsign/Info.plist');
}
const newInfoPlist = infoPlist.replace(
  hostPattern,
  `$1${xml(env.SF_LOGIN_HOST)}$2`,
);

const targets = [
  [bootconfigPath, bootconfig],
  [infoPlistPath, newInfoPlist],
];
const stale = targets.filter(
  ([file, content]) =>
    !fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content,
);

if (check) {
  if (stale.length) {
    fail(
      `Salesforce config is out of date (${stale
        .map(([f]) => path.relative(root, f))
        .join(', ')}). Run: yarn sync-config`,
    );
  }
  process.exit(0);
}

for (const [file, content] of stale) {
  fs.writeFileSync(file, content);
  console.log(`Updated ${path.relative(root, file)} (${envName})`);
}
if (!stale.length) {
  console.log(`Salesforce config already up to date (${envName}).`);
}
