import { useState, useRef, useEffect, useMemo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Feather } from "@expo/vector-icons";

const BUTTONS = [
  [
    { label: "AC", type: "utility" },
    { label: "⌫", type: "utility", icon: "delete" },
    { label: "÷", type: "operator" },
  ],
  [
    { label: "7", type: "number" },
    { label: "8", type: "number" },
    { label: "9", type: "number" },
    { label: "×", type: "operator" },
  ],
  [
    { label: "4", type: "number" },
    { label: "5", type: "number" },
    { label: "6", type: "number" },
    { label: "-", type: "operator" },
  ],
  [
    { label: "1", type: "number" },
    { label: "2", type: "number" },
    { label: "3", type: "number" },
    { label: "+", type: "operator" },
  ],
  [
    { label: "0", type: "number", wide: true },
    { label: ".", type: "number" },
    { label: "=", type: "operator" },
  ],
];

export default function App() {
  // 1. useState: 화면에 보이는 텍스트 (초기값 "0")
  const [display, setDisplay] = useState("0");

  // 2. useRef: 결과창 ScrollView에 직접 접근
  const scrollRef = useRef(null);

  // 3. useEffect: 텍스트가 바뀔 때마다 결과창 맨 아래로 스크롤
  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [display]);

  // 4. useMemo: 바뀌지 않는 버튼 영역을 처음 한 번만 생성
  const buttonPad = useMemo(
    () =>
      BUTTONS.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((btn) => (
            <TouchableOpacity
              key={btn.label}
              onPress={() => setDisplay((prev) => prev + btn.label)}
              style={[
                styles.button,
                styles[`${btn.type}Button`],
                btn.wide && styles.zeroButton,
              ]}
            >
              {btn.icon ? (
                <Feather name={btn.icon} size={26} color="white" />
              ) : (
                <Text style={styles.buttonText}>{btn.label}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      )),
    [],
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.display}>
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.displayScroll}
        >
          <Text style={styles.displayText}>{display}</Text>
        </ScrollView>
      </View>

      <View style={styles.pad}>{buttonPad}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    paddingBottom: 40,
  },
  display: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  displayScroll: {
    flexGrow: 1,
    justifyContent: "flex-end",
  },
  displayText: {
    color: "white",
    fontSize: 84,
    textAlign: "right",
  },
  pad: {
    paddingHorizontal: 12,
  },
  row: {
    flexDirection: "row",
    marginBottom: 12,
  },
  button: {
    flex: 1,
    height: 64,
    marginHorizontal: 6,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  zeroButton: {
    flex: 1.8,
    alignItems: "flex-start",
    paddingLeft: 32,
  },
  numberButton: {
    backgroundColor: "#2f2f2f",
  },
  operatorButton: {
    backgroundColor: "#F5A623",
  },
  utilityButton: {
    backgroundColor: "#555",
  },
  buttonText: {
    color: "white",
    fontSize: 30,
    fontWeight: "500",
  },
});
