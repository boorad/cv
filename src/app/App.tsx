import { StatusBar, Text, View, Dimensions, useWindowDimensions, Pressable } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { ThemeChooser } from "../components/ThemeChooser";
import { Name } from "../components/Name";
import { ExperiencesContainer } from "../components/ExperiencesContainer";
import { Summary } from "../components/Summary";
import { useState } from "react";

export function App() {
  const { rt, theme } = useUnistyles();
  const { width } = useWindowDimensions();
  const [activeTab, setActiveTab] = useState<'summary' | 'experiences'>('summary');
  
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
        
        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <Pressable 
            style={[styles.tab, activeTab === 'summary' && styles.activeTab]} 
            onPress={() => setActiveTab('summary')}
          >
            <Text style={[styles.tabText, activeTab === 'summary' && styles.activeTabText]}>Summary</Text>
          </Pressable>
          <Pressable 
            style={[styles.tab, activeTab === 'experiences' && styles.activeTab]} 
            onPress={() => setActiveTab('experiences')}
          >
            <Text style={[styles.tabText, activeTab === 'experiences' && styles.activeTabText]}>Experiences</Text>
          </Pressable>
        </View>
        
        {/* Tab Content */}
        <View style={styles.tabContent}>
          {activeTab === 'summary' ? (
            <Summary />
          ) : (
            <ExperiencesContainer isMobile={isMobile} />
          )}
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
    width: '100%',
  },
  tabsContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    marginVertical: 20,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginHorizontal: 5,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: theme.colors.secondary,
  },
  activeTab: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  tabText: {
    color: theme.colors.primary,
    fontWeight: '500',
  },
  activeTabText: {
    color: theme.colors.secondary,
  },
  tabContent: {
    flex: 1,
    width: '100%',
  },
}));
