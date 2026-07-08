import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { jobs } from "../../data/jobs";

export default function HomeScreen() {
  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.greeting}>👋 Bonjour Salma</Text>
      <Text style={styles.subtitle}>
        Bienvenue sur votre espace candidat
      </Text>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#6B7280" />
        <TextInput
          placeholder="Rechercher une offre..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      <Text style={styles.sectionTitle}>🔥 Offres recommandées</Text>

      {filteredJobs.map((job) => (
        <View key={job.id} style={styles.card}>
          <Text style={styles.jobTitle}>{job.title}</Text>

          <Text style={styles.company}>{job.company}</Text>

          <Text style={styles.info}>📍 {job.location}</Text>

          <Text style={styles.info}>💼 {job.type}</Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Voir plus</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },

  greeting: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 20,
    color: "#1F2937",
  },

  subtitle: {
    color: "#6B7280",
    marginBottom: 25,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 25,
    elevation: 2,
  },

  searchInput: {
    flex: 1,
    padding: 15,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#1F2937",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    marginBottom: 18,
    elevation: 3,
  },

  jobTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2563EB",
  },

  company: {
    marginTop: 5,
    fontSize: 16,
    color: "#374151",
  },

  info: {
    marginTop: 5,
    color: "#6B7280",
  },

  button: {
    backgroundColor: "#2563EB",
    marginTop: 15,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});