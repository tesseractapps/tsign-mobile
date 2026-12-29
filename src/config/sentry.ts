import * as Sentry from '@sentry/react-native';
import { env } from './env';

// Imported first in App.tsx, so errors thrown while other modules load are reported too.
Sentry.init({
  dsn: env.sentryDsn,
  enabled: !!env.sentryDsn,
  environment: env.appEnvironment, // dev builds report as "<env>-development"
  tracesSampleRate: __DEV__ ? 1.0 : 0.2,
  enableLogs: true,

  // Record the screen only around errors, never whole sessions.
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 1.0,

  integrations: [
    Sentry.reactNavigationIntegration({ enableTimeToInitialDisplay: true }),
    // This app shows contracts and signatures: keep everything masked.
    Sentry.mobileReplayIntegration({
      maskAllText: true,
      maskAllImages: true,
      maskAllVectors: true,
      maskedViewClasses: ['RNPDFPdfView', 'PDFView'], // iOS PDF viewer
      screenshotStrategy: 'canvas', // Android: always masks text and images
    }),
  ],

  // The Salesforce SDK logs request arguments and errors to the console, which can
  // contain customer data, so console output is never attached to events or sent as logs.
  // Use Sentry.logger for anything that should reach Sentry.
  beforeBreadcrumb: breadcrumb =>
    breadcrumb.category === 'console' ? null : breadcrumb,
  beforeSendLog: log =>
    log.attributes?.['sentry.origin'] === 'auto.log.console' ? null : log,
});
