import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import { api } from "../api/client";
import { useUser } from "../context/UserContext";

export default function CrearGigScreen({ navigation }) {
  const { usuario } = useUser();
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precioBasico, setPrecioBasico] = useState("");
  const [diasBasico, setDiasBasico] = useState("");

  const crear = async () => {
    try {
      await api.crearGig({
        nombre,
        descripcion,
        categoriaId: "3", // id de categoría del seed (Desarrollo Web)
        vendedorId: usuario.id,
        paquetes: [
          {
            nombre: "Básico",
            descripcion: "Paquete estándar",
            precio: Number(precioBasico),
            diasEntrega: Number(diasBasico),
          },
        ],
      });
      Alert.alert("¡Gig creado!", "", [
        { text: "OK", onPress: () => navigation.navigate("ExplorarTab") },
      ]);
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nombre del Gig</Text>
      <TextInput style={styles.input} value={nombre} onChangeText={setNombre} />

      <Text style={styles.label}>Descripción</Text>
      <TextInput style={styles.input} value={descripcion} onChangeText={setDescripcion} multiline />

      <Text style={styles.label}>Precio paquete básico</Text>
      <TextInput style={styles.input} value={precioBasico} onChangeText={setPrecioBasico} keyboardType="numeric" />

      <Text style={styles.label}>Días de entrega</Text>
      <TextInput style={styles.input} value={diasBasico} onChangeText={setDiasBasico} keyboardType="numeric" />

      <TouchableOpacity style={styles.boton} onPress={crear}>
        <Text style={styles.botonTexto}>Publicar Gig</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  label: { fontWeight: "600", marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 10 },
  boton: { backgroundColor: "#222", borderRadius: 8, paddingVertical: 14, alignItems: "center", marginTop: 24 },
  botonTexto: { color: "#fff", fontWeight: "600" },
});