import { useRouter } from "expo-router";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { auth } from "../../config/firebase";

export default function ProfileScreen() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return unsubscribe;
  }, []);

  const logout = async () => {
    await signOut(auth);
    router.replace("/(auth)/login");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 60 }}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Profil Saya</Text>
      </View>

      {/* PROFILE CARD */}
      <View style={styles.profileCard}>
        <View style={styles.avatarWrapper}>
          <Image
            source={require("../../assets/images/Avatar.jpg")}
            style={styles.avatar}
          />
        </View>

        <Text style={styles.nameText}>
          {user?.email?.split("@")[0] || "Pengguna"}
        </Text>

        <Text style={styles.emailText}>{user?.email}</Text>
      </View>

      {/* ABOUT SECTION */}
      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>

        <Text style={styles.infoText}>
          <Text style={styles.bold}>MyToba Adventure</Text> adalah aplikasi wisata
          modern yang dirancang untuk membantu Anda menjelajahi keindahan Danau Toba,
          Sumatera Utara.
        </Text>

        <Text style={styles.infoText}>
          Aplikasi ini menyediakan peta interaktif, informasi destinasi wisata, serta
          fitur menyimpan lokasi favorit berbasis Firebase Realtime Database.
        </Text>

        <Text style={styles.footerInfo}>
          Versi aplikasi: <Text style={styles.bold}>1.0.0</Text>
        </Text>
      </View>

      {/* LOGOUT */}
      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Keluar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const PRIMARY = "#1C4E80";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F4F7",
  },

  /* HEADER */
  header: {
    backgroundColor: PRIMARY,
    paddingVertical: 40,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
    shadowColor: PRIMARY,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },

  headerText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  /* PROFILE CARD */
  profileCard: {
    backgroundColor: "#fff",
    paddingVertical: 25,
    marginHorizontal: 20,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 22,
  },

  avatarWrapper: {
    width: 130,
    height: 130,
    borderRadius: 65,
    padding: 4,
    backgroundColor: "#fff",
    shadowColor: PRIMARY,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    marginBottom: 10,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  nameText: {
    fontSize: 22,
    fontWeight: "700",
    color: PRIMARY,
  },

  emailText: {
    fontSize: 15,
    color: "#555",
    marginTop: 6,
  },

  /* INFO CARD */
  infoCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: PRIMARY,
    marginBottom: 12,
  },

  infoText: {
    color: "#444",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 10,
  },

  footerInfo: {
    fontSize: 14,
    marginTop: 6,
    color: "#555",
  },

  bold: {
    fontWeight: "700",
  },

  /* LOGOUT BUTTON */
  logoutBtn: {
    marginHorizontal: 20,
    padding: 15,
    backgroundColor: "#E53935",
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#E53935",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 3,
  },

  logoutText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
});
