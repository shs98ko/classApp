import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import {
  db,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  doc,
} from "../firebaseConfig";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useAuth } from "../contexts/AuthContext";
import { COLORS, RADIUS, SHADOW, common } from "../theme";

/******** utils ********/
const pad = (n) => String(n).padStart(2, "0");

const fmt = (ts) => {
  if (!ts) return "";
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
};

// 둘 다 비면 null, 형식 오류면 문자열 코드, 정상이면 ms timestamp
function parseDateTimeOrNull(dateStr, timeStr) {
  const d = (dateStr || "").trim();
  const t = (timeStr || "").trim();
  if (!d && !t) return null;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !/^\d{2}:\d{2}$/.test(t)) {
    return "INVALID_FORMAT";
  }
  const [Y, M, D] = d.split("-").map((x) => parseInt(x, 10));
  const [h, m] = t.split(":").map((x) => parseInt(x, 10));
  const jsDate = new Date(Y, M - 1, D, h, m, 0, 0);
  // 2월 31일 같은 값이 다음 달로 넘어가는 것 방지
  if (
    isNaN(jsDate.getTime()) ||
    jsDate.getMonth() !== M - 1 ||
    jsDate.getDate() !== D
  ) {
    return "INVALID_DATE";
  }
  return jsDate.getTime();
}

export default function TodoScreen() {
  const { user } = useAuth();

  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const now = new Date();
  const [dateStr, setDateStr] = useState(
    `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
  );
  const [timeStr, setTimeStr] = useState(
    `${pad(now.getHours())}:${pad(now.getMinutes())}`
  );

  /********** 실시간(onSnapshot) **********/
  useEffect(() => {
    if (!user) {
      setTodos([]);
      return;
    }

    const q = query(collection(db, "todos"), where("uid", "==", user.uid));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => b.createdAt - a.createdAt); // 최신이 위로
        setTodos(list);
      },
      (err) => {
        console.error(err);
        Alert.alert("불러오기 오류", err.message);
      }
    );

    return unsubscribe;
  }, [user]);

  /********** CRUD **********/
  const addTodo = async () => {
    if (!text.trim()) return;
    if (!user) {
      Alert.alert("알림", "먼저 로그인해 주세요.");
      return;
    }

    const parsed = parseDateTimeOrNull(dateStr, timeStr);
    if (parsed === "INVALID_FORMAT") {
      Alert.alert(
        "형식 오류",
        "날짜는 YYYY-MM-DD, 시간은 HH:mm 형식으로 입력하세요."
      );
      return;
    }
    if (parsed === "INVALID_DATE") {
      Alert.alert("날짜 오류", "존재하지 않는 날짜/시간입니다.");
      return;
    }

    try {
      await addDoc(collection(db, "todos"), {
        uid: user.uid,
        text: text.trim(),
        done: false,
        createdAt: parsed ?? Date.now(),
        completedAt: null,
      });
      setText("");
    } catch (e) {
      console.error(e);
      Alert.alert("저장 오류", "할 일을 저장하는 중 오류가 발생했습니다.");
    }
  };

  const toggleTodo = async (item) => {
    const newDone = !item.done;
    try {
      await updateDoc(doc(db, "todos", item.id), {
        done: newDone,
        completedAt: newDone ? Date.now() : null,
      });
    } catch (e) {
      console.error(e);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await deleteDoc(doc(db, "todos", id));
    } catch (e) {
      console.error(e);
    }
  };

  const doneCount = todos.filter((t) => t.done).length;
  const progress = todos.length ? doneCount / todos.length : 0;

  return (
    <KeyboardAvoidingView
      style={common.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 20, paddingBottom: 32, gap: 10 }}
        ListHeaderComponent={
          <View style={{ gap: 16, marginBottom: 6 }}>
            {/* 진행률 카드 */}
            <View style={styles.summary}>
              <View style={{ flex: 1 }}>
                <Text style={styles.summaryTitle}>오늘의 할 일</Text>
                <Text style={styles.summarySub}>
                  {todos.length}개 중 {doneCount}개 완료
                </Text>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                </View>
              </View>
              <Text style={styles.percent}>{Math.round(progress * 100)}%</Text>
            </View>

            {/* 입력 카드 */}
            <View style={[common.card, { gap: 10 }]}>
              <Text style={styles.label}>
                <FontAwesome5 name="clock" size={12} color={COLORS.sub} />  약속 시간 (선택)
              </Text>
              <View style={styles.row}>
                <TextInput
                  value={dateStr}
                  onChangeText={setDateStr}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor={COLORS.muted}
                  autoCorrect={false}
                  autoCapitalize="none"
                  style={[styles.input, { flex: 1 }]}
                />
                <TextInput
                  value={timeStr}
                  onChangeText={setTimeStr}
                  placeholder="HH:mm"
                  placeholderTextColor={COLORS.muted}
                  autoCorrect={false}
                  autoCapitalize="none"
                  style={[styles.input, { width: 96 }]}
                />
              </View>

              <View style={styles.row}>
                <TextInput
                  value={text}
                  onChangeText={setText}
                  placeholder="할 일을 입력하세요"
                  placeholderTextColor={COLORS.muted}
                  style={[styles.input, { flex: 1 }]}
                  onSubmitEditing={addTodo}
                  returnKeyType="done"
                />
                <Pressable
                  style={({ pressed }) => [styles.addButton, pressed && common.pressed]}
                  onPress={addTodo}
                >
                  <FontAwesome5 name="plus" size={16} color="#fff" />
                </Pressable>
              </View>
              <Text style={styles.hint}>시간을 비우면 현재 시간으로 저장돼요</Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <FontAwesome5 name="clipboard-list" size={38} color={COLORS.muted} />
            <Text style={styles.empty}>아직 등록된 할 일이 없어요</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.item, item.done && styles.itemDone]}>
            <Pressable
              onPress={() => toggleTodo(item)}
              hitSlop={8}
              style={[styles.checkbox, item.done && styles.checkboxOn]}
            >
              {item.done && <FontAwesome5 name="check" size={11} color="#fff" />}
            </Pressable>

            <Pressable style={{ flex: 1 }} onPress={() => toggleTodo(item)}>
              <Text style={[styles.todoText, item.done && styles.todoTextDone]}>
                {item.text}
              </Text>
              <Text style={styles.meta}>
                {fmt(item.createdAt)}
                {item.completedAt ? `  ·  완료 ${fmt(item.completedAt)}` : ""}
              </Text>
            </Pressable>

            {/* 완료된 항목만 삭제 버튼 */}
            {item.done && (
              <Pressable onPress={() => deleteTodo(item.id)} style={styles.deleteButton} hitSlop={8}>
                <FontAwesome5 name="trash-alt" size={13} color={COLORS.danger} />
              </Pressable>
            )}
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 20,
    gap: 16,
    ...SHADOW,
  },
  summaryTitle: { fontSize: 18, fontWeight: "bold", color: "#fff" },
  summarySub: { fontSize: 12, color: "rgba(255,255,255,0.85)", marginTop: 2 },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.25)",
    marginTop: 12,
    overflow: "hidden",
  },
  progressFill: { height: 6, borderRadius: 3, backgroundColor: "#fff" },
  percent: { fontSize: 26, fontWeight: "bold", color: "#fff" },

  label: { fontSize: 13, fontWeight: "600", color: COLORS.sub },
  row: { flexDirection: "row", gap: 8 },
  input: {
    height: 46,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 14,
    fontSize: 15,
    color: COLORS.text,
  },
  addButton: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  hint: { fontSize: 11, color: COLORS.muted },

  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: 14,
    ...SHADOW,
  },
  itemDone: { backgroundColor: "#F8FAFC", elevation: 0, shadowOpacity: 0 },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxOn: { backgroundColor: COLORS.success, borderColor: COLORS.success },
  todoText: { fontSize: 15, color: COLORS.text, fontWeight: "500" },
  todoTextDone: { color: COLORS.muted, textDecorationLine: "line-through" },
  meta: { fontSize: 11, color: COLORS.muted, marginTop: 3 },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.dangerSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyBox: { alignItems: "center", gap: 10, paddingVertical: 36 },
  empty: { color: COLORS.sub },
});
