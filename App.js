import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const [numero, setNumero] = useState(null);
  const [premio, setPremio] = useState(null);

  function sortear() {
    const n = Math.floor(Math.random() * 5) + 1;
    setNumero(n);

    const premios = {
      1: { nome: "Bicicleta", imagem: require("./assets/bicicleta.png") },
      2: { nome: "PlayStation 5", imagem: require("./assets/ps5.png") },
      3: { nome: "Smartphone", imagem: require("./assets/celular.png") },
      4: { nome: "Notebook Gamer", imagem: require("./assets/notebook.png") },
      5: { nome: "Caixa de Chocolates", imagem: require("./assets/caixa.png") },
    };

    setPremio(premios[n]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🎁 Sorteio de Prêmios 🎁</Text>

      <TouchableOpacity style={styles.botao} onPress={sortear}>
        <Text style={styles.botaoTexto}>Sortear</Text>
      </TouchableOpacity>

      {numero && (
        <View style={styles.card}>
          <Text style={styles.resultado}>Número sorteado: {numero}</Text>
          <Text style={styles.premio}>{premio.nome}</Text>

          <Image
            source={premio.imagem}
            style={styles.imagem}
            resizeMode="contain"
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  botao: {
    backgroundColor: "#4CAF50",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginBottom: 25,
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 20,
  },
  card: {
    alignItems: "center",
  },
  resultado: {
    fontSize: 22,
    fontWeight: "bold",
  },
  premio: {
    fontSize: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  imagem: {
    width: 220,
    height: 220,
    backgroundColor: "#eee",
    borderRadius: 10,
  },
});
