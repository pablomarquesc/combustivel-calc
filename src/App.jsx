import React, { useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import Input from "./components/Input";
import Button from "./components/Button";

export default function App() {
  const [alcool, setAlcool] = useState("");
  const [gasolina, setGasolina] = useState("");

  const calcular = () => {
    const alcoolValue = parseFloat(alcool);
    const gasolinaValue = parseFloat(gasolina);

    if (isNaN(alcoolValue) || isNaN(gasolinaValue)) {
      Alert.alert("Erro", "Por favor, insira valores válidos.");
      return;
    }

    const resultado = alcoolValue / gasolinaValue;

    if (resultado < 0.7) {
      Alert.alert("Resultado", "Compensa abastecer com Álcool.");
    } else {
      Alert.alert("Resultado", "Compensa abastecer com Gasolina.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Álcool ou Gasolina?</Text>
      <Text>Preço do alcool por litro:</Text>
      <Input value={alcool} onChangeText={setAlcool} />
      <Text>Preço da gasolina por litro:</Text>
      <Input value={gasolina} onChangeText={setGasolina} />
      <Button title="Calcular" onPress={calcular} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", // Centraliza verticalmente
    alignItems: "center", // Centraliza horizontalmente
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
});
