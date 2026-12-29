const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const {withSentryConfig} = require('@sentry/react-native/metro');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {};

// Sentry must wrap last: it adds the ids that match release builds to their source maps.
module.exports = withSentryConfig(
  mergeConfig(getDefaultConfig(__dirname), config),
);
