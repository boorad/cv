import { Code, Database, Rocket, Server } from 'lucide-react';
import { useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import data from "../../data/brad.json";
import { Text } from "../ui/Text";
import { ArchitectedColumn } from "./ArchitectedColumn";

// Calculate height based on date range
const calculateDateHeight = (startDate: string, endDate: string): number => {
    // Calculate all experience timespans
    const experienceTimespans = data.experiences.map(exp => {
        const start = new Date(exp.start_date).getTime();
        const end = exp.end_date ? new Date(exp.end_date).getTime() : Date.now();
        return end - start;
    });
    
    // Find the shortest timespan (minimum 1 month to avoid division by zero issues)
    const shortestTimespan = Math.max(Math.min(...experienceTimespans), 30 * 24 * 60 * 60 * 1000);
    
    // Calculate this experience's timespan
    const start = new Date(startDate).getTime();
    const end = endDate ? new Date(endDate).getTime() : Date.now();
    const experienceTimespan = end - start;
    
    // Scale: shortest experience = baseHeight, others scale up proportionally
    const baseHeight = 10;
    const maxHeight = 200;
    const scaleFactor = experienceTimespan / shortestTimespan;
    
    // Return height with a minimum of baseHeight and a maximum of maxHeight
    return Math.min(Math.max(baseHeight * scaleFactor, baseHeight), maxHeight);
};

// Define category colors and labels for reuse
export const categories = {
    entrepreneurial: {
        color: "#28a745", // Green
        label: "Entrepreneurial"
    },
    enterprise: {
        color: "#007bff", // Blue
        label: "Enterprise"
    }
};

// Define the type for the category keys
export type CategoryKey = keyof typeof categories;

// Define the Experience interface
export interface Experience {
    company: string;
    position: string;
    category: string; // Changed from CategoryKey to string to match the data
    start_date: string;
    end_date?: string;
    acquired?: string;
    description?: string;
    summary?: string;
    // Additional properties from the data
    data?: number;
    app?: number;
    devops?: number;
    gotomarket?: number;
    other?: number;
}

const lineColor = (category: string) => {
    return category === "entrepreneurial"
        ? categories.entrepreneurial.color
        : categories.enterprise.color;
};

interface ExperiencesProps {
    onSelectExperience: (experience: Experience) => void;
}

export function Experiences({ onSelectExperience }: ExperiencesProps) {
    const { theme, rt } = useUnistyles();
    const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
    
    const handleSelectExperience = (experience: Experience) => {
        setSelectedExperience(experience);
        onSelectExperience(experience);
    };

    return (
        <View style={styles.container}>
            {/* Legend */}
            <View style={styles.legendContainer}>
                {/* Category legend */}
                <View style={styles.legendSection}>
                    {Object.values(categories).map((item) => (
                        <View key={item.label} style={styles.legendItem}>
                            <View style={[styles.legendColor, { backgroundColor: item.color }]} />
                            <Text style={styles.legendText}>{item.label}</Text>
                        </View>
                    ))}
                </View>
                
                {/* Architected legend */}
                <View style={[styles.legendSection, styles.architectedLegend]}>
                    <View style={styles.legendRow}>
                        <View style={styles.legendIconContainer}>
                            <View style={styles.legendIcon}>
                                <Database size={14} color={theme.colors.primary} />
                            </View>
                            <Text style={styles.legendText}>Data</Text>
                        </View>
                        
                        <View style={styles.legendIconContainer}>
                            <View style={styles.legendIcon}>
                                <Code size={14} color={theme.colors.primary} />
                            </View>
                            <Text style={styles.legendText}>App</Text>
                        </View>
                        
                        <View style={styles.legendIconContainer}>
                            <View style={styles.legendIcon}>
                                <Server size={14} color={theme.colors.primary} />
                            </View>
                            <Text style={styles.legendText}>DevOps</Text>
                        </View>
                        
                        <View style={styles.legendIconContainer}>
                            <View style={styles.legendIcon}>
                                <Rocket size={14} color={theme.colors.primary} />
                            </View>
                            <Text style={styles.legendText}>GTM</Text>
                        </View>
                    </View>
                    
                    <View style={styles.levelLegend}>
                        <View style={styles.levelItem}>
                            <View style={[styles.levelIndicator, { backgroundColor: theme.colors.arch1 }]} />
                            <Text style={styles.legendText}>Contributor</Text>
                        </View>
                        <View style={styles.levelItem}>
                            <View style={[styles.levelIndicator, { backgroundColor: theme.colors.arch2, borderWidth: 1, borderColor: theme.colors.primary }]} />
                            <Text style={styles.legendText}>Lead</Text>
                        </View>
                    </View>
                </View>
            </View>
            <View style={styles.listContainer}>
                {/* Header */}
                <View style={styles.headerRow}>
                    <View style={styles.stageColumn}>
                        <Text style={styles.header}>Stage</Text>
                    </View>
                    <View style={styles.companyColumn}>
                        <Text style={styles.header}>Company</Text>
                    </View>
                    <View style={styles.architectedColumn}>
                        <Text style={styles.header}>Architected</Text>
                    </View>
                    <View style={styles.acquiredColumn}>
                        <Text style={styles.header}>Acquired By</Text>
                    </View>
                </View>

                {/* List of experiences */}
                <FlatList
                    data={data.experiences}
                    keyExtractor={(item) => item.company}
                    renderItem={({ item }) => {
                        // No longer tracking hover state
                        const rowHeight = calculateDateHeight(item.start_date, item.end_date);
                        
                        return (
                            <Pressable
                                onPress={() => handleSelectExperience(item)}
                            >
                                <View style={[
                                    styles.row,
                                    { height: rowHeight },
                                    selectedExperience && selectedExperience.company === item.company ? {
                                        borderBottomColor: theme.colors.primary,
                                        backgroundColor: rt.themeName === 'light' ? 
                                            theme.colors.secondary : theme.colors.primary
                                    } : null
                                ]}>
                                    <Pressable style={styles.stageColumn}>
                                        <View style={[
                                            styles.line,
                                            { backgroundColor: lineColor(item.category) }
                                        ]} />
                                    </Pressable>
                                    <View style={styles.companyColumn}>
                                        <Text style={selectedExperience && selectedExperience.company === item.company ? {
                                            color: theme.colors.background
                                        } : null}>{item.company}</Text>
                                    </View>
                                    <View style={styles.architectedColumn}>
                                        <ArchitectedColumn 
                                            experience={item} 
                                            isSelected={!!(selectedExperience && selectedExperience.company === item.company)}
                                        />
                                    </View>
                                    <View style={styles.acquiredColumn}>
                                        <Text style={selectedExperience && selectedExperience.company === item.company ? {
                                            color: theme.colors.background
                                        } : null}>{item.acquired}</Text>
                                    </View>
                                </View>
                            </Pressable>
                        );
                    }}
                    style={styles.flatList}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        width: '100%',
    },
    tooltipText: {
        color: theme.colors.primary,
        fontSize: 12,
    },
    header: {
        fontWeight: 'bold',
    },
    center: {
        textAlign: 'center',
    },
    lineCell: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    line: {
        width: 15,
        height: '100%',
    },
    checkCellContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
    },
    globalTooltip: {
        position: 'absolute',
        backgroundColor: theme.colors.background,
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 4,
        zIndex: 10,
        opacity: 1,
        pointerEvents: 'none', // Ensure tooltip doesn't interfere with mouse events
        // Fixed position for the tooltip
        left: 10, // Position near the first column
        top: -30, // Position at the top of the table
        borderWidth: 1,
        borderColor: theme.colors.primary,
    },
    // Styles for FlatList implementation
    listContainer: {
        flex: 1,
        width: '100%',
        height: '100%', // Fill available height instead of fixed maxHeight
    },
    headerRow: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.secondary,
        borderStyle: 'dashed',
        paddingVertical: 8,
        backgroundColor: theme.colors.background,
        zIndex: 1,
        position: 'relative', // Using 'relative' instead of 'sticky'
    },
    row: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.secondary,
        borderStyle: 'dashed',
    },
    hoveredRow: {
        backgroundColor: theme.colors.secondary,
        borderBottomColor: theme.colors.primary,
    },
    selectedRow: {
        borderBottomColor: theme.colors.primary,
    },
    stageColumn: {
        width: '15%',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    companyColumn: {
        width: '30%',
        justifyContent: 'center',
        paddingHorizontal: 8,
    },
    acquiredColumn: {
        width: '30%',
        justifyContent: 'center',
        paddingHorizontal: 8,
    },
    architectedColumn: {
        width: '25%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    flatList: {
        flex: 1,
    },
    legendContainer: {
        flexDirection: 'row',
        marginBottom: 10,
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        // flexWrap: 'wrap',
        // alignItems: 'flex-start',
    },
    legendSection: {
        flex: 1,
        // minWidth: '50%',
        flexDirection: 'column'
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 20,
    },
    legendColor: {
        width: 15,
        height: 15,
        marginRight: 5,
    },
    legendText: {
        fontSize: 12,
    },
    architectedLegend: {
        flexDirection: 'column',
        alignItems: 'flex-end',
    },
    legendTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    legendRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    legendIconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 12,
    },
    legendIcon: {
        marginRight: 5,
    },
    levelLegend: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    levelItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 12,
    },
    levelIndicator: {
        width: 15,
        height: 15,
        borderRadius: 7.5,
        marginRight: 5,
    },
}));
