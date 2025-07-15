import { StatusBar, Text, View, Dimensions, useWindowDimensions } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { ThemeChooser } from "../components/ThemeChooser";
import { Name } from "../components/Name";
import { Experiences } from "../components/Experiences";
import type { Experience } from "../components/Experiences";
import { Details } from "../components/Details";
import { useState, useMemo } from "react";

export function App() {
  const { rt } = useUnistyles();
  const { width } = useWindowDimensions();
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  
  // Determine if we're on a mobile device (width less than 768px)
  const isMobile = width < 768;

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
        <View style={[styles.experiencesContainer, { flexDirection: isMobile ? 'column' : 'row' }]}>
          <View style={[styles.experiences, isMobile && { width: '100%', height: '50%' }]}>
            <Experiences onSelectExperience={setSelectedExperience} />
          </View>
          <View style={[styles.experienceSide, isMobile && { width: '100%', height: '50%' }]}>
            <Details experience={selectedExperience} />
          </View>
        </View>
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
  experiencesContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    minHeight: '100%',
  },
  experiences: {
    width: '50%',
  },
  experienceSide: {
    width: '50%',
  },
}));
