import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export interface JobCardProps {
  job: {
    id: number;
    title: string;
    company: string;
    location: string;
    type: string;
  };
  onPress: () => void;
}

export default function JobCard({ job, onPress }: JobCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{job.title}</Text>

      <Text style={styles.company}>🏢 {job.company}</Text>

      <Text style={styles.info}>📍 {job.location}</Text>

      <Text style={styles.info}>💼 {job.type}</Text>

      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>Voir les détails</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
    elevation: 3,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2563EB",
  },

  company: {
    marginTop: 8,
    fontSize: 16,
    color: "#374151",
  },

  info: {
    marginTop: 4,
    color: "#6B7280",
  },

  button: {
    marginTop: 15,
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});