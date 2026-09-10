import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={{ alignItems: "start" }}>
        <Text style={styles.text}>전공: ICT융합공학부</Text>
        <Text style={styles.text}>학번: 202204064</Text>
        <Text style={styles.text}>이름: 손호석</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 40,
    margin: 10,
    fontWeight: 800,
  },
});
