import { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { api } from "../api/client";
import { useUser } from "../context/UserContext";

export default function GigDetailScreen({ route, navigation }) {
  const { gigId } = route.params;
  const [gig, setGig] = useState(null);
  const [opiniones, setOpiniones] = useState([]);
  const { usuario } = useUser();

  const esElDueño = gig && usuario.id === gig.vendedorId;
  
  useEffect(() => {
    api.getGig(gigId).then(setGig);
    api.getOpinionesDeGig(gigId).then(setOpiniones);
  }, [gigId]);

  if (!gig) return <ActivityIndicator style={{ marginTop: 40 }} />;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>{gig.nombre}</Text>
      <Text style={styles.categoria}>{gig.categoria.nombre}</Text>
      <Text style={styles.descripcion}>{gig.descripcion}</Text>
      <Text style={styles.puntaje}>⭐ {gig.puntuacionPromedio || "Sin opiniones"}</Text>

      <Text style={styles.seccion}>Paquetes disponibles</Text>
      {gig.paquetes.map((paquete) => (
        <View key={paquete.id} style={styles.paqueteCard}>
          <Text style={styles.paqueteNombre}>{paquete.nombre}</Text>
          <Text style={styles.paqueteDescripcion}>{paquete.descripcion}</Text>
          <Text style={styles.paqueteInfo}>
            ${paquete.precio} · {paquete.diasEntrega} días de entrega
          </Text>
          {!esElDueño && (
          <TouchableOpacity
            style={styles.botonPedir}
            onPress={() =>
              navigation.navigate("CrearPedido", { gigId: gig.id, paquete })
            }
          >
            <Text style={styles.botonPedirTexto}>Pedir este paquete</Text>
          </TouchableOpacity>
          )}
          {esElDueño && (
            <Text style={{ color: "#999", marginTop: 8 }}>Este es tu propio Gig</Text>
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
  sinOpiniones: { color: "#999" },
  opinionCard: { borderWidth: 1, borderColor: "#eee", borderRadius: 8, padding: 10, marginBottom: 8 },
  opinionPuntuacion: { fontWeight: "bold" },
  opinionDetalle: { color: "#555" },
});