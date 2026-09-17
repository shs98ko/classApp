import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.row1}>
        <Text style={styles.text}>{"3주:\n 크로스 플랫폼 실습 과제"}</Text>
      </View>
      <View style={styles.row2}>
        <View style={styles.row2Left}>
          <View style={styles.row2Left1}></View>
          <View style={styles.row2Left2}></View>
          <View style={styles.row2Left3}></View>
        </View>
        <View style={styles.row2Right}>
          <View style={styles.row2RightFirst}>
            <View style={styles.row2RightFirst1}>
              <Text style={styles.schoolText}>강남대학교</Text>
            </View>
            <View style={styles.row2RightFirst2}>
              <Text style={styles.infoText}>학과: ICT융합공학부</Text>
              <Text style={styles.infoText}>학번: 202204064</Text>
              <Text style={styles.infoText}>이름: 손호석</Text>
            </View>
          </View>
          <View style={styles.row2RightSecond}>
            <View style={styles.row2RightSecond1}>
              <Text style={styles.subjectText}>과목: 크로스 플랫폼</Text>
            </View>
            <View style={styles.row2RightSecond2}>
              <View style={styles.row2RightSecond21}></View>
              <View style={styles.row2RightSecond22}></View>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.row3}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 35,
    margin: 10,
    textAlign: "center",
  },
  schoolText: {
    color: "white",
    fontSize: 30,
    fontWeight: 700,
  },
  infoText: {
    color: "white",
    fontSize: 30,
    fontWeight: 300,
  },
  subjectText: {
    color: "red",
    fontSize: 20,
    fontWeight: 500,
  },
  row1: {
    flex: 1,
    justifyContent: "center",
  },
  row2: {
    borderColor: "black",
    borderWidth: 1,
    flex: 1.5,
    flexDirection: "row",
  },
  row3: {
    flex: 1,
  },

  row2Left: {
    borderColor: "black",
    borderWidth: 1,
    flex: 1,
  },

  row2Left1: {
    borderColor: "black",
    borderWidth: 4,
    flex: 1,
    backgroundColor: "orange",
  },
  row2Left2: {
    borderColor: "black",
    borderWidth: 7,
    borderColor: "black",
    flex: 1,
  },
  row2Left3: {
    borderColor: "black",
    borderWidth: 3,
    flex: 1,
    backgroundColor: "navy",
  },

  row2Right: {
    borderColor: "black",
    borderWidth: 1,
    flex: 3,
  },
  row2RightFirst: {
    justifyContent: "center",
    alignItems: "center",
    borderColor: "black",
    borderWidth: 4,
    flex: 2,
    backgroundColor: "red",
  },
  row2RightFirst1: {
    justifyContent: "center",
    marginBottom: 15,
  },
  row2RightFirst2: {
    justifyContent: "center",
  },

  row2RightSecond: {
    borderColor: "black",
    borderWidth: 3,
    flex: 1,

    flexDirection: "row",
  },
  row2RightSecond1: {
    borderColor: "black",
    borderWidth: 4,
    flex: 7,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  row2RightSecond2: {
    borderColor: "black",
    borderWidth: 1,
    flex: 1,
  },
  row2RightSecond21: {
    borderColor: "black",
    borderWidth: 6,
    flex: 1,
  },
  row2RightSecond22: {
    borderColor: "black",
    borderWidth: 6,
    flex: 1,
    backgroundColor: "yellow",
  },
});
