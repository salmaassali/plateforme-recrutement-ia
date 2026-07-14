import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=12" }}
          style={styles.avatar}
        />

        <Text style={styles.name}>Nom du candidat</Text>

        <Text style={styles.email}>email@example.com</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>Informations personnelles</Text>

        <Text style={styles.info}>📱 Téléphone : +212 6 XX XX XX XX</Text>

        <Text style={styles.info}>📍 Ville : Casablanca</Text>

        <Text style={styles.info}>🎓 Niveau : Bac+5</Text>

        <Text style={styles.info}>💼 Domaine : Informatique</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>Documents</Text>

        <Text style={styles.info}>📄 CV.pdf</Text>

        <Text style={styles.info}>🎓 Diplome.pdf</Text>
      </View>

      <TouchableOpacity
    style={styles.button}
    onPress={() => navigation.navigate("EditProfile")}
>
        <Text style={styles.buttonText}>Modifier le profil</Text>
      </TouchableOpacity>

      <TouchableOpacity
    style={styles.button}
    onPress={() => navigation.navigate("EditProfile")}
>
        <Text style={styles.buttonText}>Mes candidatures</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#DC2626" }]}
      >
        <Text style={styles.buttonText}>Déconnexion</Text>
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

  header: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
  },

  email: {
    color: "#6B7280",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
  },

  section: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#2563EB",
  },

  info: {
    fontSize: 16,
    marginBottom: 10,
    color: "#374151",
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});