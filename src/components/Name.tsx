import { StyleSheet } from "react-native-unistyles";
import { Text } from "../ui/Text";
import data from "../../data/brad.json";

export function Name() {
  return <Text style={styles.text}>{data.name}</Text>;
}

const styles = StyleSheet.create((theme) => ({
  text: {
    fontSize: 36,
    fontWeight: "bold",
  },
}));
