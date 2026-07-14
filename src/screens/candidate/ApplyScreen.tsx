import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";

export default function ApplyScreen() {
  const [cv, setCv] = useState<string>("");
  const [diploma, setDiploma] = useState<string>("");
  const [motivation, setMotivation] = useState("");

  const pickCV = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "application/pdf",
      copyToCacheDirectory: true,
    });

    if (!result.canceled) {
      setCv(result.assets[0].name);
    }
  };

  const pickDiploma = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "application/pdf",
      copyToCacheDirectory: true,
    });

    if (!result.canceled) {
      setDiploma(result.assets[0].name);
    }
  };

  const submitApplication = () => {
    if (!cv) {
      Alert.alert("Erreur", "Veuillez sélectionner votre CV.");
      return;
    }

    if (!diploma) {
      Alert.alert("Erreur", "Veuillez sélectionner votre diplôme.");
      return;
    }

    if (!motivation.trim()) {
      Alert.alert("Erreur", "Veuillez saisir une lettre de motivation.");
      return;
    }

    Alert.alert(
      "Succès",
      "Votre candidature a été envoyée avec succès."
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Postuler à cette offre</Text>

      <Text style={styles.label}>📄 CV</Text>

      <TouchableOpacity style={styles.button} onPress={pickCV}>
        <Text style={styles.buttonText}>Choisir un CV</Text>
      </TouchableOpacity>

      <Text style={styles.fileName}>
        {cv || "Aucun fichier sélectionné"}
      </Text>

      <Text style={styles.label}>🎓 Diplôme</Text>

      <TouchableOpacity style={styles.button} onPress={pickDiploma}>
        <Text style={styles.buttonText}>Choisir un diplôme</Text>
      </TouchableOpacity>

      <Text style={styles.fileName}>
        {diploma || "Aucun fichier sélectionné"}
      </Text>

      <Text style={styles.label}>📝 Lettre de motivation</Text>

      <TextInput
        style={styles.textArea}
        multiline
        numberOfLines={6}
        placeholder="Écrivez votre lettre de motivation..."
        value={motivation}
        onChangeText={setMotivation}
      />

      <TouchableOpacity
        style={styles.submitButton}
        onPress={submitApplication}
      >
        <Text style={styles.submitText}>
          Envoyer la candidature
        </Text>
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
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
    color: "#2563EB",
  },

  label: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  fileName: {
    marginTop: 10,
    color: "#6B7280",
    marginBottom: 20,
  },

  textArea: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    height: 150,
    textAlignVertical: "top",
    marginTop: 10,
  },

  submitButton: {
    backgroundColor: "#16A34A",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },

  submitText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});