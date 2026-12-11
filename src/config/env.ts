// App configuration values.
// TODO: fill these in, or load them from your .env setup if you have one.
export const env = {
  sentryDsn: '', // e.g. 'https://xxxx@o0.ingest.sentry.io/0' – leave empty to disable Sentry
  stripePublishableKey: '', // e.g. 'pk_test_...'
  stripeMerchantIdentifier: 'merchant.com.tsign', // iOS Apple Pay merchant id
  stripeUrlScheme: 'tsign', // deep-link scheme used to return from 3-D Secure / bank redirects
  appEnvironment: __DEV__ ? 'development' : 'production',
  // Salesforce Connected App settings, shared by Android and iOS.
  // After changing, run `yarn sync-config` (iOS). Android picks it up on the next build.

  SF_CONSUMER_KEY:
    '3MVG9Ic9oHEvR5ZUVuLc5PZ1capWvZXnf7MLyE8EQmYIk_.ZR4gdkydwBUcz3zPKmYCX9VTq3okMAM36skfj8',
  SF_REDIRECT_URI: 'com.tsign://oauthredirect',
  // Without https://
  SF_LOGIN_HOST: 'tesseractapps-au-uat--preuat.sandbox.my.site.com/TSignApp',
} as const;
