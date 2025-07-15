import { StatusBar, Text, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { ThemeChooser } from "../components/ThemeChooser";
import { Name } from "../components/Name";
import { Experiences } from "../components/Experiences";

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
        <Name />
        <Experiences />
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
}));
