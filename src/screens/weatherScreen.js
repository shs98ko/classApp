import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  RefreshControl,
} from "react-native";
import * as Location from "expo-location";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

const API_KEY = "74e8d9face2d362d2face31bad51ec79";

// 날씨 종류(main) + 낮/밤에 따라 배경색 변경
const THEMES = {
  Clear: ["#3B82F6", "#1E293B"],
  Clouds: ["#64748B", "#334155"],
  Rain: ["#475569", "#1E293B"],
  Drizzle: ["#5B7A99", "#1E293B"],
  Thunderstorm: ["#374151", "#111827"],
  Snow: ["#7DA2C9", "#334155"],
};
const getBg = (main, icon) => {
  const [day, night] = THEMES[main] ?? ["#60A5FA", "#1E293B"];
  return icon?.endsWith("n") ? night : day; // 아이콘 코드 끝이 n이면 밤
};

const pad = (n) => String(n).padStart(2, "0");
const todayText = () => {
  const d = new Date();
  const week = ["일", "월", "화", "수", "목", "금", "토"][d.getDay()];
  return `${d.getMonth() + 1}월 ${d.getDate()}일 (${week}) ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
};

// 작은 정보 카드
const InfoCard = ({ icon, label, value }) => (
  <View style={styles.infoCard}>
    <FontAwesome5 name={icon} size={16} color="#fff" />
    <Text style={styles.infoValue}>{value}</Text>
    <Text style={styles.infoLabel}>{label}</Text>
  </View>
);

export default function WeatherScreen() {
  const [city, setCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [updatedAt, setUpdatedAt] = useState("");

  const loadWeather = useCallback(async () => {
    setErrorMsg(null);
    try {
      // 위치 권한
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("위치 권한이 필요합니다.");
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      const { latitude, longitude } = location.coords;

      // 좌표 → 도시 이름
      const geo = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (geo.length > 0) {
        setCity(
          geo[0].city ||
            geo[0].district ||
            geo[0].region ||
            geo[0].subregion ||
            "현재 위치"
        );
      }

      // OpenWeather 현재 날씨
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric&lang=kr`
      );
      const result = await response.json();

      if (!result.main) {
        setErrorMsg("날씨 정보를 가져올 수 없습니다.");
        return;
      }
      setWeather(result);
      setUpdatedAt(todayText());
    } catch (e) {
      console.log("날씨 오류:", e);
      setErrorMsg("날씨 정보를 불러오지 못했습니다.\nGPS와 인터넷 연결을 확인해 주세요.");
    }
  }, []);

  useEffect(() => {
    loadWeather().finally(() => setLoading(false));
  }, [loadWeather]);

  // 아래로 당겨서 새로고침
  const onRefresh = async () => {
    setRefreshing(true);
    await loadWeather();
    setRefreshing(false);
  };

  // 로딩 화면
  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: "#3B82F6" }]}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>날씨 정보를 불러오는 중…</Text>
      </View>
    );
  }

  // 오류 화면
  if (errorMsg) {
    return (
      <View style={[styles.center, { backgroundColor: "#F1F5F9", padding: 24 }]}>
        <FontAwesome5 name="cloud-showers-heavy" size={48} color="#94A3B8" />
        <Text style={styles.errorText}>{errorMsg}</Text>
        <Pressable
          style={styles.retryButton}
          onPress={() => {
            setLoading(true);
            loadWeather().finally(() => setLoading(false));
          }}
        >
          <FontAwesome5 name="redo" size={13} color="#fff" />
          <Text style={styles.retryText}>다시 시도</Text>
        </Pressable>
      </View>
    );
  }

  const { main, weather: w, wind } = weather;
  const icon = w?.[0]?.icon;
  const bg = getBg(w?.[0]?.main, icon);

  return (
    <ScrollView
      style={{ backgroundColor: bg }}
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />
      }
    >
      {/* 위치 + 날짜 */}
      <View style={styles.cityRow}>
        <FontAwesome5 name="map-marker-alt" size={16} color="#fff" />
        <Text style={styles.city}>{city}</Text>
      </View>
      <Text style={styles.date}>{updatedAt} 기준</Text>

      {/* 메인 날씨 */}
      {icon && (
        <Image
          source={{ uri: `https://openweathermap.org/img/wn/${icon}@4x.png` }}
          style={styles.weatherIcon}
        />
      )}
      <Text style={styles.temp}>{Math.round(main.temp)}°</Text>
      <Text style={styles.desc}>{w?.[0]?.description}</Text>
      <Text style={styles.minMax}>
        최고 {Math.round(main.temp_max)}° · 최저 {Math.round(main.temp_min)}°
      </Text>

      {/* 상세 정보 */}
      <View style={styles.infoGrid}>
        <InfoCard icon="thermometer-half" label="체감" value={`${Math.round(main.feels_like)}°`} />
        <InfoCard icon="tint" label="습도" value={`${main.humidity}%`} />
        <InfoCard icon="wind" label="바람" value={`${wind?.speed ?? 0}m/s`} />
      </View>

      <Text style={styles.hint}>아래로 당기면 새로고침돼요</Text>
    </ScrollView>
  );
}

const glass = "rgba(255,255,255,0.18)";

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 12, fontSize: 15, color: "#fff" },
  errorText: {
    fontSize: 15,
    color: "#475569",
    textAlign: "center",
    marginTop: 16,
    lineHeight: 22,
  },
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 20,
    backgroundColor: "#2563EB",
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 24,
  },
  retryText: { color: "#fff", fontWeight: "bold" },

  container: { alignItems: "center", paddingTop: 36, paddingHorizontal: 20, paddingBottom: 30 },
  cityRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  city: { fontSize: 28, color: "#fff", fontWeight: "bold" },
  date: { fontSize: 13, color: "rgba(255,255,255,0.75)", marginTop: 4 },
  weatherIcon: { width: 170, height: 170, marginVertical: -6 },
  temp: { fontSize: 88, color: "#fff", fontWeight: "200", marginLeft: 20 },
  desc: { fontSize: 20, color: "#fff", fontWeight: "600", marginTop: -4 },
  minMax: { fontSize: 14, color: "rgba(255,255,255,0.8)", marginTop: 6 },

  infoGrid: { flexDirection: "row", gap: 10, marginTop: 32, width: "100%" },
  infoCard: {
    flex: 1,
    alignItems: "center",
    backgroundColor: glass,
    borderRadius: 16,
    paddingVertical: 16,
    gap: 6,
  },
  infoValue: { fontSize: 18, color: "#fff", fontWeight: "bold" },
  infoLabel: { fontSize: 12, color: "rgba(255,255,255,0.8)" },
  hint: { fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 24 },
});
