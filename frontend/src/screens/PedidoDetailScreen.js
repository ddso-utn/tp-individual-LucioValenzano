import { useState, useCallback } from "react";
import {
  View, Text, FlatList, TextInput, TouchableOpacity,
  StyleSheet, Alert, KeyboardAvoidingView, Platform,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { api } from "../api/client";
import { useUser } from "../context/UserContext";

export default function PedidoDetailScreen({ route }) {
  const { pedidoId } = route.params;
  const { usuario } = useUser();
  const [pedido, setPedido] = useState(null);
  const [mensajes, setMensajes] = useState([]);
  const [textoMensaje, setTextoMensaje] = useState("");
  const [puntuacion, setPuntuacion] = useState(5);
  const [comentario, setComentario] = useState("");

  const cargarTodo = async () => {
    const lista = await api.getPedidosDeCliente(""); // truco simple: traemos todos y filtramos
    const todos = await api.getPedidosDeCliente(""); // ver nota abajo
    const encontrado = todos.find((p) => p.id === pedidoId);
    setPedido(encontrado);
    const msjs = await api.getMensajes(pedidoId);
    setMensajes(msjs);
  };

  useFocusEffect(
    useCallback(() => {
      cargarTodo();
    }, [pedidoId])
  );

  const esCliente = pedido && usuario.id === pedido.clienteId;
  const esFreelancer = pedido && usuario.id === pedido.vendedorId;

  const cambiarEstado = async (nuevoEstado) => {
    try {
      await api.cambiarEstadoPedido(pedidoId, { nuevoEstado, quienId: usuario.id });
      cargarTodo();
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  const cancelar = async () => {
    try {
      await api.cancelarPedido(pedidoId, { quienId: usuario.id });
      cargarTodo();
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  const enviarMensaje = async () => {
    if (!textoMensaje.trim()) return;
    try {
      await api.enviarMensaje(pedidoId, { usuarioId: usuario.id, mensaje: textoMensaje });
      setTextoMensaje("");
      cargarTodo();
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  const enviarOpinion = async () => {
    try {
      await api.crearOpinion(pedidoId, { clienteId: usuario.id, detalle: comentario, puntuacion });
      Alert.alert("¡Gracias por tu opinión!");
      cargarTodo();
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  if (!pedido) return <Text style={{ padding: 16 }}>Cargando...</Text>;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>{pedido.paquete.nombre}</Text>
        <Text style={styles.estado}>Estado: {pedido.estado}</Text>
        {pedido.diasRestantes !== null && pedido.estado === "CONFIRMADO" && (
          <Text style={styles.dias}>Días restantes: {pedido.diasRestantes}</Text>
        )}
        <Text style={styles.requerimientos}>Requerimientos: {pedido.requerimientos || "-"}</Text>

        {/* Acciones del freelancer */}
        {esFreelancer && pedido.estado === "PENDIENTE" && (
          <TouchableOpacity style={styles.boton} onPress={() => cambiarEstado("CONFIRMADO")}>
            <Text style={styles.botonTexto}>Confirmar pedido</Text>
          </TouchableOpacity>
        )}
        {esFreelancer && pedido.estado === "CONFIRMADO" && (
          <TouchableOpacity style={styles.boton} onPress={() => cambiarEstado("EN_REVISION")}>
            <Text style={styles.botonTexto}>Enviar para revisión</Text>
          </TouchableOpacity>
        )}
        {esFreelancer && pedido.estado === "EN_REVISION" && (
          <TouchableOpacity style={styles.boton} onPress={() => cambiarEstado("ENTREGADO")}>
            <Text style={styles.botonTexto}>Marcar como entregado</Text>
          </TouchableOpacity>
        )}

        {/* Cancelación (cliente o freelancer, según reglas del back) */}
        {pedido.estado !== "ENTREGADO" && pedido.estado !== "CANCELADO" && (
          <TouchableOpacity style={styles.botonCancelar} onPress={cancelar}>
            <Text style={styles.botonTexto}>Cancelar pedido</Text>
          </TouchableOpacity>
        )}

        {/* Calificación (solo cliente, pedido entregado) */}
        {esCliente && pedido.estado === "ENTREGADO" && (
          <View style={styles.opinionBox}>
            <Text style={styles.label}>Calificá este servicio:</Text>
            <View style={styles.estrellas}>
              {[1, 2, 3, 4, 5].map((n) => (
                <TouchableOpacity key={n} onPress={() => setPuntuacion(n)}>
                  <Text style={{ fontSize: 24 }}>{n <= puntuacion ? "⭐" : "☆"}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextInput
              style={styles.input}
              placeholder="Dejá un comentario"
              value={comentario}
              onChangeText={setComentario}
            />
            <TouchableOpacity style={styles.boton} onPress={enviarOpinion}>
              <Text style={styles.botonTexto}>Enviar opinión</Text>
            </TouchableOpacity>
          </View>
        )}

        <Text style={styles.seccion}>Chat</Text>
        <FlatList
          data={mensajes}
          keyExtractor={(item) => item.id}
          style={{ flex: 1 }}
          renderItem={({ item }) => (
            <View
              style={[
                styles.mensaje,
                item.usuarioId === usuario.id ? styles.mensajePropio : styles.mensajeAjeno,
              ]}
            >
              <Text>{item.mensaje}</Text>
            </View>
          )}
        />
        <View style={styles.chatInputRow}>
          <TextInput
            style={styles.chatInput}
            placeholder="Escribí un mensaje..."
            value={textoMensaje}
            onChangeText={setTextoMensaje}
          />
          <TouchableOpacity style={styles.botonEnviar} onPress={enviarMensaje}>
            <Text style={{ color: "#fff" }}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  titulo: { fontSize: 18, fontWeight: "bold" },
  estado: { fontWeight: "600", marginTop: 4 },
  dias: { color: "#555", marginTop: 2 },
  requerimientos: { color: "#555", marginVertical: 8 },
  boton: { backgroundColor: "#222", borderRadius: 8, paddingVertical: 10, alignItems: "center", marginVertical: 4 },
  botonCancelar: { backgroundColor: "#c0392b", borderRadius: 8, paddingVertical: 10, alignItems: "center", marginVertical: 4 },
  botonTexto: { color: "#fff", fontWeight: "600" },
  opinionBox: { borderWidth: 1, borderColor: "#eee", borderRadius: 8, padding: 12, marginVertical: 8 },
  label: { fontWeight: "600", marginBottom: 6 },
  estrellas: { flexDirection: "row", gap: 4, marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 8, marginBottom: 8 },
  seccion: { fontSize: 16, fontWeight: "bold", marginTop: 12, marginBottom: 6 },
  mensaje: { padding: 8, borderRadius: 8, marginVertical: 3, maxWidth: "80%" },
  mensajePropio: { backgroundColor: "#222", alignSelf: "flex-end" },
  mensajeAjeno: { backgroundColor: "#eee", alignSelf: "flex-start" },
  chatInputRow: { flexDirection: "row", marginTop: 8, gap: 8 },
  chatInput: { flex: 1, borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 8 },
  botonEnviar: { backgroundColor: "#222", borderRadius: 8, paddingHorizontal: 14, justifyContent: "center" },
});