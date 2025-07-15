import React from 'react';
import { View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Database, Server, Code, Rocket } from 'lucide-react';
import type { Experience } from './Experiences';

interface ArchitectedColumnProps {
  experience: Experience;
  isSelected?: boolean;
}

export function ArchitectedColumn({ experience, isSelected = false }: ArchitectedColumnProps) {
  const { theme } = useUnistyles();
  const { data, app, devops, gotomarket } = experience;

  // Helper functions for icon styling based on value
  const getIconColor = (value: number | undefined) => {
    if (!value || value <= 0) return 'transparent';
    
    // Use the new theme colors for different levels
    return value === 2 ? theme.colors.arch2 : theme.colors.arch1;
  };
  
  // Get icon size based on value - larger for higher values
  const getIconSize = (value: number | undefined) => {
    if (!value) return 16;
    return value === 2 ? 18 : 16;
  };
  
  // Get wrapper style based on value
  const getWrapperStyle = (value: number | undefined) => {
    if (!value || value <= 0) return {};
    
    // Add a border for level 2
    if (value === 2) {
      return {
        borderWidth: 1,
        borderColor: '#ffffff', // White border for level 2
      };
    }
    
    return {};
  };
  
  // Get icon foreground color based on value
  const getIconForegroundColor = (value: number | undefined) => {
    if (!value || value <= 0) return theme.colors.primary;
    
    // Use white for level 2, primary color for level 1
    if (value === 2) {
      return '#ffffff'; // White for level 2
    }
    
    // For level 1 or when selected
    return isSelected ? theme.colors.background : theme.colors.primary;
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconsContainer}>
        {/* Data icon */}
        {(data && data > 0) ? (
          <View style={[
            styles.iconWrapper, 
            { backgroundColor: getIconColor(data) },
            getWrapperStyle(data)
          ]}>
            <Database 
              size={getIconSize(data)} 
              color={getIconForegroundColor(data)} 
            />
          </View>
        ) : (
          <View style={styles.emptyIconSpace} />
        )}
        
        {/* App icon */}
        {(app && app > 0) ? (
          <View style={[
            styles.iconWrapper, 
            { backgroundColor: getIconColor(app) },
            getWrapperStyle(app)
          ]}>
            <Code 
              size={getIconSize(app)} 
              color={getIconForegroundColor(app)} 
            />
          </View>
        ) : (
          <View style={styles.emptyIconSpace} />
        )}
        
        {/* DevOps icon */}
        {(devops && devops > 0) ? (
          <View style={[
            styles.iconWrapper, 
            { backgroundColor: getIconColor(devops) },
            getWrapperStyle(devops)
          ]}>
            <Server 
              size={getIconSize(devops)} 
              color={getIconForegroundColor(devops)} 
            />
          </View>
        ) : (
          <View style={styles.emptyIconSpace} />
        )}
        
        {/* Go-to-market icon */}
        {(gotomarket && gotomarket > 0) ? (
          <View style={[
            styles.iconWrapper, 
            { backgroundColor: getIconColor(gotomarket) },
            getWrapperStyle(gotomarket)
          ]}>
            <Rocket 
              size={getIconSize(gotomarket)} 
              color={getIconForegroundColor(gotomarket)} 
            />
          </View>
        ) : (
          <View style={styles.emptyIconSpace} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  iconWrapper: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 2,
  },
  emptyIconSpace: {
    width: 24,
    height: 24,
    marginHorizontal: 2,
  }
}));
