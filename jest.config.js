module.exports = {
  preset: '@react-native/jest-preset',
  testEnvironment: 'node',
  setupFilesAfterEnv: [],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native|@react-navigation|expo(nent)?|@expo|expo-router|@expo/vector-icons|@expo-google-fonts|react-clone-referenced-element|react-native-svg|@react-native-async-storage/async-storage|@tanstack/react-query|zustand))'
  ],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
};
