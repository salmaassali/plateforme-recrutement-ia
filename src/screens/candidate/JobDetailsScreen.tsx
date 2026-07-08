import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

export default function JobDetailsScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Java Backend Developer</Text>

      <Text style={styles.company}>🏢 Capgemini</Text>

      <Text style={styles.info}>📍 Casablanca</Text>

      <Text style={styles.info}>💼 CDI</Text>

      <Text style={styles.info}>💰 12 000 MAD / mois</Text>

      <Text style={styles.section}>Description</Text>

      <Text style={styles.description}>
        Nous recherchons un développeur Java Backend pour concevoir et développer
        des API REST sécurisées, maintenir les applications existantes et
        collaborer avec les équipes Front-end et DevOps.
      </Text>

      <Text style={styles.section}>Compétences requises</Text>

      <Text style={styles.skill}>✔ Java</Text>
      <Text style={styles.skill}>✔ Spring Boot</Text>
      <Text style={styles.skill}>✔ MySQL</Text>
      <Text style={styles.skill}>✔ Git</Text>
      <Text style={styles.skill}>✔ REST API</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Apply")}
      >
        <Text style={styles.buttonText}>Postuler</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 10,
  },

  company: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10,
  },

  info: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 8,
  },

  section: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 10,
  },

  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#374151",
  },

  skill: {
    fontSize: 16,
    marginVertical: 5,
    color: "#374151",
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});