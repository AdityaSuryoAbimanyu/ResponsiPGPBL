import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth } from "../../config/firebase";

export default function RegisterScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password) return Alert.alert("Error", "Email dan password wajib diisi.");
    if (password.length < 6) return Alert.alert("Error", "Password minimal 6 karakter.");

    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      Alert.alert("Sukses", "Akun berhasil dibuat!");
      router.replace("/(tabs)");
    } catch (e: any) {
      Alert.alert("Daftar Gagal", e.message);
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daftar Akun</Text>
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TouchableOpacity style={[styles.button, loading && { opacity: 0.6 }]} onPress={handleRegister} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Memproses..." : "Daftar"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/(auth)/login")} style={{ marginTop: 10 }}>
        <Text style={styles.link}>Sudah punya akun? Masuk</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#F5F7FA" },
  title: { fontSize: 32, fontWeight: "700", textAlign: "center", marginBottom: 20 },
  input: { backgroundColor: "white", padding: 14, borderRadius: 12, marginBottom: 12, fontSize: 16 },
  button: { backgroundColor: "#1C4E80", padding: 16, borderRadius: 12, marginTop: 10 },
  buttonText: { color: "white", textAlign: "center", fontSize: 18, fontWeight: "700" },
  link: { textAlign: "center", fontSize: 15, color: "#1C4E80", fontWeight: "600" },
});
