import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import {
  db,
  collection,
  addDoc,
  onSnapshot,
  query,
  serverTimestamp,
} from "../firebaseConfig";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useAuth } from "../contexts/AuthContext";
import { COLORS, RADIUS, SHADOW } from "../theme";

// 반 전체가 같이 쓰는 컬렉션 이름 (교수님 앱과 같아야 서로 메시지가 보임)
const CHAT_COLLECTION = "messages";

// createdAt이 숫자(Date.now())든 Firestore Timestamp든 ms로 변환
const toMillis = (v) =>
  typeof v === "number" ? v : v?.toMillis ? v.toMillis() : 0;

// 오후 1:05 형태
const timeText = (v) => {
  const ms = toMillis(v);
  if (!ms) return "";
  const d = new Date(ms);
  const h = d.getHours();
  return `${h < 12 ? "오전" : "오후"} ${h % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")}`;
};

export default function ChatScreen() {
  const { user } = useAuth();
  const headerHeight = useHeaderHeight();
  const listRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  /********** 실시간 메시지 수신 **********/
  useEffect(() => {
    // uid 필터 없이 전체를 읽음 → 모든 학생의 메시지가 보임
    const q = query(collection(db, CHAT_COLLECTION));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          // 서버 시간이 아직 안 정해진 내 메시지는 예상 시간으로 표시
          ...d.data({ serverTimestamps: "estimate" }),
        }));
        // 오래된 메시지가 위, 최신이 아래
        list.sort((a, b) => toMillis(a.createdAt) - toMillis(b.createdAt));
        setMessages(list);
      },
      (err) => {
        console.error(err);
        Alert.alert("불러오기 오류", err.message);
      },
    );
    return unsubscribe;
  }, []);

  /********** 메시지 전송 **********/
  const sendMessage = async () => {
    const msg = text.trim();
    if (!msg || !user) return;

    setText(""); // 입력창 먼저 비우기
    try {
      await addDoc(collection(db, CHAT_COLLECTION), {
        text: msg,
        userId: user.uid, // 교수님 앱과 같은 필드 이름
        userName: user.email,
        createdAt: serverTimestamp(), // 서버 시간 (교수님 앱과 같은 타입)
      });
    } catch (e) {
      console.error(e);
      setText(msg); // 실패하면 입력 내용 복구
      Alert.alert("전송 오류", "메시지를 보내지 못했습니다.");
    }
  };

  const renderItem = ({ item }) => {
    // 예전에 email/uid로 보낸 메시지도 같이 처리
    const senderId = item.userId ?? item.uid;
    const senderName = item.userName ?? item.email;
    const isMine = senderId === user?.uid;
    return (
      <View style={[styles.row, isMine ? styles.rowMine : styles.rowOther]}>
        {!isMine && (
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {(senderName ?? "?").charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        <View
          style={{
            maxWidth: "75%",
            alignItems: isMine ? "flex-end" : "flex-start",
          }}
        >
          {!isMine && <Text style={styles.email}>{senderName}</Text>}
          <View style={[styles.bubble, isMine ? styles.mine : styles.other]}>
            <Text style={[styles.text, isMine && { color: "#fff" }]}>
              {item.text}
            </Text>
          </View>
          <Text style={styles.time}>{timeText(item.createdAt)}</Text>
        </View>
      </View>
    );
  };

  const canSend = text.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={headerHeight}
    >
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        // 새 메시지가 오면 맨 아래로 스크롤
        onContentSizeChange={() =>
          listRef.current?.scrollToEnd({ animated: true })
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <FontAwesome5 name="comments" size={40} color={COLORS.muted} />
            <Text style={styles.empty}>첫 메시지를 보내보세요!</Text>
          </View>
        }
      />

      {/* 입력창 */}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="메시지를 입력하세요"
          placeholderTextColor={COLORS.muted}
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
        <Pressable
          style={({ pressed }) => [
            styles.sendButton,
            !canSend && { backgroundColor: COLORS.muted },
            pressed && { opacity: 0.8 },
          ]}
          onPress={sendMessage}
          disabled={!canSend}
        >
          <FontAwesome5 name="paper-plane" size={15} color="#fff" solid />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  list: { padding: 14, paddingBottom: 18, flexGrow: 1 },
  row: { flexDirection: "row", marginVertical: 5, gap: 8 },
  rowMine: { justifyContent: "flex-end" },
  rowOther: { justifyContent: "flex-start" },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
  avatarText: { color: COLORS.primary, fontWeight: "bold" },
  email: { fontSize: 11, color: COLORS.sub, marginBottom: 3, marginLeft: 4 },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: RADIUS.lg,
  },
  mine: { backgroundColor: COLORS.primary, borderBottomRightRadius: 4 },
  other: { backgroundColor: COLORS.card, borderBottomLeftRadius: 4, ...SHADOW },
  text: { fontSize: 15, color: COLORS.text, lineHeight: 21 },
  time: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 3,
    marginHorizontal: 4,
  },
  emptyBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  empty: { color: COLORS.sub },
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 25,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  input: {
    flex: 1,
    height: 44,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 18,
    fontSize: 15,
    color: COLORS.text,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});
