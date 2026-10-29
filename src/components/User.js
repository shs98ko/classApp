// src/components/User.js
import { useContext } from "react";
import { Text, Button, View } from "react-native";
import UserContext from "../contexts/UserContext";

const User = () => {
  const { name, setName } = useContext(UserContext);
  return (
    <View>
      <Text>Name: {name}</Text>
      <Button title="이름 변경" onPress={() => setName("정종수")} />
    </View>
  );
};

export default User;
