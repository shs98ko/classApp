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
  const { signIn, signUp, loading, error, clearError } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [isSignUp, setIsSignUp] = useState(false); // 로그인 / 회원가입 전환

  // 로그인 실패 시 팝업
  useEffect(() => {
    if (error !== "") {
      Alert.alert(isSignUp ? "회원가입 실패" : "로그인 실패", error, [
        { text: "확인", onPress: clearError },
      ]);
    }
  }, [error]);

  const canSubmit = email.trim().length > 0 && password.length >= 6;

  const submit = () => {
    Keyboard.dismiss();
    isSignUp ? signUp(email, password) : signIn(email, password);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <Image
            source={require("../../assets/knu-logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />

          <View style={styles.form}>
            <Text style={styles.welcome}>KANGNAM UNIVERSITY</Text>
            <Text style={styles.title}>{isSignUp ? "회원가입" : "로그인"}</Text>

            <Text style={styles.label}>이메일</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="#aab2bf"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              returnKeyType="next"
            />

            <Text style={styles.label}>비밀번호</Text>
            <View style={styles.passwordBox}>
              <TextInput
                style={styles.passwordInput}
                placeholder="6자 이상 비밀번호"
                placeholderTextColor="#aab2bf"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={secure}
                autoCapitalize="none"
                onSubmitEditing={() => canSubmit && submit()}
              />
              <Pressable onPress={() => setSecure(!secure)} hitSlop={10}>
                <Text style={styles.showText}>
                  {secure ? "보기" : "숨기기"}
                </Text>
              </Pressable>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.loginButton,
                canSubmit ? styles.loginEnabled : styles.loginDisabled,
                pressed && canSubmit && styles.pressed,
              ]}
              disabled={!canSubmit || loading}
              onPress={submit}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.loginText}>
                  {isSignUp ? "가입하기" : "로그인"}
                </Text>
              )}
            </Pressable>

            <Pressable onPress={() => setIsSignUp(!isSignUp)} hitSlop={10}>
              <Text style={styles.demo}>
                {isSignUp
                  ? "이미 계정이 있나요? 로그인"
                  : "계정이 없나요? 회원가입"}
              </Text>
            </Pressable>

            {/* 데모 계정 안내 */}
            <Text style={styles.demo}>
              데모 계정: demo@gmail.com / pass123{" "}
            </Text>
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
    fontSize: 13,
    color: "#1677ff",
    marginTop: 14,
    textAlign: "center",
  },
});
