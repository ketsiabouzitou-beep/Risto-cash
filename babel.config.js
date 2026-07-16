module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'react-native-reanimated/plugin',
      // Temporarily disabled nativewind for web compatibility
      // 'nativewind/babel',
    ],
  };
};
