import React, { useState } from "react";
import {
  Alert,
  Linking,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MapWebView from "../../components/MapWebView";
import { auth } from "../../config/firebase";
import { saveSpotForUser } from "../../services/databaseService";

export default function MapScreen() {
  const [selectedSpot, setSelectedSpot] = useState<any>(null);
  const userId = auth.currentUser?.uid;

  const handleSave = async () => {
    if (!userId) {
      Alert.alert("Login diperlukan", "Silakan login terlebih dahulu.");
      return;
    }

    try {
      await saveSpotForUser(userId, selectedSpot);
      Alert.alert("Tersimpan", "Destinasi berhasil disimpan!");
      setSelectedSpot(null);
    } catch (err: any) {
      Alert.alert("Error", err.message || "Gagal menyimpan.");
    }
  };

  const openGoogleMaps = () => {
    if (!selectedSpot) return;

    const lat = selectedSpot.coords.lat;
    const lng = selectedSpot.coords.lng;
    const label = encodeURIComponent(selectedSpot.name);

    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;

    Linking.openURL(url).catch(() =>
      Alert.alert("Gagal membuka Maps", "Pastikan Google Maps tersedia.")
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <MapWebView onSpotPress={(spot: any) => setSelectedSpot(spot)} />
      </View>

      {/* POPUP MODAL */}
      <Modal visible={!!selectedSpot} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>{selectedSpot?.name}</Text>
            <Text style={styles.modalDesc}>{selectedSpot?.shortDesc}</Text>

            <View style={styles.btnRow}>
              {/* Batal */}
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: "#ccc" }]}
                onPress={() => setSelectedSpot(null)}
              >
                <Text style={[styles.btnText, { color: "#333" }]}>Batal</Text>
              </TouchableOpacity>

              {/* Jelajahi (Google Maps) */}
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: "#0A84FF" }]}
                onPress={openGoogleMaps}
              >
                <Text style={styles.btnText}>Jelajahi</Text>
              </TouchableOpacity>

              {/* Simpan */}
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: "#1C4E80" }]}
                onPress={handleSave}
              >
                <Text style={styles.btnText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fafafa" },

  card: {
    flex: 1,
    margin: 12,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },

  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 22,
    elevation: 5,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1C4E80",
    marginBottom: 6,
  },

  modalDesc: {
    fontSize: 14,
    color: "#444",
    marginBottom: 20,
    lineHeight: 20,
  },

  btnRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },

  btn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
  },

  btnText: {
    color: "#fff",
    fontWeight: "700",
  },
});
