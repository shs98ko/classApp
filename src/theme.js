/********************************************************************************
              theme.js — 앱 전체 공통 테마 (색 · 둥글기 · 그림자)
              여기 값만 바꾸면 모든 화면의 분위기가 같이 바뀜
******************************************************************************* */
import { StyleSheet } from "react-native";

export const COLORS = {
  primary: "#2563EB", // 메인 파랑
  primaryDark: "#1D4ED8",
  primarySoft: "#EFF6FF", // 연한 파랑 (아이콘 배경, 칩)
  bg: "#F1F5F9", // 화면 배경
  card: "#FFFFFF",
  text: "#0F172A", // 본문 글자
  sub: "#64748B", // 보조 글자
  muted: "#94A3B8", // 흐린 글자 / 비활성
  border: "#E2E8F0",
  success: "#16A34A",
  successSoft: "#DCFCE7",
  danger: "#EF4444",
  dangerSoft: "#FEE2E2",
};

export const RADIUS = { sm: 10, md: 14, lg: 18, pill: 999 };

export const SHADOW = {
  shadowColor: "#0F172A",
  shadowOpacity: 0.06,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
};

// 여러 화면에서 같이 쓰는 스타일
export const common = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 20, gap: 16, paddingBottom: 32 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: 16,
    ...SHADOW,
  },
  pageTitle: { fontSize: 22, fontWeight: "bold", color: COLORS.text },
  pageSub: { fontSize: 13, color: COLORS.sub, marginTop: 4 },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 10,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
    fontSize: 15,
    backgroundColor: COLORS.card,
    color: COLORS.text,
  },
  button: {
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 18,
  },
  buttonText: { color: "#fff", fontSize: 15, fontWeight: "bold" },
  pressed: { opacity: 0.75 },
});
