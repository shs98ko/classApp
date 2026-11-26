/********************************************************************************
              LoginScreen.js (Firebase 이메일 로그인 / 회원가입)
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
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useAuth } from "../contexts/AuthContext";
import { COLORS, RADIUS, SHADOW, common } from "../theme";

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
      style={common.screen}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <View style={styles.logoBox}>
            <Image
              source={require("../../assets/knu-logo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <View style={[common.card, styles.form]}>
            <Text style={styles.welcome}>KANGNAM UNIVERSITY</Text>
            <Text style={styles.title}>{isSignUp ? "회원가입" : "로그인"}</Text>
            <Text style={styles.subtitle}>채팅과 할일 관리는 로그인 후 이용할 수 있어요</Text>

            {/* 이메일 */}
            <View style={styles.field}>
              <FontAwesome5 name="envelope" size={14} color={COLORS.muted} />
              <TextInput
                style={styles.fieldInput}
                placeholder="이메일"
                placeholderTextColor={COLORS.muted}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                returnKeyType="next"
              />
            </View>

            {/* 비밀번호 */}
            <View style={styles.field}>
              <FontAwesome5 name="lock" size={14} color={COLORS.muted} />
              <TextInput
                style={styles.fieldInput}
                placeholder="비밀번호 (6자 이상)"
                placeholderTextColor={COLORS.muted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={secure}
                autoCapitalize="none"
                onSubmitEditing={() => canSubmit && submit()}
              />
              <Pressable onPress={() => setSecure(!secure)} hitSlop={10}>
                <FontAwesome5
                  name={secure ? "eye" : "eye-slash"}
                  size={14}
                  color={COLORS.sub}
                />
              </Pressable>
            </View>

            <Pressable
              style={({ pressed }) => [
                common.button,
                { marginTop: 8 },
                !canSubmit && { backgroundColor: COLORS.muted },
                pressed && canSubmit && common.pressed,
              ]}
              disabled={!canSubmit || loading}
              onPress={submit}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={common.buttonText}>{isSignUp ? "가입하기" : "로그인"}</Text>
              )}
            </Pressable>

            <Pressable onPress={() => setIsSignUp(!isSignUp)} hitSlop={10}>
              <Text style={styles.switchText}>
                {isSignUp ? "이미 계정이 있나요? " : "계정이 없나요? "}
                <Text style={styles.switchLink}>{isSignUp ? "로그인" : "회원가입"}</Text>
              </Text>
            </Pressable>
          </View>

          {/* 데모 계정 안내 */}
          <Text style={styles.demo}>데모 계정: demo@gmail.com / pass123</Text>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
export default LoginScreen;

const styles = StyleSheet.create({
  inner: { flex: 1, justifyContent: "center", paddingHorizontal: 22 },
  logoBox: {
    alignSelf: "center",
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    ...SHADOW,
  },
  logo: { width: 70, height: 70 },
  form: { padding: 22, gap: 12 },
  welcome: { fontSize: 11, fontWeight: "700", letterSpacing: 1.2, color: COLORS.primary },
  title: { fontSize: 26, fontWeight: "bold", color: COLORS.text },
  subtitle: { fontSize: 13, color: COLORS.sub, marginBottom: 6 },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    height: 50,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 14,
  },
  fieldInput: { flex: 1, fontSize: 15, color: COLORS.text },
  switchText: { textAlign: "center", fontSize: 13, color: COLORS.sub, marginTop: 4 },
  switchLink: { color: COLORS.primary, fontWeight: "bold" },
  demo: { textAlign: "center", fontSize: 12, color: COLORS.muted, marginTop: 16 },
});
