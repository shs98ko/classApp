/********************************************************************************
              2.  외부파일: LoginScreen.js
******************************************************************************* */
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  StyleSheet,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from "react-native";

// Context의 전역 상태를 사용하기 위한 Custom Hook
import { useAuth } from "../contexts/AuthContext";

const LoginScreen = () => {
  // Context에서 로그인 관련 전역 데이터 가져오기
  const { signIn, loading, error } = useAuth();

  // 현재 화면에서 사용하는 지역 상태
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [secure, setSecure] = useState(true);

  // 로그인 실패 시 팝업
  useEffect(() => {
    if (error !== "") {
      Alert.alert("로그인 실패", error, [{ text: "확인" }]);
    }
  }, [error]);

  // 이름과 학번이 모두 입력되어야 로그인 가능
  const canLogin = name.trim().length > 0 && studentId.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* 빈 곳을 누르면 키보드 닫기 */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          {/* 학교 로고 */}
          <Image
            source={require("../../assets/knu-logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />

          <View style={styles.form}>
            <Text style={styles.welcome}>KANGNAM UNIVERSITY</Text>
            <Text style={styles.title}>로그인</Text>

            {/* 이름 */}
            <Text style={styles.label}>이름</Text>
            <TextInput
              style={styles.input}
              placeholder="이름을 입력하세요"
              placeholderTextColor="#aab2bf"
              value={name}
              onChangeText={setName}
              returnKeyType="next"
            />

            {/* 학번 */}
            <Text style={styles.label}>학번</Text>
            <View style={styles.passwordBox}>
              <TextInput
                style={styles.passwordInput}
                placeholder="학번을 입력하세요"
                placeholderTextColor="#aab2bf"
                value={studentId}
                onChangeText={(value) =>
                  setStudentId(value.replace(/[^0-9]/g, ""))
                } // 숫자만
                keyboardType="number-pad"
                secureTextEntry={secure}
                maxLength={10}
              />

              {/* 학번 보기 / 숨기기 */}
              <Pressable onPress={() => setSecure(!secure)} hitSlop={10}>
                <Text style={styles.showText}>
                  {secure ? "보기" : "숨기기"}
                </Text>
              </Pressable>
            </View>

            {/* 로그인 버튼 */}
            <Pressable
              style={({ pressed }) => [
                styles.loginButton,
                canLogin ? styles.loginEnabled : styles.loginDisabled,
                pressed && canLogin && styles.pressed,
              ]}
              disabled={!canLogin || loading}
              onPress={() => {
                Keyboard.dismiss();
                signIn(name, studentId);
              }}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.loginText}>로그인</Text>
              )}
            </Pressable>

            {/* 데모 계정 안내 */}
            <Text style={styles.demo}>데모 계정: 손호석 / 202204064</Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  inner: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  logo: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginBottom: 40,
  },
  form: {
    width: "100%",
  },
  welcome: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1,
    color: "#1677ff",
    marginBottom: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#d7dce2",
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    backgroundColor: "#f8f9fb",
  },
  passwordBox: {
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d7dce2",
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: "#f8f9fb",
  },
  passwordInput: {
    flex: 1,
    fontSize: 15,
  },
  showText: {
    color: "#1677ff",
    fontWeight: "bold",
  },
  loginButton: {
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    marginTop: 28,
  },
  loginEnabled: {
    backgroundColor: "#1677ff",
  },
  loginDisabled: {
    backgroundColor: "#aab2bf",
  },
  pressed: {
    opacity: 0.8,
  },
  loginText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  demo: {
    fontSize: 12,
    color: "#89919e",
    marginTop: 14,
    textAlign: "center",
  },
});
