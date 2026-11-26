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
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "../contexts/AuthContext";
import { COLORS } from "../theme";
import {
  ProfileHomeScreen,
  ProjectListScreen,
  WeekDetailScreen,
  BlogScreen,
  ContactScreen,
  AboutScreen,
} from "../screens/PageScreens";
import WeatherScreen from "../screens/weatherScreen";
import TodoScreen from "../screens/todoScreen";
import VideoScreen from "../screens/VideoScreen";
import ChatScreen from "../screens/ChatScreen";
import LoginScreen from "../components/LoginScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const PROFILE_IMAGE = require("../../assets/my.jpg");

// 로그인이 필요한 화면: 로그인 안 했으면 로그인 화면을 대신 보여줌
const requireLogin = (Screen) => (props) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Screen {...props} /> : <LoginScreen />;
};
const ProtectedChat = requireLogin(ChatScreen);
const ProtectedTodo = requireLogin(TodoScreen);

// 공통 헤더 스타일 (흰색 상단바, 가운데 제목)
const headerStyleOptions = {
  headerStyle: { backgroundColor: COLORS.card },
  headerTintColor: COLORS.text,
  headerTitleStyle: { fontWeight: "bold", fontSize: 17 },
  headerTitleAlign: "center",
  headerShadowVisible: false,
};

// ---------- 하단 탭 (화면 4개, FontAwesome 아이콘) ----------
const tabIcon =
  (name) =>
  ({ color }) => <FontAwesome5 name={name} size={16} color={color} solid />;

function TabNav() {
  return (
    <Tab.Navigator
      screenOptions={({ navigation }) => ({
        ...headerStyleOptions,
        // 탭 화면 헤더 왼쪽: 드로어 열기 버튼
        headerLeft: () => (
          <Pressable
            style={{ marginLeft: 18 }}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            hitSlop={10}
          >
            <FontAwesome5 name="bars" size={18} color={COLORS.text} />
          </Pressable>
        ),
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
        // 높이를 고정하지 않아야 하단 제스처 바만큼 자동으로 띄워줌
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopColor: COLORS.border,
        },
      })}
    >
      <Tab.Screen
        name="Profile"
        component={ProfileHomeScreen}
        options={{ title: "프로필", tabBarIcon: tabIcon("id-badge") }}
      />
      <Tab.Screen
        name="ProjectList"
        component={ProjectListScreen}
        options={{ title: "포트폴리오", tabBarIcon: tabIcon("folder-open") }}
      />
      <Tab.Screen
        name="Blog"
        component={BlogScreen}
        options={{ title: "GitHub", tabBarIcon: tabIcon("github") }}
      />
      <Tab.Screen
        name="Contact"
        component={ContactScreen}
        options={{ title: "연락처", tabBarIcon: tabIcon("phone-alt") }}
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
        contentStyle: { backgroundColor: COLORS.bg },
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
        name="WeekDetail"
        component={WeekDetailScreen}
        options={({ route }) => ({ title: `${route.params?.week}주차` })}
      />
      <Stack.Screen
        name="Video"
        component={VideoScreen}
        options={{ title: "동영상" }}
      />
    </Stack.Navigator>
  );
}

// ---------- 드로어 내용: 프로필 카드 + 메뉴 + 로그인/로그아웃 ----------
function CustomDrawerContent(props) {
  const { user, isAuthenticated, signOut } = useAuth();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.card }}>
      {/* 파란 프로필 영역: 스크롤뷰 밖에 둬서 왼쪽·위까지 꽉 차게 */}
      <View style={[styles.drawerHeader, { paddingTop: insets.top + 24 }]}>
        <Image source={PROFILE_IMAGE} style={styles.drawerAvatar} />
        <Text style={styles.drawerName}>손호석</Text>
        <View style={styles.drawerBadge}>
          <View
            style={[
              styles.dot,
              {
                backgroundColor: isAuthenticated
                  ? "#4ADE80"
                  : "rgba(255,255,255,0.5)",
              },
            ]}
          />
          <Text style={styles.drawerSub} numberOfLines={1}>
            {isAuthenticated ? user.email : "로그인하지 않음"}
          </Text>
        </View>
      </View>

      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{ paddingTop: 10 }}
      >
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* 맨 아래 고정: 로그인 / 로그아웃 */}
      <View
        style={[styles.drawerFooter, { paddingBottom: insets.bottom + 12 }]}
      >
        {isAuthenticated ? (
          <DrawerItem
            label="로그아웃"
            labelStyle={[styles.footerLabel, { color: COLORS.danger }]}
            style={[styles.footerItem, { backgroundColor: COLORS.dangerSoft }]}
            icon={() => (
              <FontAwesome5
                name="sign-out-alt"
                size={15}
                color={COLORS.danger}
              />
            )}
            onPress={async () => {
              await signOut();
              props.navigation.navigate("Home"); // 로그아웃 후 프로필로
            }}
          />
        ) : (
          <DrawerItem
            label="로그인"
            labelStyle={[styles.footerLabel, { color: COLORS.primary }]}
            style={[styles.footerItem, { backgroundColor: COLORS.primarySoft }]}
            icon={() => (
              <FontAwesome5
                name="sign-in-alt"
                size={15}
                color={COLORS.primary}
              />
            )}
            onPress={() => props.navigation.navigate("Chat")} // 로그인 화면이 뜸
          />
        )}
      </View>
    </View>
  );
}

const drawerIcon =
  (name) =>
  ({ color }) => (
    <FontAwesome5 name={name} size={15} color={color} style={{ width: 20 }} />
  );

// ---------- 최상위: 왼쪽 Drawer ----------
export default function AppNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        ...headerStyleOptions,
        drawerPosition: "left",
        drawerType: "front",
        drawerActiveTintColor: COLORS.primary,
        drawerActiveBackgroundColor: COLORS.primarySoft,
        drawerInactiveTintColor: COLORS.sub,
        drawerLabelStyle: { fontSize: 14, fontWeight: "600" },
        drawerItemStyle: { borderRadius: 12, marginHorizontal: 10 },
        sceneStyle: { backgroundColor: COLORS.bg },
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeStack}
        options={{
          title: "홈",
          headerShown: false,
          drawerIcon: drawerIcon("home"),
        }}
      />
      <Drawer.Screen
        name="About"
        component={AboutScreen}
        options={{ title: "소개", drawerIcon: drawerIcon("info-circle") }}
      />
      <Drawer.Screen
        name="Weather"
        component={WeatherScreen}
        options={{ title: "날씨", drawerIcon: drawerIcon("cloud-sun-rain") }}
      />
      <Drawer.Screen
        name="Todo"
        component={ProtectedTodo}
        options={{ title: "할일 관리", drawerIcon: drawerIcon("check-circle") }}
      />
      <Drawer.Screen
        name="Chat"
        component={ProtectedChat}
        options={{ title: "채팅", drawerIcon: drawerIcon("comments") }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerHeader: {
    backgroundColor: COLORS.primary,
    paddingBottom: 22,
    paddingHorizontal: 20,
    borderBottomRightRadius: 24,
  },
  drawerAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.6)",
    marginBottom: 12,
  },
  drawerName: { fontSize: 19, fontWeight: "bold", color: "#fff" },
  drawerBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },
  dot: { width: 7, height: 7, borderRadius: 4 },
  drawerSub: { flex: 1, fontSize: 12, color: "rgba(255,255,255,0.85)" },
  drawerFooter: {
    padding: 10,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.bg,
  },
  footerItem: { borderRadius: 12 },
  footerLabel: { fontSize: 14, fontWeight: "bold" },
});
