import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";

export default function ApplicationTrackingScreen() {
  const steps = [
    { title: "Candidature envoyée", done: true },
    { title: "CV analysé par l'IA", done: true },
    { title: "Étude par le RH", done: true },
    { title: "Convocation", done: false },
    { title: "Décision finale", done: false },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Suivi de ma candidature</Text>

      {steps.map((step, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.status}>
            {step.done ? "✅" : "⏳"} {step.title}
          </Text>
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
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2563EB",
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },

  status: {
    fontSize: 18,
  },
});