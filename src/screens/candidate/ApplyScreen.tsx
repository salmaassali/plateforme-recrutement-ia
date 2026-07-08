import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

export default function ApplyScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Postuler</Text>

      <Button title="Importer CV" onPress={() => {}} />

      <Button title="Importer Diplôme" onPress={() => {}} />

      <Button title="Envoyer la candidature" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});