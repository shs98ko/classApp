// Firebase JS SDK + Expo SDK 53 이상에서
// "Component auth has not been registered yet" 에러를 막기 위한 설정
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// package.json "exports" 해석을 끄면 firebase/auth가
// React Native용 빌드(@firebase/auth의 "react-native" 필드)로 연결됨
config.resolver.unstable_enablePackageExports = false;

module.exports = config;
