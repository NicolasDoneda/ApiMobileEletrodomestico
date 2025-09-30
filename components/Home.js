import React, { useState, useEffect, useCallback } from "react";
import { View, Alert, StyleSheet } from "react-native";
import { Card, Text, IconButton, FAB } from "react-native-paper";
import { FlatList } from "react-native";
import { fetchProdutos, deleteEstoque } from "./Api";
import { useFocusEffect } from "@react-navigation/native";

export default function Home({ navigation }) {
const [registro, setRegistros] = useState([]);

useEffect(() => {
const fetchData = () => fetchProdutos(setRegistros);
fetchData();
const interval = setInterval(fetchData, 2000);
return () => clearInterval(interval);
}, []);

useFocusEffect(
useCallback(() => {
fetchProdutos(setRegistros);
}, [])
);

const handleDelete = (id) => {
Alert.alert("Confirmação", "Deseja realmente deletar este item?", [
{ text: "Cancelar", style: "cancel" },
{
text: "Deletar",
style: "destructive",
onPress: () => deleteEstoque(id, setRegistros),
},
]);
};

return ( <View style={styles.container}>
<FlatList
data={registro}
keyExtractor={(item) => item.id.toString()}
renderItem={({ item }) => ( <Card style={styles.card}>
<Card.Content style={styles.cardContent}> <View style={styles.infoColumn}> <Text style={styles.title}>Código: {item.id}</Text> <Text>Produto: {item.nome}</Text> <Text>Marca: {item.marca}</Text> <Text>Valor: R$ {item.preco}</Text> </View>


          <View style={styles.actionsColumn}>
            <IconButton
              icon="pencil"
              size={26}
              iconColor="#3498db"
              onPress={() => navigation.navigate("Alterar", { produtos: item })}
            />
            <IconButton
              icon="delete"
              size={26}
              iconColor="#e74c3c"
              onPress={() => handleDelete(item.id)}
            />
          </View>
        </Card.Content>
      </Card>
    )}
  />

  <FAB
    style={styles.fab}
    icon="plus"
    color="white"
    onPress={() => navigation.navigate("Cadastro")}
  />
</View>


);
}

const styles = StyleSheet.create({
container: {
flex: 1,
padding: 12,
backgroundColor: "#f4f6f9",
},
card: {
marginBottom: 10,
borderRadius: 10,
elevation: 3,
backgroundColor: "#fff",
},
cardContent: {
flexDirection: "row",
justifyContent: "space-between",
alignItems: "center",
},
infoColumn: {
flex: 1,
},
actionsColumn: {
flexDirection: "row",
},
title: {
fontWeight: "bold",
marginBottom: 6,
},
fab: {
position: "absolute",
right: 20,
bottom: 20,
backgroundColor: "#27ae60",
},
});
