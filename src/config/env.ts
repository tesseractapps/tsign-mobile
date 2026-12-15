// App configuration for the active environment.
// All environments live in config/environments.json; change `activeEnv` there to switch
// (see config/README.md). Android and iOS read the same file at build time.
import environments from '../../config/environments.json';

type EnvName = keyof typeof environments.environments;

const activeEnv = environments.activeEnv as EnvName;
const selected = environments.environments[activeEnv];

if (!selected) {
  throw new Error(
    `config/environments.json: activeEnv "${environments.activeEnv}" is not defined`,
  );
}

export const env = {
  envName: activeEnv,
  sentryDsn: selected.sentryDsn, // empty disables Sentry
  stripePublishableKey: selected.stripePublishableKey, // 'pk_...'
  stripeMerchantIdentifier: 'merchant.com.tsign', // iOS Apple Pay merchant id
  stripeUrlScheme: 'tsign', // deep-link scheme used to return from 3-D Secure / bank redirects
  appEnvironment: __DEV__ ? `${activeEnv}-development` : activeEnv,

  // Salesforce connected app settings (also used by the native builds).
  SF_CONSUMER_KEY: selected.SF_CONSUMER_KEY,
  SF_REDIRECT_URI: selected.SF_REDIRECT_URI,
  SF_LOGIN_HOST: selected.SF_LOGIN_HOST, // without https://
} as const;
