const path = require('path');

// react-native-force ships its codegen output (RNSalesforceReactSpec) in android/generated
// instead of generating it into android/build/generated, where autolinking looks by default.
// Point autolinking at the shipped copy so its TurboModules (SFOauthReactBridge etc.) are
// registered on Android. Disabling them (libraryName: null) leaves JS with no native module.
const forceCodegenJni = path.join(
  __dirname,
  'node_modules/react-native-force/android/generated/source/codegen/jni',
);

module.exports = {
  dependencies: {
    'react-native-force': {
      platforms: {
        android: {
          libraryName: 'RNSalesforceReactSpec',
          cmakeListsPath: path.join(forceCodegenJni, 'CMakeLists.txt'),
        },
      },
    },
  },
};
