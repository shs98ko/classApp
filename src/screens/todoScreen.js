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
import { useAuth } from "../contexts/AuthContext";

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

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* 약속 시간 */}
      <Text style={styles.sectionLabel}>약속 시간(선택)</Text>
      <View style={styles.row}>
        <TextInput
          value={dateStr}
          onChangeText={setDateStr}
          placeholder="YYYY-MM-DD"
          autoCorrect={false}
          autoCapitalize="none"
          style={[styles.input, { flex: 1 }]}
        />
        <TextInput
          value={timeStr}
          onChangeText={setTimeStr}
          placeholder="HH:mm"
          autoCorrect={false}
          autoCapitalize="none"
          style={[styles.input, { width: 100 }]}
        />
      </View>
      <Text style={styles.hint}>비우면 현재 시간으로 저장됩니다.</Text>

      {/* 할 일 입력 */}
      <View style={[styles.row, { marginTop: 12 }]}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="할 일 입력"
          style={[styles.input, { flex: 1 }]}
          onSubmitEditing={addTodo}
          returnKeyType="done"
        />
        <Pressable style={styles.addButton} onPress={addTodo}>
          <Text style={styles.addText}>추가</Text>
        </Pressable>
      </View>

      {/* 목록 */}
      <FlatList
        style={{ marginTop: 16 }}
        data={todos}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={styles.empty}>아직 등록된 할 일이 없습니다.</Text>
        }
        renderItem={({ item }) => (
          <View
            style={[styles.item, { backgroundColor: item.done ? "#e7f6e7" : "#fff" }]}
          >
            <Pressable
              onPress={() => toggleTodo(item)}
              style={[
                styles.checkbox,
                {
                  borderColor: item.done ? "#2e7d32" : "#aaa",
                  backgroundColor: item.done ? "#2e7d32" : "transparent",
                },
              ]}
            >
              {item.done && <Text style={styles.check}>✓</Text>}
            </Pressable>

            <Pressable style={styles.textBox} onPress={() => toggleTodo(item)}>
              <Text
                style={[
                  styles.todoText,
                  item.done && { textDecorationLine: "line-through" },
                ]}
              >
                {item.text}
              </Text>
              <Text style={styles.meta}>
                일시: {fmt(item.createdAt)}
                {item.completedAt ? ` · 완료 ${fmt(item.completedAt)}` : ""}
              </Text>
            </Pressable>

            {/* 완료된 항목만 삭제 버튼 */}
            {item.done && (
              <Pressable
                onPress={() => deleteTodo(item.id)}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteText}>🗑</Text>
              </Pressable>
            )}
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F1F5F9" },
  sectionLabel: { fontWeight: "600", marginBottom: 6 },
  row: { flexDirection: "row", gap: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#d7dce2",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 42,
    backgroundColor: "#fff",
  },
  hint: { color: "#888", marginTop: 4 },
  addButton: {
    backgroundColor: "#1677ff",
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  addText: { color: "#fff", fontWeight: "bold" },
  empty: { color: "#777", marginVertical: 16 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    marginVertical: 4,
    padding: 10,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  check: { color: "white", fontWeight: "bold" },
  textBox: { flex: 1, marginLeft: 10 },
  todoText: { fontSize: 17 },
  meta: { color: "#888", fontSize: 12, marginTop: 2 },
  deleteButton: {
    backgroundColor: "#ff6666",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  deleteText: { color: "#fff", fontWeight: "bold" },
});
