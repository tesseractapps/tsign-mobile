#!/usr/bin/env node
/**
 * Writes the iOS Salesforce settings from src/config/env.ts:
 *   - ios/Tsign/bootconfig.plist (consumer key, redirect URI)
 *   - SFDCOAuthLoginHost in ios/Tsign/Info.plist
 *
 * Android reads the same values in android/app/build.gradle.
 *
 * Usage: node scripts/sync-salesforce-config.js [--check]
 *   --check  exit 1 if the iOS files are out of date, without writing them.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const envTsRelative = path.join('src', 'config', 'env.ts');
const envTsPath = path.join(root, envTsRelative);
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

if (!fs.existsSync(envTsPath)) {
  fail(`${envTsRelative} not found.`);
}

// Strip comments so commented-out keys are ignored, keeping string contents intact.
const stripComments = source =>
  source.replace(
    /(['"`])(?:\\.|(?!\1)[^\\])*\1|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,
    match => (match.startsWith('/') ? '' : match),
  );

const envSource = stripComments(fs.readFileSync(envTsPath, 'utf8'));

// Reads `KEY: 'value'` (single, double or backtick quotes; may span lines after the colon).
const readString = key => {
  const pattern = new RegExp(
    `\\b${key}\\s*:\\s*(['"\`])((?:\\\\.|(?!\\1)[^\\\\])*)\\1`,
  );
  const match = envSource.match(pattern);
  if (!match) {
    fail(
      `${envTsRelative} is missing ${key} (it must be a plain string literal)`,
    );
  }
  if (match[1] === '`' && match[2].includes('${')) {
    fail(`${envTsRelative}: ${key} must not use template expressions`);
  }
  return match[2].replace(/\\(.)/g, '$1').trim();
};

const env = {};
for (const key of ['SF_CONSUMER_KEY', 'SF_REDIRECT_URI', 'SF_LOGIN_HOST']) {
  env[key] = readString(key);
  if (!env[key]) {
    fail(`${envTsRelative}: ${key} is empty`);
  }
}
if (/^https?:\/\//.test(env.SF_LOGIN_HOST)) {
  fail(`${envTsRelative}: SF_LOGIN_HOST must not include http:// or https://`);
}

const xml = s =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const bootconfig = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<!-- Generated from src/config/env.ts by scripts/sync-salesforce-config.js. Do not edit. -->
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
  console.log(`Updated ${path.relative(root, file)}`);
}
if (!stale.length) {
  console.log('Salesforce config already up to date.');
}
