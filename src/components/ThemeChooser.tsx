import { useCallback } from "react";
import { StyleSheet, UnistylesRuntime, useUnistyles } from "react-native-unistyles";
import { MoonIcon } from "./MoonIcon";
import { SunIcon } from "./SunIcon";
import { TouchableOpacity } from "react-native";

export function ThemeChooser() {
    const { rt } = useUnistyles();

    const handleThemeChange = useCallback(() => {
        const nextTheme = rt.themeName === 'light' ? 'dark' : 'light';
        UnistylesRuntime.setTheme(nextTheme);
    }, [rt.themeName]);

    const renderThemeIcon = () => {
        if (!rt.themeName) {
            return null;
        }

        return rt.themeName === 'dark' ? <SunIcon /> : <MoonIcon />;
    };

    return (
        <TouchableOpacity accessibilityRole="button" accessibilityLabel={rt.themeName === "light" ? "Use dark theme" : "Use light theme"} onPress={handleThemeChange} style={styles.themeButton}>
            {renderThemeIcon()}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    themeButton: {
        padding: 8,
        borderRadius: 20,
    },
});
