import { ScrollView, View, Linking, Pressable } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Text } from "../ui/Text";
import data from "../../data/brad.json";
import { Github, Linkedin, Twitter } from "lucide-react";

// Define types for the data structure
interface Education {
  institution: string;
  degree: string;
  year: string;
}

interface Skill {
  name: string;
  level: number;
}

interface OpenSourceProject {
  name: string;
  description: string;
  role: string;
}

interface Link {
  name: string;
  link: string;
}

interface DataStructure {
  name: string;
  experiences: Array<any>;
  summary: string[] | string;
  skills: Skill[];
  education: Education[];
  open_source: OpenSourceProject[];
  links: Link[];
  interests: string[];
}

export function Summary() {
  const { theme } = useUnistyles();
  
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Professional Summary</Text>
      <View style={styles.summaryContainer}>
        {Array.isArray(data.summary) ? (
          data.summary.map((paragraph, index) => (
            // Only render non-empty paragraphs
            paragraph.trim() && (
              <Text key={index} style={[styles.summary, index > 0 && styles.paragraphSpacing]}>
                {paragraph}
              </Text>
            )
          ))
        ) : (
          <Text style={styles.summary}>{data.summary || "Professional summary will appear here."}</Text>
        )}
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skills</Text>
        <View style={styles.skillsContainer}>
          {data.skills && data.skills.map((skill, index) => (
            <View key={index} style={styles.skillItem}>
              <Text style={styles.skillText}>{skill.name}</Text>
            </View>
          ))}
        </View>
      </View>
      
      {/* Open Source Projects section */}
      {data.open_source && data.open_source.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Open Source Projects</Text>
          <View style={styles.listContainer}>
            {data.open_source.map((project, index) => (
              <View key={index} style={styles.projectItem}>
                <Text style={styles.projectName}>{project.name}</Text>
                <Text style={styles.projectRole}>{project.role}</Text>
                {project.description && (
                  <Text style={styles.projectDescription}>{project.description}</Text>
                )}
              </View>
            ))}
          </View>
        </View>
      )}
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Education</Text>
        {data.education && data.education.map((edu, index) => (
          <View key={index} style={styles.educationItem}>
            <Text style={styles.educationTitle}>{edu.institution || "Institution"}</Text>
            <Text style={styles.educationDegree}>{edu.degree || "Degree"}</Text>
            <Text style={styles.educationYear}>{edu.year || "Year"}</Text>
          </View>
        ))}
      </View>
      
      {/* Links section */}
      {data.links && data.links.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Links</Text>
          <View style={styles.linksContainer}>
            {data.links.map((link, index) => {
              // Determine which icon to show based on link name
              let LinkIcon = Github;
              if (link.name.toLowerCase() === 'linkedin') LinkIcon = Linkedin;
              if (link.name.toLowerCase() === 'x') LinkIcon = Twitter;
              
              return (
                <Pressable 
                  key={index} 
                  style={styles.linkItem}
                  onPress={() => Linking.openURL(link.link)}
                >
                  <LinkIcon size={20} color={theme.colors.secondary} />
                  <Text style={styles.linkText}>{link.name}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}
      
      {/* Interests section */}
      {data.interests && data.interests.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Interests</Text>
          <View style={styles.listContainer}>
            {data.interests.map((interest, index) => (
              <Text key={index} style={styles.listItem}>{interest}</Text>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    width: '100%',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  summary: {
    fontSize: 16,
    marginBottom: 10,
    lineHeight: 24,
  },
  paragraphSpacing: {
    marginTop: 10,
  },
  summaryContainer: {
    marginBottom: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: theme.colors.primary,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillItem: {
    backgroundColor: theme.colors.secondary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  skillText: {
    color: theme.colors.primary,
  },
  educationItem: {
    marginBottom: 15,
  },
  educationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  educationDegree: {
    fontSize: 16,
    marginTop: 5,
  },
  educationYear: {
    fontSize: 14,
    color: theme.colors.secondary,
    marginTop: 5,
  },
  listContainer: {
    marginTop: 5,
  },
  listItem: {
    fontSize: 16,
    marginBottom: 5,
  },
  projectItem: {
    marginBottom: 15,
  },
  projectName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  projectDescription: {
    fontSize: 14,
    marginTop: 2,
  },
  projectRole: {
    fontSize: 14,
    color: theme.colors.secondary,
    marginTop: 2,
  },
  linksContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
    gap: 15,
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.arch0,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  linkText: {
    marginLeft: 8,
    fontSize: 14,
    color: theme.colors.primary,
  },
}));
