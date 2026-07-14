import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";

const applications = [
  {
    id: 1,
    job: "Java Backend Developer",
    company: "Capgemini",
    status: "En cours",
  },
  {
    id: 2,
    job: "React Native Developer",
    company: "Deloitte",
    status: "En attente",
  },
  {
    id: 3,
    job: "Data Scientist",
    company: "OCP",
    status: "Convocation",
  },
  {
    id: 4,
    job: "DevOps Engineer",
    company: "CGI",
    status: "Refusée",
  },
];

export default function MyApplicationsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Mes candidatures</Text>

      {applications.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.job}>{item.job}</Text>

          <Text style={styles.company}>{item.company}</Text>

          <Text style={styles.status}>{item.status}</Text>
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

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    elevation: 3,
  },

  job: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2563EB",
  },

  company: {
    marginTop: 5,
    color: "#6B7280",
  },

  status: {
    marginTop: 10,
    fontWeight: "bold",
    color: "#16A34A",
  },
});