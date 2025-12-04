import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* HERO HEADER */}
      <View style={styles.hero}>
        <View style={styles.heroOverlay} />
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.heroLogo}
        />
        <Text style={styles.heroTitle}>MyToba Adventure</Text>
        <Text style={styles.heroSubtitle}>
          Eksplor Wisata Danau Toba dengan Mudah & Interaktif
        </Text>
      </View>

      {/* QUICK INFO PANEL */}
      <View style={styles.infoRow}>
        <View style={styles.infoCard}>
          <Ionicons name="navigate" size={26} color="#1C4E80" />
          <Text style={styles.infoText}>Navigasi</Text>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={26} color="#1C4E80" />
          <Text style={styles.infoText}>Info Wisata</Text>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="sparkles" size={26} color="#1C4E80" />
          <Text style={styles.infoText}>Highlight</Text>
        </View>
      </View>

      {/* MENU UTAMA */}
      <View style={styles.sectionTitleBox}>
        <Text style={styles.sectionTitle}>Menu Utama</Text>
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push("/(tabs)/map")}
        >
          <Ionicons name="map" size={38} color="#fff" />
          <Text style={styles.menuText}>Lihat Peta Wisata</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push("/(tabs)/saved")}
        >
          <Ionicons name="heart" size={38} color="#fff" />
          <Text style={styles.menuText}>Favorit Saya</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push("/(tabs)/profile")}
        >
          <Ionicons name="person" size={38} color="#fff" />
          <Text style={styles.menuText}>Profil</Text>
        </TouchableOpacity>
      </View>

      {/* DESTINASI POPULER */}
      <View style={styles.sectionTitleRow}>
        <Text style={styles.sectionTitle}>Destinasi Populer</Text>

        <TouchableOpacity onPress={() => router.push("/(tabs)/map")}>
          <Text style={styles.seeAll}>See All →</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ paddingLeft: 20 }}
      >
        <View style={styles.spotCard}>
          <Image
            source={require("../../assets/images/Holbung.png")}
            style={styles.spotImage}
          />
          <Text style={styles.spotName}>Bukit Holbung</Text>
          <Text style={styles.spotRating}>⭐ 4.7</Text>
        </View>

        <View style={styles.spotCard}>
          <Image
            source={require("../../assets/images/Huta.png")}
            style={styles.spotImage}
          />
          <Text style={styles.spotName}>Huta Siallagan</Text>
          <Text style={styles.spotRating}>⭐ 4.7</Text>
        </View>

        <View style={styles.spotCard}>
          <Image
            source={require("../../assets/images/Sigale.png")}
            style={styles.spotImage}
          />
          <Text style={styles.spotName}>Patung Sigale-Gale</Text>
          <Text style={styles.spotRating}>⭐ 4.6</Text>
        </View>
      </ScrollView>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FA" },

  /* HERO */
  hero: {
    height: 280,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1C4E80",
    position: "relative",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  heroLogo: {
    width: 95,
    height: 95,
    borderRadius: 20,
    marginBottom: 6,
  },
  heroTitle: {
    fontSize: 30,
    fontWeight: "800",
    color: "#fff",
    textShadowColor: "rgba(0,0,0,0.4)",
    textShadowRadius: 5,
  },
  heroSubtitle: {
    color: "#E6ECF2",
    fontSize: 14,
    marginTop: 4,
    paddingHorizontal: 40,
    textAlign: "center",
  },

  /* QUICK INFO */
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: -25,
  },
  infoCard: {
    backgroundColor: "#fff",
    width: "31%",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  infoText: {
    fontSize: 14,
    marginTop: 5,
    fontWeight: "600",
    color: "#1C4E80",
  },

  /* MENU UTAMA */
  sectionTitleBox: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  sectionTitleRow: {
    marginTop: 30,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  seeAll: {
    fontSize: 14,
    color: "#1C4E80",
    fontWeight: "700",
  },
  menuContainer: {
    paddingHorizontal: 20,
    marginTop: 15,
    gap: 15,
  },
  menuCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1C4E80",
    padding: 20,
    borderRadius: 20,
    gap: 18,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
  },
  menuText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },

  /* DESTINASI POPULER */
  spotCard: {
    width: 150,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginRight: 16,
    paddingBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  spotImage: {
    width: "100%",
    height: 100,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  spotName: {
    fontSize: 15,
    fontWeight: "700",
    marginTop: 6,
    paddingHorizontal: 10,
  },
  spotRating: {
    fontSize: 13,
    color: "#FFB300",
    marginTop: 2,
    paddingHorizontal: 10,
  },
});
