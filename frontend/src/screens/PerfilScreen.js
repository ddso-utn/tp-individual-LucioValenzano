import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useUser } from "../context/UserContext";

export default function PerfilScreen() {
  const { usuario, cambiarUsuario } = useUser();

  return (
    <View style={styles.container}>
      <Text style={styles.actual}>Estás actuando como: {usuario.nombre}</Text>
      <Text style={styles.ayuda}>
        Cualquier usuario puede comprar y vender Gigs al mismo tiempo.
      </Text>
  
      <TouchableOpacity style={styles.boton} onPress={() => cambiarUsuario("ana")}>
        <Text style={styles.botonTexto}>Actuar como Ana</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.boton} onPress={() => cambiarUsuario("juan")}>
        <Text style={styles.botonTexto}>Actuar como Juan</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff", justifyContent: "center" },
  actual: { textAlign: "center", marginBottom: 8, fontSize: 16, fontWeight: "600" },
  ayuda: { textAlign: "center", marginBottom: 24, color: "#888" },
  boton: { backgroundColor: "#222", borderRadius: 8, paddingVertical: 14, alignItems: "center", marginBottom: 12 },
  botonTexto: { color: "#fff", fontWeight: "600" },
});