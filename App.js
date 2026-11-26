import "react-native-gesture-handler"; // 반드시 맨 위
import React from "react";
import { View, ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { AuthProvider, useAuth } from "./src/contexts/AuthContext";
import LoginScreen from "./src/components/LoginScreen";
import AppNavigator from "./src/navigation/AppNavigator";

const Router = () => {
  const { isAuthenticated, initializing } = useAuth();

  // 저장된 로그인 상태를 확인하는 동안 로딩 표시
  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#1677ff" />
      </View>
    );
  }

  return isAuthenticated ? (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  ) : (
    <LoginScreen />
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  );
}
