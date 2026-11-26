/********************************************************************************
              AuthContext.js  (Firebase Auth 연동)
******************************************************************************* */
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  auth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as fbSignOut,
} from "../firebaseConfig";

// 1. Context 생성
export const AuthContext = createContext();

// Firebase 에러 코드 → 한국어 메시지
const toMessage = (err) => {
  switch (err?.code) {
    case "auth/invalid-email":
      return "이메일 형식이 올바르지 않습니다.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "이메일 또는 비밀번호가 올바르지 않습니다.";
    case "auth/email-already-in-use":
      return "이미 가입된 이메일입니다.";
    case "auth/weak-password":
      return "비밀번호는 6자 이상이어야 합니다.";
    case "auth/network-request-failed":
      return "네트워크 연결을 확인해 주세요.";
    case "auth/too-many-requests":
      return "시도가 너무 많습니다. 잠시 후 다시 시도해 주세요.";
    default:
      return err?.message ?? "알 수 없는 오류가 발생했습니다.";
  }
};

// 2. Provider 컴포넌트
export const AuthProvider = ({ children }) => {
  // Firebase 유저 (로그아웃 상태면 null)
  const [user, setUser] = useState(null);
  // 앱 시작 시 저장된 로그인 상태를 복원하는 중인지
  const [initializing, setInitializing] = useState(true);
  // 로그인/가입 처리 중
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 인증 상태 감시 (앱을 껐다 켜도 로그인 유지)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setInitializing(false);
    });
    return unsubscribe;
  }, []);

  const signIn = async (email, password) => {
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (e) {
      setError(toMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email, password) => {
    setLoading(true);
    setError("");
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
    } catch (e) {
      setError(toMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setError("");
    await fbSignOut(auth);
  };

  const clearError = () => setError("");

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!user,
        initializing,
        loading,
        error,
        clearError,
        user,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// 3. useContext를 쉽게 사용하기 위한 함수
export const useAuth = () => useContext(AuthContext);
