import "react-native-gesture-handler"; // 반드시 맨 위
import React from "react";
import { View, ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { AuthProvider, useAuth } from "./src/contexts/AuthContext";
import AppNavigator from "./src/navigation/AppNavigator";

// 로그인 여부와 상관없이 바로 프로필(홈) 화면으로 진입
// 로그인은 채팅/할일 화면에 들어갈 때만 요구
const Root = () => {
  const { initializing } = useAuth();

  // 저장된 로그인 상태를 확인하는 동안 잠깐 로딩
  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Root />
    </AuthProvider>
  );
}
