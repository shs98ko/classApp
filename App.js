import "react-native-gesture-handler"; // 반드시 맨 위
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { AuthProvider, useAuth } from "./src/contexts/AuthContext";
import LoginScreen from "./src/components/LoginScreen";
import AppNavigator from "./src/navigation/AppNavigator";

const Router = () => {
  const { isAuthenticated } = useAuth();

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
