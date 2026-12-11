module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // Required by react-native-reanimated 4 – must be the last plugin
    'react-native-worklets/plugin',
  ],
};
