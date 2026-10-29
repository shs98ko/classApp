/********************************************************************************
              1.  LoginIn 메인 App.js  
******************************************************************************* */
import React from "react";
import { AuthProvider, AuthContext } from "./src/contexts/AuthContext";
import LoginScreen from "./src/components/LoginScreen";
import MainScreen from "./src/components/MainScreen";

// 로그인 상태에 따라 화면 선택
const Router = () => {
  return (
    <AuthContext.Consumer>
      {(value) =>
        value.isAuthenticated ? (
          // 로그인 상태
          <MainScreen />
        ) : (
          // 로그아웃 상태
          <LoginScreen />
        )
      }
    </AuthContext.Consumer>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  );
}
