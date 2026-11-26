import React from "react";
import { View, Text, Pressable, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../contexts/AuthContext";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

// 👇 프로필 사진 경로를 여기에 넣으세요.
// 예) const PROFILE_IMAGE = require("../../assets/knu-logo.png");
const PROFILE_IMAGE = require("../../assets/knu-logo.png"); // 예시: 강남대학교 로고

// 공통 버튼
const MenuButton = ({ label, onPress }) => (
  <Pressable
    style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    onPress={onPress}
  >
    <Text style={styles.buttonText}>{label}</Text>
  </Pressable>
);

// ---------------- 프로필 탭 (스택) ----------------
export const ProfileHomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  return (
    <View style={styles.container}>
      {PROFILE_IMAGE ? (
        <Image
          source={PROFILE_IMAGE}
          style={styles.avatar}
          resizeMode="contain"
        />
      ) : (
        <View style={styles.avatarEmpty}>
          <FontAwesome5 name="image" size={36} color="#94A3B8" />
        </View>
      )}
      <Text style={styles.title}>{user?.name}</Text>
      <Text style={styles.text}>학번: {user?.studentId}</Text>
      <Text style={styles.text}>소속: ICT융합공학부</Text>
      <MenuButton
        label="내 연락처 보기"
        onPress={() => navigation.navigate("Contact")}
      />
    </View>
  );
};

export const MyContactScreen = () => (
  <View style={styles.container}>
    <Text style={styles.icon}>📇</Text>
    <Text style={styles.title}>내 연락처</Text>
    <Text style={styles.text}>이메일: example@kangnam.ac.kr</Text>
    <Text style={styles.text}>전화: 010-0000-0000</Text>
  </View>
);

// ---------------- 프로젝트 탭 (스택) ----------------
export const ProjectListScreen = ({ navigation }) => (
  <View style={styles.container}>
    <Text style={styles.icon}>💼</Text>
    <Text style={styles.title}>프로젝트</Text>
    <MenuButton
      label="프로젝트 1"
      onPress={() => navigation.navigate("Project1")}
    />
    <MenuButton
      label="프로젝트 2"
      onPress={() => navigation.navigate("Project2")}
    />
  </View>
);

export const Project1Screen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>프로젝트 1</Text>
    <Text style={styles.text}>날씨 앱 (Expo / React Native)</Text>
    <Text style={styles.text}>위치 기반 날씨 정보를 보여주는 앱입니다.</Text>
  </View>
);

export const Project2Screen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>프로젝트 2</Text>
    <Text style={styles.text}>투두 앱 (Expo / React Native)</Text>
    <Text style={styles.text}>할 일을 추가하고 삭제할 수 있는 앱입니다.</Text>
  </View>
);

// ---------------- 블로그 탭 (스택) ----------------
export const BlogScreen = () => (
  <View style={styles.container}>
    <Text style={styles.icon}>📝</Text>
    <Text style={styles.title}>기술 블로그</Text>
    <View style={styles.card}>
      <Text style={styles.cardText}>
        1. React Native 네비게이션 한 번에 정리하기
      </Text>
    </View>
    <View style={styles.card}>
      <Text style={styles.cardText}>2. useContext로 전역 상태 관리하기</Text>
    </View>
    <View style={styles.card}>
      <Text style={styles.cardText}>3. Flexbox로 모바일 레이아웃 잡는 법</Text>
    </View>
  </View>
);

// ---------------- 연락처 탭 (스택) ----------------
export const ContactScreen = () => (
  <View style={styles.container}>
    <Text style={styles.icon}>📞</Text>
    <Text style={styles.title}>연락처</Text>
    <Text style={styles.text}>이메일: example@kangnam.ac.kr</Text>
    <Text style={styles.text}>전화: 010-0000-0000</Text>
  </View>
);

// ---------------- 드로어: 소개 ----------------
export const AboutScreen = () => (
  <View style={styles.container}>
    <Text style={styles.icon}>ℹ️</Text>
    <Text style={styles.title}>소개</Text>
    <Text style={styles.text}>크로스 플랫폼 실습 과제</Text>
    <Text style={styles.text}>
      Drawer + Tab + Stack 네비게이션 예제 앱입니다.
    </Text>
  </View>
);
// ---------------- 드로어: 날씨 ----------------
export const WeatherScreen = () => (
  <View style={styles.container}>
    <Text style={styles.icon}>🌤️</Text>
    <Text style={styles.title}>날씨</Text>
    <Text style={styles.text}>현재 날씨 정보를 확인할 수 있습니다.</Text>
  </View>
);
//----------------- 드로어: 할일 관리 ----------------
export const TodoScreen = () => (
  <View style={styles.container}>
    <Text style={styles.icon}>📝</Text>
    <Text style={styles.title}>할일 관리</Text>
    <Text style={styles.text}>할 일을 추가하고 삭제할 수 있습니다.</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F1F5F9",
    padding: 24,
    gap: 12,
  },
  icon: { fontSize: 48 },
  title: { fontSize: 26, fontWeight: "bold", color: "#0F172A" },
  text: { fontSize: 16, color: "#334155", textAlign: "center" },
  button: {
    width: "100%",
    height: 52,
    borderRadius: 12,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.7 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e8ec",
  },
  cardText: { fontSize: 15, color: "#111827" },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e8ec",
  },
  avatarEmpty: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
  },
});
