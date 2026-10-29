/********************************************************************************
              4.  외부파일: AuthContext.js
******************************************************************************* */
import React, { createContext, useContext, useState } from "react";

// 등록된 계정
const ACCOUNT = { name: "손호석", studentId: "202204064" };

// 1. Context 생성
export const AuthContext = createContext();

// 2. Provider 컴포넌트
export const AuthProvider = ({ children }) => {
  // 전역 로그인 상태
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // 로그인 처리 중 상태
  const [loading, setLoading] = useState(false);

  // 오류 메시지
  const [error, setError] = useState("");

  // 로그인 성공 시 사용자 정보
  const [user, setUser] = useState(null);

  // 로그인 함수
  const signIn = (name, studentId) => {
    setLoading(true);
    setError("");

    const inputName = name.trim();
    const inputId = studentId.trim();

    // 서버 통신을 흉내내기 위해 setTimeout 사용
    setTimeout(() => {
      const nameOk = inputName === ACCOUNT.name;
      const idOk = inputId === ACCOUNT.studentId;

      if (nameOk && idOk) {
        // 로그인 성공: 이때만 사용자 정보 저장
        setUser({ name: inputName, studentId: inputId });
        setIsAuthenticated(true);
      } else if (nameOk) {
        setError("학번이 올바르지 않습니다.");
      } else if (idOk) {
        setError("이름이 올바르지 않습니다.");
      } else {
        setError("이름과 학번이 올바르지 않습니다.");
      }
      setLoading(false);
    }, 800);
  };

  // 로그아웃 함수
  const signOut = () => {
    setIsAuthenticated(false);
    setUser(null); // 사용자 정보도 초기화
    setError("");
  };

  return (
    // Provider를 이용해 전역 데이터 제공
    <AuthContext.Provider
      value={{ isAuthenticated, loading, error, user, signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// 3. useContext를 쉽게 사용하기 위한 함수
export const useAuth = () => {
  return useContext(AuthContext);
};
