import { StyleSheet, UnistylesRuntime } from 'react-native-unistyles';

const system = UnistylesRuntime.colorScheme === 'dark' ? 'dark' : 'light';

const light = {
  colors: {
    primary: '#222',
    secondary: '#666',
    background: '#eee',
  },
  // functions, external imports, etc.
  gap: (v: number) => v * 8,
};

const dark = {
  colors: {
    primary: '#eee',
    secondary: '#777',
    background: '#222',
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
