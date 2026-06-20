import { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import { api } from "../api/client";
import { useUser } from "../context/UserContext";

export default function EditarGigScreen({ route, navigation }) {
  const { gig } = route.params;
  const { usuario } = useUser();
  const [nombre, setNombre] = useState(gig.nombre);
  const [descripcion, setDescripcion] = useState(gig.descripcion);
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState(gig.categoria.id);
  const [paquetes, setPaquetes] = useState(
    gig.paquetes.map((p) => ({
      id: p.id,
      nombre: p.nombre,
      descripcion: p.descripcion,
      precio: String(p.precio),
      diasEntrega: String(p.diasEntrega),
    }))
  );

  useEffect(() => {
    api.getCategorias().then(setCategorias);
  }, []);

  const actualizarPaquete = (index, campo, valor) => {
    setPaquetes((prev) => {
      const copia = [...prev];
      copia[index] = { ...copia[index], [campo]: valor };
      return copia;
    });
  };

  const agregarPaquete = () =>
    setPaquetes((prev) => [...prev, { nombre: "", descripcion: "", precio: "", diasEntrega: "" }]);
  const eliminarPaquete = (index) => setPaquetes((prev) => prev.filter((_, i) => i !== index));

  const guardar = async () => {
    try {
      await api.actualizarGig(gig.id, {
        nombre,
        descripcion,
        categoriaId,
        vendedorId: usuario.id,
        paquetes,
      });
      Alert.alert("¡Gig actualizado!", "", [{ text: "OK", onPress: () => navigation.goBack() }]);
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

      <Text style={styles.label}>Categoría</Text>
      <View style={styles.categoriasRow}>
        {categorias.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.chip, categoriaId === cat.id && styles.chipActivo]}
            onPress={() => setCategoriaId(cat.id)}
          >
            <Text style={categoriaId === cat.id ? styles.chipTextoActivo : styles.chipTexto}>
              {cat.nombre}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.seccion}>Paquetes</Text>
      {paquetes.map((paquete, index) => (
        <View key={index} style={styles.paqueteCard}>
          <Text style={styles.label}>Nombre del paquete</Text>
          <TextInput
            style={styles.input}
            value={paquete.nombre}
            onChangeText={(v) => actualizarPaquete(index, "nombre", v)}
          />
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={styles.input}
            value={paquete.descripcion}
            onChangeText={(v) => actualizarPaquete(index, "descripcion", v)}
          />
          <Text style={styles.label}>Precio</Text>
          <TextInput
            style={styles.input}
            value={paquete.precio}
            onChangeText={(v) => actualizarPaquete(index, "precio", v)}
            keyboardType="numeric"
          />
          <Text style={styles.label}>Días de entrega</Text>
          <TextInput
            style={styles.input}
            value={paquete.diasEntrega}
            onChangeText={(v) => actualizarPaquete(index, "diasEntrega", v)}
            keyboardType="numeric"
          />
          {paquetes.length > 1 && (
            <TouchableOpacity onPress={() => eliminarPaquete(index)}>
              <Text style={styles.eliminar}>Eliminar este paquete</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}

      <TouchableOpacity style={styles.botonSecundario} onPress={agregarPaquete}>
        <Text style={styles.botonSecundarioTexto}>+ Agregar otro paquete</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.boton} onPress={guardar}>
        <Text style={styles.botonTexto}>Guardar cambios</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  label: { fontWeight: "600", marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 10 },
  seccion: { fontSize: 18, fontWeight: "bold", marginTop: 20, marginBottom: 8 },
  paqueteCard: { borderWidth: 1, borderColor: "#eee", borderRadius: 10, padding: 12, marginBottom: 12 },
  eliminar: { color: "#c0392b", marginTop: 8, textAlign: "right" },
  botonSecundario: { borderWidth: 1, borderColor: "#222", borderRadius: 8, paddingVertical: 10, alignItems: "center", marginBottom: 16 },
  botonSecundarioTexto: { color: "#222", fontWeight: "600" },
  boton: { backgroundColor: "#222", borderRadius: 8, paddingVertical: 14, alignItems: "center", marginTop: 8, marginBottom: 40 },
  botonTexto: { color: "#fff", fontWeight: "600" },
  categoriasRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 8 },
  chip: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16, backgroundColor: "#eee" },
  chipActivo: { backgroundColor: "#222" },
  chipTexto: { color: "#333" },
  chipTextoActivo: { color: "#fff" },
});