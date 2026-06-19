import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useUser } from "../context/UserContext";

export default function PerfilScreen() {
  const { usuario, cambiarRol } = useUser();

  return (
    <View style={styles.container}>
      <Text style={styles.actual}>Usuario actual: {usuario.nombre} ({usuario.rol})</Text>

      <TouchableOpacity style={styles.boton} onPress={() => cambiarRol("cliente")}>
        <Text style={styles.botonTexto}>Actuar como Cliente (Ana)</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.boton} onPress={() => cambiarRol("freelancer")}>
        <Text style={styles.botonTexto}>Actuar como Freelancer (Juan)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff", justifyContent: "center" },
  actual: { textAlign: "center", marginBottom: 24, fontSize: 16, fontWeight: "600" },
  boton: { backgroundColor: "#222", borderRadius: 8, paddingVertical: 14, alignItems: "center", marginBottom: 12 },
  botonTexto: { color: "#fff", fontWeight: "600" },
});