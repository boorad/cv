import { SafeAreaView, StatusBar, Text, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { ThemeChooser } from "../components/ThemeChooser";

export function App() {
  const { rt } = useUnistyles();

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={rt.themeName === "light" ? "dark-content" : "light-content"}
      />
      <View style={styles.header}>
        <ThemeChooser />
      </View>
      <View style={styles.content}>
        <Text style={styles.text}>hello react-native-web</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  safeAreaView: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    alignItems: "flex-end",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  themeButton: {
    padding: 8,
    borderRadius: 20,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: theme.colors.primary,
    fontSize: 24,
    fontWeight: "bold",
  },
}));
