import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Experiences } from "./Experiences";
import { Details } from "./Details";
import type { Experience } from "./Experiences";
import { useState } from "react";

interface ExperiencesContainerProps {
  isMobile: boolean;
}

export function ExperiencesContainer({ isMobile }: ExperiencesContainerProps) {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const { theme } = useUnistyles();

  return (
    <View style={[styles.container, { flexDirection: isMobile ? 'column' : 'row', backgroundColor: theme.colors.background }]}>
      <View style={[styles.experiences, isMobile && { width: '100%', height: '50%', backgroundColor: theme.colors.background }]}>
        <Experiences onSelectExperience={setSelectedExperience} />
      </View>
      <View style={[styles.experienceSide, isMobile && { width: '100%', height: '50%', backgroundColor: theme.colors.background }]}>
        <Details experience={selectedExperience} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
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
