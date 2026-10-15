import { useState, useEffect } from "react";
import {
  Image,
  Text,
  View,
  TextInput,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from "react-native";

export default function App() {
  const [num, setNum] = useState("");
  const [name, setName] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  // 모달이 열리면 5초 뒤 자동으로 닫기
  useEffect(() => {
    if (!modalVisible) return;
    const timer = setTimeout(() => setModalVisible(false), 5000);
    return () => clearTimeout(timer); // 먼저 닫히거나 언마운트되면 타이머 정리
  }, [modalVisible]);

  return (
    <View style={styles.container}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Image source={require("./assets/knu-logo.png")} style={styles.image} />
      </View>
      <View style={styles.inner}>
        <View style={styles.row}>
          <Text style={styles.label}>학번: </Text>
          <TextInput
            placeholder="학번"
            style={styles.textInput}
            onChangeText={setNum}
            value={num}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>성명: </Text>
          <TextInput
            placeholder="성명"
            style={styles.textInput}
            onChangeText={setName}
            value={name}
          />
        </View>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.btnText}>확인</Text>
        </TouchableOpacity>
        {/* <View style={styles.btnContainer}></View> */}
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>학번 : {num}</Text>
            <Text style={styles.modalText}>성명 : {name}</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  inner: {
    width: "100%",
    padding: 24,
    flex: 4,
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  label: {
    width: 50,
    fontSize: 16,
    fontWeight: "600",
  },
  textInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: "#000000",
    paddingHorizontal: 10,
  },
  image: {
    width: 150,
    height: 150,
    marginTop: 150,
  },
  btn: {
    marginTop: 100,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#007AFF",
    alignItems: "center",
  },
  btnText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalView: {
    backgroundColor: "orange",
    borderRadius: 12,
    padding: 30,
    minWidth: 250,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#000000",
  },
  modalText: {
    fontSize: 18,
    marginBottom: 8,
  },
});
