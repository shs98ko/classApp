/********************************************************************************
              3.  외부파일: MainScreen.js
******************************************************************************* */
import React from "react";
import { View, Text, Pressable, Image, StyleSheet } from "react-native";
import { useAuth } from "../contexts/AuthContext";

const MainScreen = () => {
  // Context의 전역 데이터 사용
  const { user, signOut } = useAuth();

  return (
    <View style={styles.container}>
      {/* 학교 로고 */}
      <Image
        source={require("../../assets/knu-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.subtitle}>로그인 성공</Text>
      <Text style={styles.title}>{user?.name}님, 환영합니다 👋</Text>

      {/* 사용자 정보 카드 */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>소속</Text>
          <Text style={styles.value}>ICT융합공학부</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>이름</Text>
          <Text style={styles.value}>{user?.name}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.label}>학번</Text>
          <Text style={styles.value}>{user?.studentId}</Text>
        </View>
        <View style={styles.divider} />
      </View>

      {/* 로그아웃 버튼 */}
      <Pressable
        style={({ pressed }) => [
          styles.logoutButton,
          pressed && styles.pressed,
        ]}
        onPress={signOut}
      >
        <Text style={styles.logoutText}>로그아웃</Text>
      </Pressable>
    </View>
  );
};
export default MainScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 24,
  },
  logo: {
    width: 90,
    height: 90,
    marginBottom: 24,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1677ff",
    marginBottom: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 28,
  },
  card: {
    width: "100%",
    backgroundColor: "#f8f9fb",
    borderWidth: 1,
    borderColor: "#e5e8ec",
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 6,
    marginBottom: 32,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e8ec",
  },
  label: {
    fontSize: 15,
    color: "#89919e",
  },
  value: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
  },
  logoutButton: {
    width: "100%",
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#ff4b4b",
  },
  pressed: {
    opacity: 0.6,
  },
  logoutText: {
    color: "#ff4b4b",
    fontSize: 16,
    fontWeight: "bold",
  },
});
