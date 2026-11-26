import React from "react";
import {
  View,
  Text,
  Pressable,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Linking,
} from "react-native";
import { WebView } from "react-native-webview";
import { useVideoPlayer, VideoView } from "expo-video";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useAuth } from "../contexts/AuthContext";
import { COLORS, RADIUS, SHADOW, common } from "../theme";

// 👇 프로필 사진
const PROFILE_IMAGE = require("../../assets/my.jpg");

// ===================== 공통 작은 컴포넌트 =====================
const InfoRow = ({ icon, label, value, onPress, last }) => (
  <Pressable
    onPress={onPress}
    disabled={!onPress}
    style={({ pressed }) => [
      styles.infoRow,
      !last && styles.divider,
      pressed && common.pressed,
    ]}
  >
    <View style={styles.infoIcon}>
      <FontAwesome5 name={icon} size={13} color={COLORS.primary} solid />
    </View>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue} numberOfLines={1}>
      {value}
    </Text>
    {onPress && (
      <FontAwesome5 name="chevron-right" size={11} color={COLORS.muted} />
    )}
  </Pressable>
);

const Chips = ({ items }) => (
  <View style={styles.chips}>
    {items.map((t) => (
      <View key={t} style={styles.chip}>
        <Text style={styles.chipText}>{t}</Text>
      </View>
    ))}
  </View>
);

// 화면 위쪽 제목 영역
const PageHeader = ({ icon, title, sub }) => (
  <View style={styles.pageHeader}>
    <View style={styles.pageHeaderIcon}>
      <FontAwesome5 name={icon} size={18} color="#fff" solid />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={common.pageTitle}>{title}</Text>
      {sub ? <Text style={common.pageSub}>{sub}</Text> : null}
    </View>
  </View>
);

// ===================== 프로필 탭 =====================
const SKILLS = [
  "React Native",
  "Expo",
  "Firebase",
  "Flutter",
  "React",
  "Spring Boot",
  "Node.js",
  "PostgreSQL",
];

export const ProfileHomeScreen = () => {
  const { user } = useAuth();
  return (
    <ScrollView
      style={common.screen}
      contentContainerStyle={{ paddingBottom: 28 }}
    >
      {/* 상단 파란 배경 */}
      <View style={styles.banner} />

      {/* 사진 (배경과 카드에 걸치게) */}
      <View style={styles.avatarWrap}>
        {PROFILE_IMAGE ? (
          <Image
            source={PROFILE_IMAGE}
            style={styles.avatar}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.avatar, styles.avatarEmpty]}>
            <FontAwesome5 name="user" size={50} color={COLORS.muted} />
          </View>
        )}
      </View>

      <Text style={styles.profileName}>손호석</Text>
      <Text style={styles.profileRole}>Full Stack App Developer</Text>

      {/* 로그인 상태 뱃지 */}
      <View style={[styles.badge, user ? styles.badgeOn : styles.badgeOff]}>
        <View
          style={[
            styles.dot,
            { backgroundColor: user ? COLORS.success : COLORS.muted },
          ]}
        />
        <Text
          style={[styles.badgeText, { color: user ? "#15803D" : COLORS.sub }]}
        >
          {user ? user.email : "로그인하지 않음"}
        </Text>
      </View>

      <View style={{ paddingHorizontal: 20, gap: 16, marginTop: 20 }}>
        <View style={common.card}>
          <InfoRow icon="university" label="학교" value="강남대학교" />
          <InfoRow icon="laptop-code" label="학부" value="ICT융합공학부" />
          <InfoRow icon="id-card" label="학번" value="202204064" last />
        </View>

        <View style={common.card}>
          <Text style={common.sectionTitle}>관심 기술</Text>
          <Chips items={SKILLS} />
        </View>
      </View>
    </ScrollView>
  );
};

// ===================== 포트폴리오 탭 =====================
// 👇 주차별 실습 결과물 (맨 위에 표시)
//  - 파일을 assets/weeks 폴더에 넣고 null 대신 require(...)로 바꾸기
//  - 파일이 없는데 require하면 앱 전체가 에러나니, 넣은 것만 바꾸세요
//    예) 2: require("../../assets/weeks/week2.png"),
//        5: require("../../assets/weeks/week5.mp4"),
const RESULTS = {
  2: { type: "image", source: require("../../assets/weeks/2week.png") },
  3: { type: "image", source: require("../../assets/weeks/3week.png") },
  5: { type: "image", source: require("../../assets/weeks/5week.png") },
  6: { type: "video", source: require("../../assets/weeks/6week.mp4") },
  7: { type: "video", source: require("../../assets/weeks/7week.mp4") },
  9: { type: "video", source: require("../../assets/weeks/9week.mp4") },
  10: { type: "video", source: require("../../assets/weeks/10week.mp4") },
  11: { type: "video", source: require("../../assets/weeks/11week.mp4") },
};

// 주차별 실습 (git 커밋: 2week ~ 11week)
const WEEKS = [
  {
    week: 2,
    icon: "rocket",
    title: "React Native 개발환경 구축",
    subtitle: "Expo 프로젝트 생성 · 전공·학번·이름 표시 앱",
    topics: [
      "React Native란? (장단점, 크로스플랫폼)",
      "개발환경 준비: Node.js · VS Code · Expo Go",
      "Expo 계정 등록과 프로젝트 생성 (create-expo-app)",
      "npm start로 실행하고 QR로 기기에서 확인",
    ],
    practice: "기본 텍스트를 앱 정보(전공·학번·이름) 표시로 바꾸고 스타일 정리",
  },
  {
    week: 3,
    icon: "paint-brush",
    title: "스타일링 기초",
    subtitle: "인라인 · StyleSheet · 외부 스타일, Flex 레이아웃",
    topics: [
      "정렬: justifyContent · alignItems",
      "인라인 스타일과 StyleSheet(클래스) 스타일",
      "여러 스타일 배열로 함께 적용하기",
      "외부 스타일 파일 분리, Flex로 화면 비율 나누기",
    ],
    practice:
      "학교·학과·학번·이름을 Flex 레이아웃으로 꾸민 화면 (에뮬레이터 캡처 제출)",
  },
  {
    week: 5,
    icon: "puzzle-piece",
    title: "컴포넌트",
    subtitle: "JSX · Image · Switch · FlatList, 다크 모드 토글",
    topics: [
      "컴포넌트 기초(4주): View · Text · Button · TextInput",
      "JSX 문법, 자바스크립트 변수와 조건문",
      "Image로 로고 표시, Switch로 상태 전환",
      "FlatList · SectionList로 목록 표시",
    ],
    practice:
      "Switch로 다크 모드를 켜고 끄는 토글 구현, 새 로고로 레이아웃 변경",
  },
  {
    week: 6,
    icon: "layer-group",
    title: "컴포넌트 응용",
    subtitle: "Modal · KeyboardAvoidingView 등, 모달과 입력 필드",
    topics: [
      "BackHandler · ToastAndroid · DrawerLayoutAndroid",
      "Animated · Dimensions · PixelRatio",
      "KeyboardAvoidingView로 키보드에 가려지지 않게",
      "Linking · Modal · RefreshControl",
    ],
    practice: "Modal 팝업 기능 추가와 입력 필드 구현",
  },
  {
    week: 7,
    icon: "calculator",
    title: "Hook",
    subtitle: "useState · useRef · useEffect · useMemo로 계산기",
    topics: [
      "Hook 규칙: 함수 최상위에서만, use로 시작",
      "useState로 값 저장 · 업데이트",
      "useRef로 요소 직접 제어, useEffect로 생명주기",
      "useMemo로 불필요한 재계산 방지",
    ],
    practice:
      "검은 배경 계산기 UI, 버튼 영역 useMemo 최적화, 입력 시 자동 스크롤",
  },
  {
    week: 9,
    icon: "project-diagram",
    title: "Context API",
    subtitle: "createContext · useContext로 로그인 상태 전역 관리",
    topics: [
      "지역 · 전역 · 서버 · 영구 상태의 차이",
      "Props drilling 문제와 전역 상태 관리",
      "createContext로 Context 만들기, Provider로 값 제공",
      "useContext로 어디서든 값 꺼내 쓰기",
    ],
    practice:
      "AuthContext로 이름·학번 로그인, 로그인하면 메인 화면에 사용자 정보 표시",
  },
  {
    week: 10,
    icon: "compass",
    title: "내비게이션",
    subtitle: "Stack · Tab · Drawer 내비게이션 구성",
    topics: [
      "React Navigation을 쓰는 이유 (화면 이동 · 상태 유지)",
      "Stack: navigate · goBack으로 화면 쌓기",
      "Bottom Tab: 하단 탭 화면 전환",
      "Drawer: 왼쪽 메뉴, drawerType 설정",
    ],
    practice: "Drawer 안에 Tab, Tab 안에 Stack을 넣은 포트폴리오 앱 구조",
  },
  {
    week: 11,
    icon: "database",
    title: "일정관리 + Firebase DB",
    subtitle: "날씨 앱 · 할 일 관리를 Firestore에 저장",
    topics: [
      "expo-location + OpenWeather API로 날씨 앱",
      "할 일 관리: DB 없이(state) → DB 사용(Firestore)",
      "Firebase Auth 이메일 로그인",
      "addDoc · updateDoc · deleteDoc · onSnapshot 실시간 반영",
    ],
    practice:
      "드로어에 날씨 · 할일 관리 추가, 내 uid의 할 일만 Firestore에서 조회",
  },
];

export const ProjectListScreen = ({ navigation }) => (
  <ScrollView style={common.screen} contentContainerStyle={common.scroll}>
    <PageHeader
      icon="folder-open"
      title="포트폴리오"
      sub="2주차 ~ 11주차 수업 실습"
    />

    {/* 동영상 */}
    <Pressable
      onPress={() => navigation.navigate("Video")}
      style={({ pressed }) => [
        common.card,
        styles.listItem,
        pressed && common.pressed,
      ]}
    >
      <View style={common.iconBox}>
        <FontAwesome5 name="film" size={17} color={COLORS.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.itemTitle}>미니 프로젝트 소개 동영상</Text>
        <Text style={styles.itemDesc}>13주차 · ClassApp 시연 영상</Text>
      </View>
      <FontAwesome5 name="chevron-right" size={13} color={COLORS.muted} />
    </Pressable>

    {WEEKS.map((w) => (
      <Pressable
        key={w.week}
        onPress={() => navigation.navigate("WeekDetail", { week: w.week })}
        style={({ pressed }) => [
          common.card,
          styles.listItem,
          pressed && common.pressed,
        ]}
      >
        <View style={styles.weekBadge}>
          <Text style={styles.weekNum}>{w.week}</Text>
          <Text style={styles.weekUnit}>주차</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.itemTitle}>{w.title}</Text>
          <Text style={styles.itemDesc}>{w.subtitle}</Text>
        </View>
        <FontAwesome5 name="chevron-right" size={13} color={COLORS.muted} />
      </Pressable>
    ))}
  </ScrollView>
);

// 실습 결과물: 사진 또는 동영상 (없으면 "준비 중" 표시)
const WeekVideo = ({ source }) => {
  const player = useVideoPlayer(source, (p) => {
    p.loop = true;
  });
  return (
    <VideoView
      style={styles.resultMedia}
      player={player}
      nativeControls
      contentFit="contain"
      fullscreenOptions={{ enable: true }}
    />
  );
};

const WeekResult = ({ result }) => {
  if (!result?.source) {
    return (
      <View style={[styles.resultMedia, styles.resultEmpty]}>
        <FontAwesome5
          name={result?.type === "image" ? "image" : "video"}
          size={30}
          color={COLORS.muted}
        />
        <Text style={styles.resultEmptyText}>실습 결과물 준비 중</Text>
      </View>
    );
  }
  return result.type === "image" ? (
    <Image
      source={result.source}
      style={styles.resultMedia}
      resizeMode="contain"
    />
  ) : (
    <WeekVideo source={result.source} />
  );
};

// 주차 상세 화면 (route.params.week로 어떤 주차인지 받음)
export const WeekDetailScreen = ({ route }) => {
  const w = WEEKS.find((x) => x.week === route.params?.week) ?? WEEKS[0];
  return (
    <ScrollView style={common.screen} contentContainerStyle={common.scroll}>
      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <FontAwesome5 name={w.icon} size={26} color="#fff" />
        </View>
        <Text style={styles.heroWeek}>{w.week}주차</Text>
        <Text style={styles.heroTitle}>{w.title}</Text>
        <Text style={styles.heroSub}>{w.subtitle}</Text>
      </View>

      {/* 실습: 결과물(사진/동영상) + 설명 */}
      <View style={common.card}>
        <Text style={common.sectionTitle}>실습</Text>
        <WeekResult result={RESULTS[w.week]} />
        <View style={[styles.practiceRow, { marginTop: 14 }]}>
          <FontAwesome5 name="code-branch" size={13} color={COLORS.primary} />
          <Text style={styles.featureText}>{w.practice}</Text>
        </View>
        <Text style={styles.commitText}>git commit: {w.week}week</Text>
      </View>

      <View style={common.card}>
        <Text style={common.sectionTitle}>배운 내용</Text>
        {w.topics.map((t, i) => (
          <View
            key={t}
            style={[
              styles.featureLine,
              i < w.topics.length - 1 && styles.divider,
            ]}
          >
            <FontAwesome5 name="check" size={12} color={COLORS.success} />
            <Text style={styles.featureText}>{t}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

// ===================== 블로그 탭 (WebView) =====================
// 👇 내 블로그 주소
const BLOG_URL = "https://github.com/shs98ko";

export const BlogScreen = () => (
  <WebView
    source={{ uri: BLOG_URL }}
    startInLoadingState // 로딩 중 표시
    renderLoading={() => (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    )}
  />
);

// ===================== 연락처 탭 =====================
const PHONE = "010-0000-0000";

export const ContactScreen = () => {
  const { user } = useAuth();
  const email = user?.email;

  return (
    <ScrollView style={common.screen} contentContainerStyle={common.scroll}>
      <PageHeader icon="phone-alt" title="연락처" />

      <View style={common.card}>
        <InfoRow
          icon="envelope"
          label="이메일"
          value={email ?? "로그인하지 않음"}
          onPress={email ? () => Linking.openURL(`mailto:${email}`) : undefined}
        />
        <InfoRow
          icon="phone"
          label="전화"
          value={PHONE}
          onPress={() => Linking.openURL(`tel:${PHONE}`)}
        />
        <InfoRow
          icon="github"
          label="깃허브"
          value="https://github.com/shs98ko"
          onPress={() => Linking.openURL(BLOG_URL)}
          last
        />
      </View>
    </ScrollView>
  );
};

// ===================== 드로어: 소개 =====================
const FEATURES = [
  {
    icon: "bars",
    title: "네비게이션",
    desc: "Drawer · Bottom Tab · Stack 조합",
  },
  {
    icon: "user-lock",
    title: "로그인",
    desc: "Firebase Authentication (이메일)",
  },
  {
    icon: "comments",
    title: "실시간 채팅",
    desc: "Firestore onSnapshot으로 반 전체 채팅",
  },
  {
    icon: "check-double",
    title: "할일 관리",
    desc: "내 할 일을 Firestore에 저장",
  },
  { icon: "cloud-sun", title: "날씨", desc: "현재 위치 + OpenWeather API" },
  { icon: "film", title: "블로그 · 동영상", desc: "WebView와 expo-video" },
];

export const AboutScreen = () => (
  <ScrollView style={common.screen} contentContainerStyle={common.scroll}>
    <View style={styles.hero}>
      <View style={styles.heroIcon}>
        <FontAwesome5 name="mobile-alt" size={28} color="#fff" />
      </View>
      <Text style={styles.heroTitle}>ClassApp</Text>
      <Text style={styles.heroSub}>
        크로스 플랫폼 프로그래밍 · 13주 미니 프로젝트
      </Text>
      <View style={styles.heroTags}>
        {["Expo SDK 54", "React Native", "Firebase"].map((t) => (
          <Text key={t} style={styles.heroTag}>
            {t}
          </Text>
        ))}
      </View>
    </View>

    <View style={common.card}>
      <Text style={common.sectionTitle}>주요 기능</Text>
      {FEATURES.map((f, i) => (
        <View
          key={f.title}
          style={[styles.featureRow, i < FEATURES.length - 1 && styles.divider]}
        >
          <View style={styles.infoIcon}>
            <FontAwesome5 name={f.icon} size={13} color={COLORS.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemTitle}>{f.title}</Text>
            <Text style={styles.itemDesc}>{f.desc}</Text>
          </View>
        </View>
      ))}
    </View>

    <Text style={styles.footer}>© 2026 손호석 · 강남대학교</Text>
  </ScrollView>
);

const styles = StyleSheet.create({
  // ---- 공통 ----
  divider: { borderBottomWidth: 1, borderBottomColor: COLORS.bg },
  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 4,
  },
  pageHeaderIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    gap: 12,
  },
  infoIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  infoLabel: { width: 48, fontSize: 13, color: COLORS.sub },
  infoValue: { flex: 1, fontSize: 14, color: COLORS.text, fontWeight: "600" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: { fontSize: 12, color: COLORS.primaryDark, fontWeight: "600" },

  // ---- 프로필 ----
  banner: {
    height: 130,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  avatarWrap: { alignItems: "center", marginTop: -70 },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: "#fff",
    backgroundColor: "#fff",
  },
  avatarEmpty: {
    backgroundColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  profileName: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
    marginTop: 12,
  },
  profileRole: {
    fontSize: 13,
    color: COLORS.sub,
    textAlign: "center",
    marginTop: 2,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    marginTop: 10,
  },
  badgeOn: { backgroundColor: COLORS.successSoft },
  badgeOff: { backgroundColor: COLORS.border },
  dot: { width: 7, height: 7, borderRadius: 4 },
  badgeText: { fontSize: 12, fontWeight: "600" },

  // ---- 실습 결과물 ----
  resultMedia: {
    width: "100%",
    height: 420, // 세로 폰 화면 녹화·캡처 기준
    borderRadius: RADIUS.md,
    backgroundColor: "#000",
  },
  resultEmpty: {
    backgroundColor: COLORS.bg,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    height: 200,
  },
  resultEmptyText: { fontSize: 13, color: COLORS.muted },

  // ---- 목록 ----
  weekBadge: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  weekNum: {
    fontSize: 17,
    fontWeight: "bold",
    color: COLORS.primary,
    lineHeight: 19,
  },
  weekUnit: { fontSize: 9, fontWeight: "600", color: COLORS.primary },
  heroWeek: {
    fontSize: 12,
    fontWeight: "700",
    color: "rgba(255,255,255,0.8)",
    letterSpacing: 1,
    marginBottom: 2,
  },
  practiceRow: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  commitText: { fontSize: 11, color: COLORS.muted, marginTop: 10 },
  listItem: { flexDirection: "row", alignItems: "center", gap: 14 },
  itemTitle: { fontSize: 15, fontWeight: "bold", color: COLORS.text },
  itemDesc: { fontSize: 12, color: COLORS.sub, marginTop: 2 },

  // ---- 파란 소개 카드 (소개 / 프로젝트 상세) ----
  hero: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    ...SHADOW,
  },
  heroIcon: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  heroTitle: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  heroSub: {
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
    marginTop: 4,
    textAlign: "center",
  },
  heroTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 6,
    marginTop: 14,
  },
  heroTag: {
    fontSize: 11,
    color: "#fff",
    fontWeight: "600",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    overflow: "hidden",
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },
  featureLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
  },
  featureText: { flex: 1, fontSize: 14, color: COLORS.text },
  footer: {
    textAlign: "center",
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 4,
  },

  // ---- 블로그 ----
  loading: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.card,
  },
});
