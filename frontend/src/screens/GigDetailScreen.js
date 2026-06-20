import { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { api } from "../api/client";
import { useUser } from "../context/UserContext";

export default function GigDetailScreen({ route, navigation }) {
  const { gigId } = route.params;
  const { usuario } = useUser();
  const [gig, setGig] = useState(null);
  const [opiniones, setOpiniones] = useState([]);

  useEffect(() => {
    api.getGig(gigId).then(setGig);
    api.getOpinionesDeGig(gigId).then(setOpiniones);
  }, [gigId]);

  if (!gig) return <ActivityIndicator style={{ marginTop: 40 }} />;

  const esElDueño = usuario.id === gig.vendedorId;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>{gig.nombre}</Text>
      <Text style={styles.categoria}>{gig.categoria.nombre}</Text>
      <Text style={styles.descripcion}>{gig.descripcion}</Text>
      <Text style={styles.puntaje}>⭐ {gig.puntuacionPromedio || "Sin opiniones"}</Text>

      {esElDueño && (
        <View style={styles.accionesDueño}>
          <TouchableOpacity
            style={styles.botonSecundario}
            onPress={() => navigation.navigate("EditarGig", { gig })}
          >
            <Text style={styles.botonSecundarioTexto}>Editar Gig</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.botonSecundario}
            onPress={() => navigation.navigate("PedidosDelGig", { gigId: gig.id, gigNombre: gig.nombre })}
          >
            <Text style={styles.botonSecundarioTexto}>Ver pedidos de este Gig</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.seccion}>Paquetes disponibles</Text>
      {gig.paquetes.map((paquete) => (
        <View key={paquete.id} style={styles.paqueteCard}>
          <Text style={styles.paqueteNombre}>{paquete.nombre}</Text>
          <Text style={styles.paqueteDescripcion}>{paquete.descripcion}</Text>
          <Text style={styles.paqueteInfo}>
            ${paquete.precio} · {paquete.diasEntrega} días de entrega
          </Text>
          {!esElDueño ? (
            <TouchableOpacity
              style={styles.botonPedir}
              onPress={() => navigation.navigate("CrearPedido", { gigId: gig.id, paquete })}
            >
              <Text style={styles.botonPedirTexto}>Pedir este paquete</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.notaDueño}>Este es tu propio Gig</Text>
          )}
        </View>
      ))}

      <Text style={styles.seccion}>Opiniones ({opiniones.length})</Text>
      {opiniones.length === 0 && <Text style={styles.sinOpiniones}>Todavía no hay opiniones</Text>}
      {opiniones.map((op) => (
        <View key={op.id} style={styles.opinionCard}>
          <Text style={styles.opinionPuntuacion}>⭐ {op.puntuacion}/5</Text>
          <Text style={styles.opinionDetalle}>{op.detalle}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  titulo: { fontSize: 22, fontWeight: "bold" },
  categoria: { color: "#888", marginBottom: 8 },
  descripcion: { color: "#444", marginBottom: 8 },
  puntaje: { marginBottom: 16, fontWeight: "600" },
  accionesDueño: { flexDirection: "row", gap: 8, marginBottom: 16 },
  botonSecundario: { flex: 1, borderWidth: 1, borderColor: "#222", borderRadius: 8, paddingVertical: 10, alignItems: "center" },
  botonSecundarioTexto: { color: "#222", fontWeight: "600", fontSize: 13 },
  seccion: { fontSize: 18, fontWeight: "bold", marginTop: 16, marginBottom: 8 },
  paqueteCard: {
    borderWidth: 1, borderColor: "#eee", borderRadius: 10,
    padding: 14, marginBottom: 10,
  },
  paqueteNombre: { fontWeight: "bold", fontSize: 16 },
  paqueteDescripcion: { color: "#555", marginVertical: 4 },
  paqueteInfo: { color: "#333", marginBottom: 10 },
  botonPedir: { backgroundColor: "#222", borderRadius: 8, paddingVertical: 10, alignItems: "center" },
  botonPedirTexto: { color: "#fff", fontWeight: "600" },
  notaDueño: { color: "#999", fontStyle: "italic" },
  sinOpiniones: { color: "#999" },
  opinionCard: { borderWidth: 1, borderColor: "#eee", borderRadius: 8, padding: 10, marginBottom: 8 },
  opinionPuntuacion: { fontWeight: "bold" },
  opinionDetalle: { color: "#555" },
});