import { StyleSheet, UnistylesRuntime } from 'react-native-unistyles';

const system = UnistylesRuntime.colorScheme === 'dark' ? 'dark' : 'light';

const light = {
  colors: {
    primary: '#222',
    secondary: '#666',
    background: '#eee',
    arch0: '#a8d1ff',  // Light blue
    arch1: '#b8e0ff',  // Very light blue (lighter than arch0)
    arch2: '#0055cc',  // Deep blue
    arch1_foreground: '#222',  // Foreground color for arch1
    arch2_foreground: '#eee',  // Foreground color for arch2
  },
  // functions, external imports, etc.
  gap: (v: number) => v * 8,
};

const dark = {
  colors: {
    primary: '#eee',
    secondary: '#777',
    background: '#222',
    arch0: '#2c4c6e',  // Dark blue
    arch1: '#3a5980',  // Medium blue for dark mode (lighter)
    arch2: '#70b5ff',  // Bright blue for dark mode
    arch1_foreground: '#eee',  // Foreground color for arch1
    arch2_foreground: '#222',  // Foreground color for arch2
  },
  gap: (v: number) => v * 8,
};

export const appThemes = {
  light,
  dark,
};

export const breakPointsConfig = {
  mobile: 0,
  tablet: 768,
  desktop: 992,
};

type AppThemes = typeof appThemes;

declare module 'react-native-unistyles' {
  export interface UnistylesBreakpoints {
    mobile: number;
    tablet: number;
    desktop: number;
  }
  export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
  settings: {
    initialTheme: system,
  },
  themes: appThemes,
  breakpoints: breakPointsConfig,
});
