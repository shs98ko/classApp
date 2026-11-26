import React from "react";
import { View, Text, Pressable, Image, StyleSheet } from "react-native";
import { DrawerActions } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from "@react-navigation/drawer";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useAuth } from "../contexts/AuthContext";
import {
  ProfileHomeScreen,
  ProjectListScreen,
  Project1Screen,
  Project2Screen,
  BlogScreen,
  ContactScreen,
  AboutScreen,
} from "../screens/PageScreens";
import WeatherScreen from "../screens/weatherScreen";
import TodoScreen from "../screens/todoScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const DARK = "#111827";

// 공통 헤더 스타일 (흰색 상단바)
const headerStyleOptions = {
  headerStyle: { backgroundColor: "#FFFFFF" },
  headerTintColor: DARK,
  headerTitleStyle: { fontWeight: "bold" },
  headerTitleAlign: "center",
  headerShadowVisible: false,
};

// ---------- 하단 탭 (화면 4개) ----------
// 안 눌렀을 때: 빨간 버튼 / 눌렀을 때(선택됨): 초록 버튼
const RED_BUTTON = require("../../assets/red_b.png");
const GREEN_BUTTON = require("../../assets/green_b.png");

const tabIcon =
  () =>
  ({ focused, size }) => (
    <Image
      source={focused ? GREEN_BUTTON : RED_BUTTON}
      style={{ width: size + 4, height: size + 4 }}
      resizeMode="contain"
    />
  );

function TabNav() {
  return (
    <Tab.Navigator
      screenOptions={({ navigation }) => ({
        ...headerStyleOptions,
        // 탭 화면 헤더 왼쪽: 드로어 열기 버튼
        headerLeft: () => (
          <Pressable
            style={{ marginLeft: 16 }}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            hitSlop={10}
          >
            <FontAwesome5 name="bars" size={22} color={DARK} />
          </Pressable>
        ),
        tabBarActiveTintColor: "#16A34A", // 선택된 탭 글자: 초록
        tabBarInactiveTintColor: "#DC2626", // 선택 안 된 탭 글자: 빨강
        tabBarLabelStyle: { fontSize: 12, fontWeight: "600" },
      })}
    >
      <Tab.Screen
        name="Profile"
        component={ProfileHomeScreen}
        options={{ title: "프로필", tabBarIcon: tabIcon() }}
      />
      <Tab.Screen
        name="ProjectList"
        component={ProjectListScreen}
        options={{ title: "프로젝트", tabBarIcon: tabIcon() }}
      />
      <Tab.Screen
        name="Blog"
        component={BlogScreen}
        options={{ title: "블로그", tabBarIcon: tabIcon() }}
      />
      <Tab.Screen
        name="Contact"
        component={ContactScreen}
        options={{ title: "연락처", tabBarIcon: tabIcon() }}
      />
    </Tab.Navigator>
  );
}

// ---------- 스택: 탭 + navigate로 이동하는 화면들 ----------
function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        ...headerStyleOptions,
        contentStyle: { backgroundColor: "#F1F5F9" },
        animation: "slide_from_right",
      }}
    >
      {/* 탭은 자체 헤더를 쓰므로 스택 헤더는 숨김 */}
      <Stack.Screen
        name="MainTabs"
        component={TabNav}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Project1"
        component={Project1Screen}
        options={{ title: "프로젝트 1" }}
      />
      <Stack.Screen
        name="Project2"
        component={Project2Screen}
        options={{ title: "프로젝트 2" }}
      />
    </Stack.Navigator>
  );
}

// ---------- 드로어 내용: 홈 / 소개 + 로그아웃 ----------
function CustomDrawerContent(props) {
  const { user, signOut } = useAuth();

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerName}>환영합니다 👋</Text>
        <Text style={styles.drawerSub}>{user?.email}</Text>
      </View>
      <DrawerItemList {...props} />
      <DrawerItem
        label="로그아웃"
        labelStyle={{ color: "#ff4b4b", fontWeight: "bold" }}
        icon={({ size }) => (
          <FontAwesome5 name="sign-out-alt" size={size - 2} color="#ff4b4b" />
        )}
        onPress={signOut} // isAuthenticated=false → 로그인 화면으로
      />
    </DrawerContentScrollView>
  );
}

// ---------- 최상위: 왼쪽 Drawer ----------
export default function AppNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerPosition: "left",
        drawerType: "front",
        drawerActiveTintColor: "#2563EB",
        ...headerStyleOptions,
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeStack}
        options={{
          title: "홈",
          headerShown: false, // 탭/스택 헤더 사용
          drawerIcon: ({ color, size }) => (
            <FontAwesome5 name="home" size={size - 2} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="About"
        component={AboutScreen}
        options={{
          title: "소개",
          drawerIcon: ({ color, size }) => (
            <FontAwesome5 name="info-circle" size={size - 2} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Weather"
        component={WeatherScreen}
        options={{
          title: "날씨",
          drawerIcon: ({ color, size }) => (
            <FontAwesome5 name="cloud-sun-rain" size={size - 2} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Todo"
        component={TodoScreen}
        options={{
          title: "할일 관리",
          drawerIcon: ({ color, size }) => (
            <FontAwesome5 name="check-circle" size={size - 2} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e8ec",
    marginBottom: 8,
  },
  drawerName: { fontSize: 18, fontWeight: "bold", color: DARK },
  drawerSub: { fontSize: 13, color: "#89919e", marginTop: 4 },
});
