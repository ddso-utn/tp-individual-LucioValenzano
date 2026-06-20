import { useState, useCallback, useEffect } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { api } from "../api/client";

export default function GigsListScreen({ navigation }) {
  const [gigs, setGigs] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [ordenarPor, setOrdenarPor] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState(null);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    api.getCategorias().then(setCategorias);
  }, []);

  const cargarGigs = async () => {
    setCargando(true);
    try {
      const params = {};
      if (busqueda) params.busqueda = busqueda;
      if (ordenarPor) params.ordenarPor = ordenarPor;
      if (categoriaId) params.categoriaId = categoriaId;
      const data = await api.getGigs(params);
      setGigs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setCargando(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      cargarGigs();
    }, [busqueda, ordenarPor, categoriaId])
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar gigs..."
        value={busqueda}
        onChangeText={setBusqueda}
        onSubmitEditing={cargarGigs}
      />

      <Text style={styles.subtitulo}>Categoría</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollChips}
        contentContainerStyle={styles.scrollChipsContent}
      >
        <TouchableOpacity
          style={[styles.ordenBtn, !categoriaId && styles.ordenBtnActivo]}
          onPress={() => setCategoriaId(null)}
        >
          <Text style={!categoriaId ? styles.ordenTextoActivo : styles.ordenTexto}>Todas</Text>
        </TouchableOpacity>
        {categorias.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.ordenBtn, categoriaId === cat.id && styles.ordenBtnActivo]}
            onPress={() => setCategoriaId(categoriaId === cat.id ? null : cat.id)}
          >
            <Text style={categoriaId === cat.id ? styles.ordenTextoActivo : styles.ordenTexto}>
              {cat.nombre}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.ordenRow}>
        {["precio", "puntaje", "fecha"].map((opcion) => (
          <TouchableOpacity
            key={opcion}
            style={[styles.ordenBtn, ordenarPor === opcion && styles.ordenBtnActivo]}
            onPress={() => setOrdenarPor(ordenarPor === opcion ? null : opcion)}
          >
            <Text style={ordenarPor === opcion ? styles.ordenTextoActivo : styles.ordenTexto}>
              {opcion}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={gigs}
        keyExtractor={(item) => item.id}
        refreshing={cargando}
        onRefresh={cargarGigs}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("GigDetail", { gigId: item.id })}
          >
            <Text style={styles.cardTitulo}>{item.nombre}</Text>
            <Text style={styles.cardCategoria}>{item.categoria.nombre}</Text>
            <Text numberOfLines={2} style={styles.cardDescripcion}>{item.descripcion}</Text>
            <View style={styles.cardFooter}>
              <Text style={styles.cardPrecio}>
                Desde ${Math.min(...item.paquetes.map((p) => p.precio))}
              </Text>
              <Text style={styles.cardPuntaje}>⭐ {item.puntuacionPromedio || "Sin opiniones"}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          !cargando && <Text style={styles.vacio}>No se encontraron gigs</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  input: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 8,
    padding: 10, marginBottom: 12,
  },
  subtitulo: { fontWeight: "600", marginBottom: 6, color: "#555" },
  scrollChips: { marginBottom: 12, maxHeight: 44 },
  scrollChipsContent: { alignItems: "center" },
  ordenRow: { flexDirection: "row", marginBottom: 12, gap: 8, flexWrap: "wrap" },
  ordenBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16, backgroundColor: "#eee", marginRight: 8 },
  ordenBtnActivo: { backgroundColor: "#222" },
  ordenTexto: { color: "#333", textTransform: "capitalize" },
  ordenTextoActivo: { color: "#fff", textTransform: "capitalize" },
  card: {
    borderWidth: 1, borderColor: "#eee", borderRadius: 10,
    padding: 14, marginBottom: 10,
  },
  cardTitulo: { fontSize: 16, fontWeight: "bold" },
  cardCategoria: { color: "#888", marginBottom: 4, fontSize: 12 },
  cardDescripcion: { color: "#555", marginBottom: 8 },
  cardFooter: { flexDirection: "row", justifyContent: "space-between" },
  cardPrecio: { fontWeight: "600" },
  cardPuntaje: { color: "#777" },
  vacio: { textAlign: "center", marginTop: 40, color: "#999" },
});