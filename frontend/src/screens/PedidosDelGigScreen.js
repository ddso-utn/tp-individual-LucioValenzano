import { useState, useCallback } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { api } from "../api/client";

const COLORES_ESTADO = {
  PENDIENTE: "#999",
  CONFIRMADO: "#2a7",
  EN_REVISION: "#e8a020",
  ENTREGADO: "#1565c0",
  CANCELADO: "#c0392b",
};

export default function PedidosDelGigScreen({ route, navigation }) {
  const { gigId, gigNombre } = route.params;
  const [pedidos, setPedidos] = useState([]);

  const cargar = async () => {
    const data = await api.getPedidosDeGig(gigId);
    setPedidos(data);
  };

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [gigId])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pedidos de: {gigNombre}</Text>
      <FlatList
        data={pedidos}
        keyExtractor={(item) => item.id}
        onRefresh={cargar}
        refreshing={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("PedidosTab", { screen: "PedidoDetail", params: { pedidoId: item.id } })
            }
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
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.vacio}>Este Gig todavía no tiene pedidos</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  titulo: { fontSize: 16, fontWeight: "bold", marginBottom: 12 },
  card: { borderWidth: 1, borderColor: "#eee", borderRadius: 10, padding: 14, marginBottom: 10 },
  cardTitulo: { fontSize: 16, fontWeight: "bold", marginBottom: 6 },
  badge: { alignSelf: "flex-start", borderRadius: 12, paddingVertical: 4, paddingHorizontal: 10, marginBottom: 6 },
  badgeTexto: { color: "#fff", fontSize: 12, fontWeight: "600" },
  diasRestantes: { color: "#555" },
  vacio: { textAlign: "center", marginTop: 40, color: "#999" },
});