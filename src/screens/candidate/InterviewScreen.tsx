import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function InterviewScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Convocation</Text>

      <Text>📅 Date : 25/07/2026</Text>

      <Text>🕘 Heure : 09:00</Text>

      <Text>📍 Centre : Casablanca</Text>

      <Text>📄 Présentez votre CIN et votre convocation.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F8FAFC",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2563EB",
  },
});