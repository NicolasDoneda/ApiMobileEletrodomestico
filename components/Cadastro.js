import React, { useState } from "react";
import { View, Alert, StyleSheet } from "react-native";
import { TextInput, Button, Text, Card } from "react-native-paper";
import { createEstoque } from "./Api";

export default function Cadastro({ navigation }) {
const [nome, setNome] = useState("");
const [marca, setMarca] = useState("");
const [preco, setPreco] = useState("");

const handleSubmit = async () => {
if (!nome || !marca || !preco) {
Alert.alert("Atenção", "Preencha todos os campos antes de cadastrar.");
return;
}


const newProduto = { nome, marca, preco: parseFloat(preco) };

try {
  const addedProduto = await createEstoque(newProduto);
  if (addedProduto) {
    Alert.alert("Sucesso!", "Cadastro realizado com sucesso!", [
      { text: "OK", onPress: () => navigation.navigate("Home") },
    ]);
    setNome("");
    setMarca("");
    setPreco("");
  }
} catch (error) {
  Alert.alert("Erro", "Não foi possível cadastrar o produto.");
}


};

return ( <View style={styles.container}> <Card style={styles.card}>
<Card.Content> <Text style={styles.title}>Cadastro de Produto</Text>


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
        onPress={handleSubmit}
        style={styles.button}
      >
        <Text style={{ color: "#fff" }}>Cadastrar</Text>
      </Button>
    </Card.Content>
  </Card>
</View>


);
}

const styles = StyleSheet.create({
container: {
flex: 1,
padding: 20,
justifyContent: "center",
backgroundColor: "#f4f6f9",
},
card: {
padding: 10,
borderRadius: 10,
elevation: 3,
},
title: {
fontSize: 20,
fontWeight: "600",
marginBottom: 20,
textAlign: "center",
},
input: {
marginBottom: 15,
},
button: {
marginTop: 10,
paddingVertical: 5,
},
});
