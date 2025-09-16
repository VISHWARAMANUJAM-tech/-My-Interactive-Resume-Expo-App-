import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Linking,
} from "react-native";

const PROFILE = {
  name: "Vishwa Ramanujam",
  role: "Software Engineer & 3D Designer",
  phone: "+91 90805 96864",
  linkedin: "https://www.linkedin.com/in/vishwa-ramanujam-53b649287",
  github: "https://github.com/vishwaramanujam",
};

export default function App() {
  const open = async (url) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) await Linking.openURL(url);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#e5f9ff" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.headerName}>{PROFILE.name}</Text>
        <Text style={styles.headerRole}>{PROFILE.role}</Text>

        {/* About Box */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>About</Text>
          <Text style={styles.boxText}>
            Full-stack developer skilled in React, HTML, CSS, C, Java, and Python. I build
            responsive, high-performance applications and blend technical depth with
            creative 3D design thinking. Experienced in web and mobile app development using
            modern toolchains like Expo Go.
          </Text>
        </View>

        {/* Skills Box */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Skills</Text>
          <View style={styles.tagRow}>
            <Text style={styles.tag}>React</Text>
            <Text style={styles.tag}>Java</Text>
            <Text style={styles.tag}>Expo Go</Text>
            <Text style={styles.tag}>HTML & CSS</Text>
            <Text style={styles.tag}>JavaScript</Text>
            <Text style={styles.tag}>C Programming</Text>
            <Text style={styles.tag}>Problem Solving</Text>
            <Text style={styles.tag}>Git / GitHub</Text>
          </View>
        </View>

        {/* Projects Box */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Projects</Text>
          <View style={styles.projectItem}>
            <Text style={styles.projectTitle}>Amazon Clone (Website)</Text>
            <Text style={styles.projectDesc}>
              Full-stack web replica of Amazon with product listing, cart flow, and responsive UI.
              Built using React and modern frontend practices.
            </Text>
          </View>
          <View style={styles.projectItem}>
            <Text style={styles.projectTitle}>Calculator Program (Java)</Text>
            <Text style={styles.projectDesc}>
              Command-line and GUI-based calculator implemented in Java covering arithmetic,
              operator precedence, and error handling.
            </Text>
          </View>
          <View style={styles.projectItem}>
            <Text style={styles.projectTitle}>App Development (Expo Go)</Text>
            <Text style={styles.projectDesc}>
              Mobile resume/profile app built with Expo Go, featuring theme toggle, contact links,
              and clean UX. Demonstrates React Native proficiency.
            </Text>
          </View>
        </View>

        {/* Contact Box */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Contact</Text>
          <TouchableOpacity onPress={() => open(`tel:${PROFILE.phone}`)}>
            <Text style={styles.contactLine}>
              <Text style={styles.bold}>Phone: </Text>
              {PROFILE.phone}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => open(PROFILE.linkedin)}>
            <Text style={styles.contactLine}>
              <Text style={styles.bold}>LinkedIn: </Text>
              {PROFILE.linkedin.replace(/^https?:\/\//, "")}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => open(PROFILE.github)}>
            <Text style={styles.contactLine}>
              <Text style={styles.bold}>GitHub: </Text>
              {PROFILE.github.replace(/^https?:\/\//, "")}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>Built for impact. Ready to contribute.</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#f0f9ff",
  },
  container: {
    padding: 24,
    alignItems: "flex-start",
  },
  headerName: {
    fontSize: 32,
    fontWeight: "700",
    color: "#0f3360",
    marginBottom: 4,
  },
  headerRole: {
    fontSize: 16,
    color: "#1f5fa0",
    marginBottom: 20,
  },
  box: {
    width: "100%",
    backgroundColor: "#d0e8ff",
    borderRadius: 12,
    padding: 18,
    marginBottom: 16,
    shadowColor: "#0f3360",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  boxTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0f3360",
    marginBottom: 10,
  },
  boxText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#1f466f",
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    backgroundColor: "#0f5fa0",
    color: "white",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
    fontSize: 12,
    marginRight: 6,
    marginBottom: 6,
    overflow: "hidden",
  },
  projectItem: {
    marginBottom: 12,
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f3360",
    marginBottom: 4,
  },
  projectDesc: {
    fontSize: 14,
    color: "#1f466f",
    lineHeight: 20,
  },
  contactLine: {
    fontSize: 14,
    marginBottom: 6,
    color: "#1f466f",
  },
  bold: {
    fontWeight: "700",
  },
  footer: {
    marginTop: 24,
    fontSize: 12,
    color: "#6b7a8c",
    alignSelf: "center",
    width: "100%",
    textAlign: "center",
  },
});

