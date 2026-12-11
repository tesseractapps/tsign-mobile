#!/usr/bin/env node
/**
 * Writes the iOS Salesforce settings from .env (or the file named by ENVFILE):
 *   - ios/Tsign/bootconfig.plist (consumer key, redirect URI)
 *   - SFDCOAuthLoginHost in ios/Tsign/Info.plist
 *
 * Android reads the same file directly in android/app/build.gradle.
 *
 * Usage: node scripts/sync-salesforce-config.js [--check]
 *   --check  exit 1 if the iOS files are out of date, without writing them.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const envFile = process.env.ENVFILE || '.env';
const envPath = path.resolve(root, envFile);
const bootconfigPath = path.join(root, 'ios', 'Tsign', 'bootconfig.plist');
const infoPlistPath = path.join(root, 'ios', 'Tsign', 'Info.plist');
const check = process.argv.includes('--check');

const fail = msg => {
  console.error(`error: ${msg}`);
  process.exit(1);
};

if (!fs.existsSync(envPath)) {
  fail(`${envFile} not found. Copy .env.example to .env and fill it in.`);
}

// Minimal .env parser: KEY=VALUE lines, # comments, optional surrounding quotes.
const env = {};
for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
  if (!m) continue;
  let value = m[2];
  if (/^(['"]).*\1$/.test(value)) value = value.slice(1, -1);
  env[m[1]] = value;
}

for (const key of ['SF_CONSUMER_KEY', 'SF_REDIRECT_URI', 'SF_LOGIN_HOST']) {
  if (!env[key]) {
    fail(`${envFile} is missing ${key}`);
  }
}
if (/^https?:\/\//.test(env.SF_LOGIN_HOST)) {
  fail(`${envFile}: SF_LOGIN_HOST must not include http:// or https://`);
}

const xml = s =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const bootconfig = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<!-- Generated from .env by scripts/sync-salesforce-config.js. Do not edit. -->
<plist version="1.0">
<dict>
	<key>remoteAccessConsumerKey</key>
	<string>${xml(env.SF_CONSUMER_KEY)}</string>
	<key>oauthRedirectURI</key>
	<string>${xml(env.SF_REDIRECT_URI)}</string>
	<key>shouldAuthenticate</key>
	<true/>
</dict>
</plist>
`;

const infoPlist = fs.readFileSync(infoPlistPath, 'utf8');
const hostPattern = /(<key>SFDCOAuthLoginHost<\/key>\s*<string>)[^<]*(<\/string>)/;
if (!hostPattern.test(infoPlist)) {
  fail('SFDCOAuthLoginHost not found in ios/Tsign/Info.plist');
}
const newInfoPlist = infoPlist.replace(hostPattern, `$1${xml(env.SF_LOGIN_HOST)}$2`);

const targets = [
  [bootconfigPath, bootconfig],
  [infoPlistPath, newInfoPlist],
];
const stale = targets.filter(
  ([file, content]) => !fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content,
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
  console.log(`Updated ${path.relative(root, file)}`);
}
if (!stale.length) {
  console.log('Salesforce config already up to date.');
}
