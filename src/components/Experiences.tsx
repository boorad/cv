import { Check } from 'lucide-react';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import data from "../../data/brad.json";
import { Text } from "../ui/Text";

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

const Checkmarks = ({ count }: { count: number }) => {
    if (count === 0) {
        return <View />;
    }
    return (
        <View style={styles.checkCellContainer}>
            {Array.from({ length: count }, (_, i) => (
                <Check key={i} color="green" size={16} />
            ))}
        </View>
    );
};

export function Experiences() {
    const { theme } = useUnistyles();
    const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
    const [hoveredExperience, setHoveredExperience] = useState<any | null>(null);

    const categoryLabels: { [key: string]: string } = {
        entrepreneurial: "Entrepreneurial / Early Stage",
        enterprise: "Enterprise",
    };
    
    return (
        <View style={{ flex: 1, width: '100%'}}>
            {hoveredExperience && (
                <View style={styles.globalTooltip}>
                    <Text style={styles.tooltipText}>
                        {categoryLabels[hoveredExperience.category]}
                    </Text>
                </View>
            )}
            <div style={{ overflowY: 'auto', maxHeight: '90vh', width: '100%' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: theme.colors.background, zIndex: 1 }}>
                <tr style={{ borderBottom: `1px dashed ${theme.colors.secondary}` }}>
                    <th align="center"><Text style={styles.header}>Stage</Text></th>
                    <th align="left"><Text style={styles.header}>Company</Text></th>
                    <th align="left"><Text style={styles.header}>Acquired By</Text></th>
                    <th align="center"><Text style={styles.header}>Data</Text></th>
                    <th align="center"><Text style={styles.header}>App</Text></th>
                    <th align="center"><Text style={styles.header}>DevOps</Text></th>
                    <th align="center"><Text style={styles.header}>Go-to-Market</Text></th>
                </tr>
            </thead>
            <tbody>
                {data.experiences.map((experience) => {
                    const isHovered = hoveredCategory === experience.category;
                    const borderStyle = {
                      borderBottom: `1px dashed ${isHovered ? theme.colors.primary : theme.colors.secondary}`,
                    };

                    return (
                        <tr
                            key={experience.company}
                            style={{
                                ...(isHovered ? {backgroundColor: theme.colors.secondary} : {}),
                            }}
                        >
                            <td style={{
                                position: 'relative', 
                                paddingTop: 0, 
                                paddingBottom: 0,
                                height: `${calculateDateHeight(experience.start_date, experience.end_date)}px`,
                                ...borderStyle
                            }}>
                                <Pressable
                                    style={styles.lineCell}
                                    onHoverIn={() => {
                                        setHoveredCategory(experience.category);
                                        setHoveredExperience(experience);
                                    }}
                                    onHoverOut={() => {
                                        setHoveredCategory(null);
                                        setHoveredExperience(null);
                                    }}
                                >
                                    <View
                                        style={[
                                            styles.line,
                                            {
                                                backgroundColor:
                                                    experience.category === "entrepreneurial"
                                                        ? "#28a745" // Green
                                                        : "#007bff", // Blue
                                            },
                                        ]}
                                    />
                                </Pressable>
                            </td>
                            <td style={borderStyle}><Text>{experience.company}</Text></td>
                            <td style={borderStyle}><Text>{experience.acquired}</Text></td>
                            <td style={borderStyle}><Checkmarks count={experience.data} /></td>
                            <td style={borderStyle}><Checkmarks count={experience.app} /></td>
                            <td style={borderStyle}><Checkmarks count={experience.devops} /></td>
                            <td style={borderStyle}><Checkmarks count={experience.gotomarket} /></td>
                        </tr>
                    )
                })}
            </tbody>
            </table>
            </div>
        </View>
    );
}

const styles = StyleSheet.create((theme) => ({
    tooltipText: {
        color: theme.colors.primary,
        fontSize: 12,
    },
    th: {
        padding: 8,
    },
    thLeft: {
        textAlign: 'left',
    },
    thCenter: {
        textAlign: 'center',
    },
    td: {
        padding: 8,
        verticalAlign: 'middle',
    },
    tdLeft: {
        textAlign: 'left',
    },
    tdCenter: {
        textAlign: 'center',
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
        whiteSpace: 'nowrap',
        pointerEvents: 'none', // Ensure tooltip doesn't interfere with mouse events
        // Fixed position for the tooltip
        left: 10, // Position near the first column
        top: -30, // Position at the top of the table
        borderWidth: 1,
        borderColor: theme.colors.primary,
    },
}));
