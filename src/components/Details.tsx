import { ScrollView, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Text } from "../ui/Text";
import { categories } from "./Experiences";
import type { Experience } from "./Experiences";

interface DetailsProps {
    experience: Experience | null;
}

export function Details({ experience }: DetailsProps) {
    const { theme } = useUnistyles();
    
    if (!experience) {
        return (
            <View style={styles.container}>
                <Text style={styles.placeholder}>Select an experience to view details</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{experience.company}</Text>
            <Text style={styles.subtitle}>{experience.position}</Text>
            <ScrollView>
                <View style={styles.section}>
                    <Text style={styles.label}>Category:</Text>
                    <Text>{categories[experience.category as keyof typeof categories]?.label || experience.category}</Text>
                </View>
                
                <View style={styles.section}>
                    <Text style={styles.label}>Duration:</Text>
                    <Text>{experience.start_date} - {experience.end_date || 'Present'}</Text>
                </View>
                
                {experience.acquired && (
                    <View style={styles.section}>
                        <Text style={styles.label}>Acquired By:</Text>
                        <Text>{experience.acquired}</Text>
                    </View>
                )}
                
                {experience.summary && (
                    <View style={styles.section}>
                        <Text style={styles.label}>Summary:</Text>
                        <Text style={styles.content}>{experience.summary}</Text>
                    </View>
                )}
                
                {experience.description && (
                    <View style={styles.section}>
                        <Text style={styles.label}>Description:</Text>
                        <Text style={styles.content}>{experience.description}</Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        width: '100%',
        padding: 20,
    },
    placeholder: {
        textAlign: 'center',
        color: theme.colors.secondary,
        marginTop: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 18,
        color: theme.colors.primary,
        marginBottom: 20,
    },
    section: {
        marginBottom: 15,
    },
    label: {
        fontWeight: 'bold',
        marginBottom: 3,
    },
    content: {
        lineHeight: 20,
    },
}));
