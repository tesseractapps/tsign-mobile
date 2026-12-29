# App environments

`environments.json` holds the settings for every environment. **To switch environment, change
`activeEnv`** (e.g. `"preuat"`, `"uat"`, `"prod"`) and rebuild:

- **JS** (`src/config/env.ts`) reads the active environment when Metro bundles. Restart Metro with
  `yarn start --reset-cache` after switching.
- **Android** (`android/app/build.gradle`) reads it on every build.
- **iOS**: the "Sync Salesforce config" build phase runs `yarn sync-config` on every Xcode build,
  which writes `ios/Tsign/bootconfig.plist` and `SFDCOAuthLoginHost` in `ios/Tsign/Info.plist`.

Per environment:

| Key | Meaning |
|---|---|
| `SF_CONSUMER_KEY` | Connected app consumer key (public; never put the consumer **secret** here) |
| `SF_REDIRECT_URI` | Must match the connected app callback URL |
| `SF_LOGIN_HOST` | Login host **without** `https://`, e.g. an Experience Cloud site `host/path` |
| `sentryDsn` | Sentry DSN; empty disables Sentry |
| `stripePublishableKey` | Stripe publishable key (`pk_...`); never a secret key (`sk_...`) |

Only public values belong here. Secrets (consumer secret, Stripe secret keys, passwords) must
stay on a server.

`scripts/sync-salesforce-config.js --check` fails if the iOS files are out of date.

## Sentry

Started in `src/config/sentry.ts`. All environments share the `tsign-mobile` project; filter by the
`environment` tag (`preuat`, `uat`, `prod`, or `<env>-development` for dev builds).

Release builds upload source maps (and, on iOS, debug symbols) so production stack traces are
readable. This needs an organization auth token in a git-ignored `.env.sentry-build-plugin` file in
the project root:

```
SENTRY_AUTH_TOKEN=sntrys_...
```

On CI, set `SENTRY_AUTH_TOKEN` as a secret instead. Release builds fail without a token; set
`SENTRY_DISABLE_AUTO_UPLOAD=true` to build without uploading.
