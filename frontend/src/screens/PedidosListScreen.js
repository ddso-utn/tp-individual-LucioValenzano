import { useState, useCallback } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { api } from "../api/client";
import { useUser } from "../context/UserContext";

const COLORES_ESTADO = {
  PENDIENTE: "#999",
  CONFIRMADO: "#2a7",
  EN_REVISION: "#e8a020",
  ENTREGADO: "#1565c0",
  CANCELADO: "#c0392b",
};

function PedidoCard({ item, navigation }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("PedidoDetail", { pedidoId: item.id })}
    >
      <Text style={styles.cardTitulo}>{item.paquete.nombre}</Text>
      <View style={[styles.badge, { backgroundColor: COLORES_ESTADO[item.estado] }]}>
        <Text style={styles.badgeTexto}>{item.estado}</Text>
      </View>
      {item.estado === "CONFIRMADO" && item.diasRestantes !== null && (
        <Text style={styles.diasRestantes}>
          {item.diasRestantes >= 0
            ? `Quedan ${item.diasRestantes} día(s) para la entrega`
            : "Entrega vencida"}
        </Text>
      )}
      <Text style={styles.total}>${item.total}</Text>
    </TouchableOpacity>
  );
}

export default function PedidosListScreen({ navigation }) {
  const { usuario } = useUser();
  const [comoCliente, setComoCliente] = useState([]);
  const [comoVendedor, setComoVendedor] = useState([]);

  const cargar = async () => {
    const [pedidosCliente, pedidosVendedor] = await Promise.all([
      api.getPedidosDeCliente(usuario.id),
      api.getPedidosDeVendedor(usuario.id),
    ]);
    setComoCliente(pedidosCliente);
    setComoVendedor(pedidosVendedor);
  };

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [usuario])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.seccion}>Pedidos que hice (como comprador)</Text>
      <FlatList
        data={comoCliente}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PedidoCard item={item} navigation={navigation} />}
        ListEmptyComponent={<Text style={styles.vacio}>No hiciste pedidos</Text>}
      />

      <Text style={styles.seccion}>Pedidos que recibí (sobre mis Gigs)</Text>
      <FlatList
        data={comoVendedor}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PedidoCard item={item} navigation={navigation} />}
        ListEmptyComponent={<Text style={styles.vacio}>No recibiste pedidos</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  seccion: { fontSize: 16, fontWeight: "bold", marginTop: 12, marginBottom: 8 },
  card: { borderWidth: 1, borderColor: "#eee", borderRadius: 10, padding: 14, marginBottom: 10 },
  cardTitulo: { fontSize: 16, fontWeight: "bold", marginBottom: 6 },
  badge: { alignSelf: "flex-start", borderRadius: 12, paddingVertical: 4, paddingHorizontal: 10, marginBottom: 6 },
  badgeTexto: { color: "#fff", fontSize: 12, fontWeight: "600" },
  diasRestantes: { color: "#555", marginBottom: 4 },
  total: { fontWeight: "600" },
  vacio: { textAlign: "center", color: "#999", marginBottom: 16 },
});