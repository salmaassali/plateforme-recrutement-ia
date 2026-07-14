import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";

const notifications = [
  {
    id: 1,
    title: "Votre CV a été analysé.",
    date: "Aujourd'hui",
  },
  {
    id: 2,
    title: "Vous êtes convoqué à un entretien.",
    date: "Hier",
  },
  {
    id: 3,
    title: "Votre candidature est en cours d'étude.",
    date: "12/06/2025",
  },
];

export default function NotificationsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Notifications</Text>

      {notifications.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.notification}>{item.title}</Text>
          <Text style={styles.date}>{item.date}</Text>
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
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
    elevation: 2,
  },

  notification: {
    fontSize: 16,
    fontWeight: "600",
  },

  date: {
    color: "#6B7280",
    marginTop: 8,
  },
});