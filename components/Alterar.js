import React, { useState } from "react";
import { View, Alert, StyleSheet } from "react-native";
import { Card, Text, TextInput, Button } from "react-native-paper";
import { updateEstoque } from "./Api";

export default function Alterar({ route, navigation }) {
  const { produtos } = route.params ?? {};

  const [nome, setNome] = useState(produtos?.nome ?? "");
  const [marca, setMarca] = useState(produtos?.marca ?? "");
  const [preco, setPreco] = useState(String(produtos?.preco ?? ""));

  const handleUpdate = () => {
    if (!nome.trim() || !marca.trim() || !preco.trim()) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    const precoNumber = parseFloat(preco.replace(",", "."));
    if (Number.isNaN(precoNumber)) {
      Alert.alert("Erro", "Preço inválido.");
      return;
    }

    const updatedData = {
      nome: nome.trim(),
      marca: marca.trim(),
      preco: precoNumber,
    };

    Alert.alert(
      "Confirmação",
      "Deseja realmente alterar este produto?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Alterar",
          onPress: async () => {
            try {
              // Ajuste a chamada conforme sua API: alguns helpers aceitam (id, data, navigation)
              await updateEstoque(produtos.id, updatedData, navigation);
              Alert.alert("Sucesso", "Produto atualizado com sucesso!", [
                { text: "OK", onPress: () => navigation.goBack() },
              ]);
            } catch (err) {
              console.warn(err);
              Alert.alert("Erro", "Não foi possível atualizar o produto.");
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.title}>Alterar Produto</Text>

          <TextInput
            label="Produto"
            value={nome}
            mode="outlined"
            onChangeText={setNome}
            style={styles.input}
          />

          <TextInput
            label="Marca"
            value={marca}
            mode="outlined"
            onChangeText={setMarca}
            style={styles.input}
          />

          <TextInput
            label="Preço"
            value={preco}
            mode="outlined"
            keyboardType="numeric"
            onChangeText={setPreco}
            style={styles.input}
          />

          <Button
            mode="contained"
            onPress={handleUpdate}
            style={styles.button}
            labelStyle={styles.buttonLabel}
          >
            Alterar
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f4f6f9" },
  card: { borderRadius: 10, elevation: 3 },
  title: { fontSize: 18, fontWeight: "600", marginBottom: 12, textAlign: "center" },
  input: { marginBottom: 12 },
  button: { marginTop: 6, paddingVertical: 4 },
  buttonLabel: { color: "#fff", fontSize: 16 },
});
