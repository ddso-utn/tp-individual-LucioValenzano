import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { api } from "../api/client";
import { useUser } from "../context/UserContext";

export default function CrearPedidoScreen({ route, navigation }) {
  const { gigId, paquete } = route.params;
  const { usuario } = useUser();
  const [requerimientos, setRequerimientos] = useState("");
  const [enviando, setEnviando] = useState(false);

  const confirmarPedido = async () => {
    setEnviando(true);
    try {
      await api.crearPedido({
        clienteId: usuario.id,
        gigId,
        paqueteId: paquete.id,
        requerimientos,
      });
      Alert.alert("¡Listo!", "Tu pedido fue creado", [
        { text: "Ver mis pedidos", onPress: () => navigation.navigate("PedidosTab") },
      ]);
    } catch (e) {
      Alert.alert("Error", e.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.resumenTitulo}>Vas a pedir: {paquete.nombre}</Text>
      <Text style={styles.resumenInfo}>
        ${paquete.precio} · {paquete.diasEntrega} días de entrega
      </Text>

      <Text style={styles.label}>Contale al freelancer qué necesitás:</Text>
      <TextInput
        style={styles.textArea}
        multiline
        numberOfLines={5}
        placeholder="Ej: Necesito el sitio en estos colores..."
        value={requerimientos}
        onChangeText={setRequerimientos}
      />

      <TouchableOpacity style={styles.boton} onPress={confirmarPedido} disabled={enviando}>
        <Text style={styles.botonTexto}>{enviando ? "Enviando..." : "Confirmar pedido"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  resumenTitulo: { fontSize: 18, fontWeight: "bold" },
  resumenInfo: { color: "#555", marginBottom: 20 },
  label: { fontWeight: "600", marginBottom: 8 },
  textArea: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 8,
    padding: 10, textAlignVertical: "top", marginBottom: 20,
  },
  boton: { backgroundColor: "#222", borderRadius: 8, paddingVertical: 14, alignItems: "center" },
  botonTexto: { color: "#fff", fontWeight: "600" },
});